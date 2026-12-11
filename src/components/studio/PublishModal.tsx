import React, { useState } from 'react';
import { Check, Cloud, Copy, Database, ExternalLink, Globe, HardDrive, Sparkles, X } from 'lucide-react';
import {
  buildSlugInviteUrl,
  isCloudConfigured,
  normalizeSlug,
  publishInvitation,
  PublishResult,
} from '../../services/inviteBackend';
import { InvitationData } from '../../types/invitation';

interface PublishModalProps {
  invite: InvitationData;
  uploadedSongBlob?: Blob | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  invite,
  uploadedSongBlob,
  isOpen,
  onClose,
}) => {
  const defaultSlug = normalizeSlug(`${invite.partnerOne}-and-${invite.partnerTwo}`);
  const [slug, setSlug] = useState(defaultSlug);
  const [publishing, setPublishing] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showSqlHelp, setShowSqlHelp] = useState(false);

  if (!isOpen) return null;

  const cloudReady = isCloudConfigured();
  const previewUrl = buildSlugInviteUrl(slug);

  const handlePublish = async () => {
    setPublishing(true);
    setError(null);
    try {
      const res = await publishInvitation(slug, invite, uploadedSongBlob);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish invitation');
    } finally {
      setPublishing(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-stone-950 text-stone-100 shadow-2xl border border-amber-500/25 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-800">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-400" />
            <h3 className="font-semibold text-base">Publish Live Wedding Link</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Cloud Connection Status */}
          <div
            className={`rounded-xl p-3 border flex items-start justify-between gap-3 ${
              cloudReady
                ? 'bg-emerald-950/40 border-emerald-500/35 text-emerald-200'
                : 'bg-amber-950/35 border-amber-500/30 text-amber-100'
            }`}
          >
            <div className="flex items-start gap-2.5 text-xs">
              {cloudReady ? (
                <Cloud className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <HardDrive className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-semibold">
                  {cloudReady
                    ? 'Supabase Cloud Database & Storage Connected'
                    : 'Local Mode (Browser Storage)'}
                </p>
                <p className="opacity-80 mt-0.5 leading-relaxed">
                  {cloudReady
                    ? 'Publishing saves your invite & uploads MP4 songs/photos so any guest worldwide can open your slug link.'
                    : 'Currently saves locally in this browser. Add VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY in .env to host live for all guests.'}
                </p>
              </div>
            </div>
            {!cloudReady && (
              <button
                type="button"
                onClick={() => setShowSqlHelp((s) => !s)}
                className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[11px] font-semibold shrink-0 cursor-pointer"
              >
                {showSqlHelp ? 'Hide Setup' : 'Cloud Setup'}
              </button>
            )}
          </div>

          {showSqlHelp && !cloudReady && (
            <div className="rounded-xl bg-stone-900 border border-stone-800 p-3.5 text-[11px] space-y-2 text-stone-300">
              <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                2-Minute Free Supabase Setup:
              </p>
              <ol className="list-decimal list-inside space-y-1 opacity-90">
                <li>Create a free project on supabase.com.</li>
                <li>Run <code className="text-amber-200">supabase/schema.sql</code> in the SQL Editor.</li>
                <li>Copy <code className="text-amber-200">.env.example</code> to <code className="text-amber-200">.env</code> and paste your URL &amp; Anon Key.</li>
                <li>Deploy <code className="text-amber-200">dist/</code> to Vercel, Netlify, or Cloudflare Pages!</li>
              </ol>
            </div>
          )}

          {/* Custom Slug Input */}
          <div>
            <label className="block text-xs font-medium text-stone-400 mb-1.5">
              Custom Wedding URL Slug
            </label>
            <div className="flex items-center rounded-xl border border-stone-700 bg-stone-900 overflow-hidden">
              <span className="px-3 py-2.5 text-xs text-stone-400 bg-stone-800/70 border-r border-stone-700">
                /i/
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setResult(null);
                }}
                placeholder="aarav-and-meera"
                className="flex-1 px-3 py-2.5 text-sm bg-transparent text-white focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-stone-500 mt-1.5 truncate">
              Link preview: <span className="text-stone-300">{previewUrl}</span>
            </p>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/30 rounded-xl p-3">
              {error}
            </p>
          )}

          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{publishing ? 'Publishing Invite...' : 'Publish Live Invite'}</span>
          </button>

          {result && (
            <div className="rounded-xl bg-stone-900 border border-emerald-500/35 p-3.5 space-y-2.5">
              <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                Published {result.storedInCloud ? 'to Supabase Cloud' : 'Locally'}!
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={result.url}
                  className="flex-1 rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-xs text-stone-200 truncate"
                />
                <button
                  type="button"
                  onClick={() => handleCopy(result.url)}
                  className="px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <a
                href={result.url}
                className="w-full py-2 rounded-lg border border-stone-700 hover:bg-stone-800 text-xs font-medium flex items-center justify-center gap-1.5 text-amber-300"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Live Guest URL Now
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
