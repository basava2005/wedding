import { InvitationData } from '../types/invitation';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '');
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const MEDIA_BUCKET =
  (import.meta.env.VITE_SUPABASE_MEDIA_BUCKET as string | undefined) || 'wedding-media';

const LOCAL_PUBLISHED_KEY = 'utsav_published_invites_v1';

export function isCloudConfigured(): boolean {
  return Boolean(SUPABASE_URL?.trim() && SUPABASE_KEY?.trim());
}

function supabaseHeaders(extra?: Record<string, string>): Record<string, string> {
  const key = SUPABASE_KEY?.trim() ?? '';
  const headers: Record<string, string> = {
    apikey: key,
    ...extra,
  };
  // Modern sb_publishable_* keys are not JWTs; only attach Bearer for legacy JWT anon keys
  if (key && !key.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

export function normalizeSlug(raw: string): string {
  return (
    raw
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'royal-wedding'
  );
}

export function buildSlugInviteUrl(slug: string, guestName?: string): string {
  const url = new URL(window.location.origin);
  url.pathname = `/i/${normalizeSlug(slug)}`;
  if (guestName && guestName.trim()) {
    url.searchParams.set('guest', guestName.trim());
  }
  return url.toString();
}

export function extractSlugFromLocation(): string | null {
  const match = window.location.pathname.match(/^\/i\/([a-zA-Z0-9_-]+)\/?$/);
  if (match) return normalizeSlug(match[1]);
  const params = new URLSearchParams(window.location.search);
  const qSlug = params.get('invite');
  return qSlug ? normalizeSlug(qSlug) : null;
}

export async function uploadMediaAsset(
  slug: string,
  file: File,
  folder: 'songs' | 'memories'
): Promise<{ publicUrl: string; storedInCloud: boolean }> {
  if (!isCloudConfigured()) {
    return { publicUrl: URL.createObjectURL(file), storedInCloud: false };
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const filePath = `${normalizeSlug(slug)}/${folder}/${Date.now()}.${ext}`;
  const uploadEndpoint = `${SUPABASE_URL}/storage/v1/object/${MEDIA_BUCKET}/${filePath}`;

  const res = await fetch(uploadEndpoint, {
    method: 'POST',
    headers: supabaseHeaders({
      'Content-Type': file.type || 'application/octet-stream',
      'x-upsert': 'true',
    }),
    body: file,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Upload failed (${res.status}): ${errText}`);
  }

  const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${filePath}`;
  return { publicUrl, storedInCloud: true };
}

export interface PublishResult {
  slug: string;
  url: string;
  storedInCloud: boolean;
}

export async function publishInvitation(
  rawSlug: string,
  invite: InvitationData,
  uploadedSongBlob?: Blob | null
): Promise<PublishResult> {
  const slug = normalizeSlug(rawSlug);
  let payloadToSave: InvitationData = { ...invite };

  if (isCloudConfigured()) {
    // Upload local MP4 / audio file to Supabase Storage if present
    if (invite.musicMode === 'uploaded-file' && uploadedSongBlob) {
      const ext = invite.uploadedSongName?.split('.').pop() || 'mp4';
      const songFile = new File(
        [uploadedSongBlob],
        invite.uploadedSongName || `wedding-song.${ext}`,
        { type: uploadedSongBlob.type || 'video/mp4' }
      );
      const { publicUrl } = await uploadMediaAsset(slug, songFile, 'songs');
      payloadToSave = {
        ...payloadToSave,
        musicMode: 'custom-url',
        customMusicUrl: publicUrl,
      };
    }

    const title = `${invite.partnerOne} & ${invite.partnerTwo}`;
    const restEndpoint = `${SUPABASE_URL}/rest/v1/invitations?on_conflict=slug`;
    const res = await fetch(restEndpoint, {
      method: 'POST',
      headers: supabaseHeaders({
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      }),
      body: JSON.stringify({
        slug,
        title,
        data: payloadToSave,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Database publish failed (${res.status}): ${errText}`);
    }

    return {
      slug,
      url: buildSlugInviteUrl(slug),
      storedInCloud: true,
    };
  }

  // Local fallback store when Supabase env vars are not configured
  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, InvitationData>) : {};
    map[slug] = payloadToSave;
    localStorage.setItem(LOCAL_PUBLISHED_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }

  return {
    slug,
    url: buildSlugInviteUrl(slug),
    storedInCloud: false,
  };
}

export async function fetchInvitationBySlug(slug: string): Promise<InvitationData | null> {
  const clean = normalizeSlug(slug);

  if (isCloudConfigured()) {
    try {
      const endpoint = `${SUPABASE_URL}/rest/v1/invitations?slug=eq.${encodeURIComponent(
        clean
      )}&select=data&limit=1`;
      const res = await fetch(endpoint, { headers: supabaseHeaders() });
      if (res.ok) {
        const rows = (await res.json()) as Array<{ data?: InvitationData }>;
        if (rows[0]?.data) return rows[0].data;
      }
    } catch {
      // Fall through to local cache
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, InvitationData>;
    return map[clean] ?? null;
  } catch {
    return null;
  }
}
