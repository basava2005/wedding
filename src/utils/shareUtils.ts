import { InvitationData } from '../types/invitation';

export function buildInviteShareUrl(
  invite: InvitationData,
  guestName?: string,
  inviteOnly = true
): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('template', invite.templateId);
  url.searchParams.set('opener', invite.openerStyle);
  if (inviteOnly) {
    url.searchParams.set('mode', 'invite');
  }
  if (guestName && guestName.trim()) {
    url.searchParams.set('guest', guestName.trim());
  }

  try {
    const compact = {
      p1: invite.partnerOne,
      p2: invite.partnerTwo,
      wd: invite.weddingDateDisplay,
      wi: invite.weddingDateISO,
      at: invite.auspiciousTimeDisplay,
      ct: invite.cityDisplay,
      vn: invite.venueName,
      va: invite.venueAddress,
      vq: invite.venueMapQuery,
      gm: invite.useGoogleMaps,
      gs: invite.showGaneshSanctuary,
      sc: invite.enableScratchCard,
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
    url.searchParams.set('cfg', encoded);
  } catch {
    // Ignore encoding edge cases
  }

  return url.toString();
}

export function decodeCompactConfig(encoded: string | null): Partial<InvitationData> | null {
  if (!encoded) return null;
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(json) as Record<string, unknown>;
    const patch: Partial<InvitationData> = {};
    if (typeof parsed.p1 === 'string') patch.partnerOne = parsed.p1;
    if (typeof parsed.p2 === 'string') patch.partnerTwo = parsed.p2;
    if (typeof parsed.wd === 'string') patch.weddingDateDisplay = parsed.wd;
    if (typeof parsed.wi === 'string') patch.weddingDateISO = parsed.wi;
    if (typeof parsed.at === 'string') patch.auspiciousTimeDisplay = parsed.at;
    if (typeof parsed.ct === 'string') patch.cityDisplay = parsed.ct;
    if (typeof parsed.vn === 'string') patch.venueName = parsed.vn;
    if (typeof parsed.va === 'string') patch.venueAddress = parsed.va;
    if (typeof parsed.vq === 'string') patch.venueMapQuery = parsed.vq;
    if (typeof parsed.gm === 'boolean') patch.useGoogleMaps = parsed.gm;
    if (typeof parsed.gs === 'boolean') patch.showGaneshSanctuary = parsed.gs;
    if (typeof parsed.sc === 'boolean') patch.enableScratchCard = parsed.sc;
    return patch;
  } catch {
    return null;
  }
}

export function buildWhatsappShareLink(invite: InvitationData, shareUrl: string, guestName?: string): string {
  const greeting = guestName?.trim()
    ? `Dear ${guestName.trim()},`
    : 'Dear Family & Friends,';
  const text = `${greeting}\n\nWith immense joy, we invite you to celebrate the wedding of *${invite.partnerOne} & ${invite.partnerTwo}* on *${invite.weddingDateDisplay}* in *${invite.cityDisplay}*.\n\nTap below to open your interactive wedding invitation:\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildGoogleMapsLink(invite: InvitationData): string {
  const query = invite.venueMapQuery?.trim() || `${invite.venueName}, ${invite.venueAddress}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function downloadCalendarIcs(invite: InvitationData): void {
  const dt = new Date(invite.weddingDateISO);
  const validDate = Number.isNaN(dt.getTime()) ? new Date('2027-02-14T18:30:00') : dt;
  const formatIcsDate = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const end = new Date(validDate.getTime() + 4 * 60 * 60 * 1000);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Utsav Studio//Wedding E-Invite//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@utsav-invite`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(validDate)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${invite.partnerOne} & ${invite.partnerTwo}'s Wedding Celebration`,
    `LOCATION:${invite.venueName}, ${invite.venueAddress}`,
    `DESCRIPTION:${invite.heroQuote}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${invite.partnerOne}-${invite.partnerTwo}-Wedding.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}
