import React from 'react';
import { ImagePlus, Music, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { CeremonyEvent, InvitationData, StoryMilestone } from '../../types/invitation';
import { isCloudConfigured, normalizeSlug, uploadMediaAsset } from '../../services/inviteBackend';
import { readAndResizeMemoryImage } from '../../utils/memoryStorage';

interface CustomizeFormPanelProps {
  invite: InvitationData;
  uploadedSongUrl: string | null;
  onUploadSongFile: (file: File) => void;
  onClearSongFile: () => void;
  onChange: (next: InvitationData) => void;
  onResetDefault: () => void;
}

export const CustomizeFormPanel: React.FC<CustomizeFormPanelProps> = ({
  invite,
  uploadedSongUrl,
  onUploadSongFile,
  onClearSongFile,
  onChange,
  onResetDefault,
}) => {
  const updateField = <K extends keyof InvitationData>(key: K, value: InvitationData[K]) => {
    onChange({ ...invite, [key]: value });
  };

  const updateCeremony = (index: number, patch: Partial<CeremonyEvent>) => {
    const updated = invite.ceremonies.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    updateField('ceremonies', updated);
  };

  const addCeremony = () => {
    const next: CeremonyEvent = {
      id: `event-${Date.now()}`,
      title: 'Mehendi Garden Soirée',
      dateLabel: 'Friday, 12 Feb',
      timeLabel: '4:00 PM – 8:00 PM',
      venue: 'Courtyard Lawns',
      dressCode: 'Emerald & Mint',
      description: 'Henna artistry, acoustic music, and evening chai.',
    };
    updateField('ceremonies', [...invite.ceremonies, next]);
  };

  const removeCeremony = (index: number) => {
    updateField(
      'ceremonies',
      invite.ceremonies.filter((_, idx) => idx !== index)
    );
  };

  const updateMemory = (index: number, patch: Partial<StoryMilestone>) => {
    const updated = invite.story.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    updateField('story', updated);
  };

  const addMemory = () => {
    const next: StoryMilestone = {
      id: `mem-${Date.now()}`,
      year: '2026',
      title: 'A Special Moment',
      caption: 'Captured together with love',
      imageUrl: '/assets/memory-couple.jpg',
      illustration: 'rings',
    };
    updateField('story', [...invite.story, next]);
  };

  const handleUploadMemoryPhoto = async (index: number, file: File) => {
    try {
      if (isCloudConfigured()) {
        const slug = normalizeSlug(`${invite.partnerOne}-and-${invite.partnerTwo}`);
        const { publicUrl } = await uploadMediaAsset(slug, file, 'memories');
        updateMemory(index, { imageUrl: publicUrl });
        return;
      }
      const dataUrl = await readAndResizeMemoryImage(file);
      updateMemory(index, { imageUrl: dataUrl });
    } catch {
      const dataUrl = await readAndResizeMemoryImage(file);
      updateMemory(index, { imageUrl: dataUrl });
    }
  };

  const removeMemory = (index: number) => {
    updateField(
      'story',
      invite.story.filter((_, idx) => idx !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-stone-800">Customize Details</h3>
        <button
          type="button"
          onClick={onResetDefault}
          className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Sample
        </button>
      </div>

      {/* Sanctuary & Ganesh */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Inside Sanctuary (Lord Ganesh)
        </h4>
        <label className="flex items-center justify-between py-1 cursor-pointer">
          <span className="text-xs font-medium text-stone-700">
            Show Animated Lord Ganesh Sanctuary Inside Doors
          </span>
          <input
            type="checkbox"
            checked={invite.showGaneshSanctuary}
            onChange={(e) => updateField('showGaneshSanctuary', e.target.checked)}
            className="w-4 h-4 accent-amber-700"
          />
        </label>

        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">
            Sacred Header Line
          </label>
          <input
            type="text"
            value={invite.blessingLine}
            onChange={(e) => updateField('blessingLine', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">
            Ganesh Mantra / Blessing Text
          </label>
          <textarea
            rows={2}
            value={invite.ganeshMantra}
            onChange={(e) => updateField('ganeshMantra', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs resize-none"
          />
        </div>
      </section>

      {/* Couple & Blessing */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Bride &amp; Groom
        </h4>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">Groom Name</label>
            <input
              type="text"
              value={invite.partnerOne}
              onChange={(e) => updateField('partnerOne', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">Bride Name</label>
            <input
              type="text"
              value={invite.partnerTwo}
              onChange={(e) => updateField('partnerTwo', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Groom Family &amp; Title
            </label>
            <textarea
              rows={2}
              value={invite.partnerOneSubtitle}
              onChange={(e) => updateField('partnerOneSubtitle', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs resize-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Bride Family &amp; Title
            </label>
            <textarea
              rows={2}
              value={invite.partnerTwoSubtitle}
              onChange={(e) => updateField('partnerTwoSubtitle', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs resize-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">
            Parents / Family Line
          </label>
          <textarea
            rows={2}
            value={invite.parentsLine}
            onChange={(e) => updateField('parentsLine', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs resize-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">
            Invitation Quote
          </label>
          <textarea
            rows={2}
            value={invite.heroQuote}
            onChange={(e) => updateField('heroQuote', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs resize-none"
          />
        </div>
      </section>

      {/* Date, Cinema Auto-Play & Custom MP4 Song */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Date, Cinema Video Mode &amp; MP4 Song
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Display Date
            </label>
            <input
              type="text"
              value={invite.weddingDateDisplay}
              onChange={(e) => updateField('weddingDateDisplay', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Auspicious Time
            </label>
            <input
              type="text"
              value={invite.auspiciousTimeDisplay}
              onChange={(e) => updateField('auspiciousTimeDisplay', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Countdown Target
            </label>
            <input
              type="datetime-local"
              value={invite.weddingDateISO}
              onChange={(e) => updateField('weddingDateISO', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">City</label>
            <input
              type="text"
              value={invite.cityDisplay}
              onChange={(e) => updateField('cityDisplay', e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            />
          </div>
        </div>

        <label className="flex items-center justify-between py-1 cursor-pointer">
          <span className="text-xs font-medium text-stone-700">
            Enable Scratch-to-Reveal Date Card
          </span>
          <input
            type="checkbox"
            checked={invite.enableScratchCard}
            onChange={(e) => updateField('enableScratchCard', e.target.checked)}
            className="w-4 h-4 accent-amber-700"
          />
        </label>

        <label className="flex items-center justify-between py-1.5 px-3 rounded-xl bg-amber-50/70 border border-amber-200/70 cursor-pointer">
          <div>
            <span className="text-xs font-semibold text-stone-800 block">
              Cinema Auto-Play Video Glide
            </span>
            <span className="text-[11px] text-stone-500">
              Auto-glides smoothly through chapters after doors open (pauses on touch)
            </span>
          </div>
          <input
            type="checkbox"
            checked={invite.cinemaAutoPlay}
            onChange={(e) => updateField('cinemaAutoPlay', e.target.checked)}
            className="w-4 h-4 accent-amber-700 shrink-0"
          />
        </label>

        <label className="flex items-center justify-between py-1 cursor-pointer">
          <span className="text-xs font-medium text-stone-700">
            Enable Wedding Music / MP4 Song
          </span>
          <input
            type="checkbox"
            checked={invite.enableMusic}
            onChange={(e) => updateField('enableMusic', e.target.checked)}
            className="w-4 h-4 accent-amber-700"
          />
        </label>

        {invite.enableMusic && (
          <div className="space-y-2.5 pt-1 rounded-xl border border-stone-200 bg-stone-50/80 p-3">
            <select
              value={invite.musicMode}
              onChange={(e) =>
                updateField('musicMode', e.target.value as InvitationData['musicMode'])
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs bg-white font-medium"
            >
              <option value="uploaded-file">Upload MP4 / M4A / MP3 Song from Device</option>
              <option value="custom-url">Paste MP4 / MP3 Direct URL</option>
              <option value="ambient-harp">Built-in Ambient Wedding Harp (Offline-ready)</option>
            </select>

            {invite.musicMode === 'uploaded-file' && (
              <div className="space-y-2">
                <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-amber-600/45 bg-white hover:bg-amber-50/40 text-xs font-semibold text-amber-900 cursor-pointer transition">
                  <Upload className="w-4 h-4 text-amber-700" />
                  <span>Choose .MP4 / .MP3 / .M4A Song</span>
                  <input
                    type="file"
                    accept="video/mp4,audio/*,.mp4,.m4a,.mp3,.wav,.aac"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadSongFile(file);
                    }}
                  />
                </label>

                {uploadedSongUrl && invite.uploadedSongName ? (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                    <div className="flex items-center gap-1.5 min-w-0 text-emerald-900 font-medium">
                      <Music className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{invite.uploadedSongName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={onClearSongFile}
                      className="text-rose-600 hover:text-rose-800 text-[11px] font-semibold shrink-0 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <p className="text-[11px] text-stone-500">
                    Plays your MP4&apos;s soundtrack smoothly and saves it locally in IndexedDB.
                  </p>
                )}
              </div>
            )}

            {invite.musicMode === 'custom-url' && (
              <input
                type="url"
                value={invite.customMusicUrl}
                onChange={(e) => updateField('customMusicUrl', e.target.value)}
                placeholder="https://example.com/wedding-song.mp4 or .mp3"
                className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs bg-white"
              />
            )}
          </div>
        )}
      </section>

      {/* Venue & Conditional Google Maps */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Venue &amp; Google Maps
        </h4>
        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">Venue Name</label>
          <input
            type="text"
            value={invite.venueName}
            onChange={(e) => updateField('venueName', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">Address</label>
          <input
            type="text"
            value={invite.venueAddress}
            onChange={(e) => updateField('venueAddress', e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs"
          />
        </div>

        <label className="flex items-center justify-between py-1.5 px-3 rounded-xl bg-amber-50 border border-amber-200/70 cursor-pointer">
          <div>
            <span className="text-xs font-semibold text-stone-800 block">
              Use Google Maps for Venue
            </span>
            <span className="text-[11px] text-stone-500">
              ON: shows interactive map &amp; directions · OFF: text-only venue card
            </span>
          </div>
          <input
            type="checkbox"
            checked={invite.useGoogleMaps}
            onChange={(e) => updateField('useGoogleMaps', e.target.checked)}
            className="w-4 h-4 accent-amber-700 shrink-0"
          />
        </label>

        {invite.useGoogleMaps && (
          <div>
            <label className="block text-[11px] font-medium text-stone-600 mb-1">
              Google Maps Location Query
            </label>
            <input
              type="text"
              value={invite.venueMapQuery}
              onChange={(e) => updateField('venueMapQuery', e.target.value)}
              placeholder="e.g. Taj Lake Palace Udaipur"
              className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-medium text-stone-600 mb-1">
            Host WhatsApp (Optional Concierge)
          </label>
          <input
            type="text"
            value={invite.hostWhatsapp}
            onChange={(e) => updateField('hostWhatsapp', e.target.value)}
            placeholder="919876543210"
            className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs"
          />
        </div>
      </section>

      {/* Sweet Memories (Photo Gallery) */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Sweet Memories Photos ({invite.story.length})
            </h4>
            <p className="text-[11px] text-stone-400">Upload couple photos or paste an image URL</p>
          </div>
          <button
            type="button"
            onClick={addMemory}
            className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold flex items-center gap-1 hover:bg-amber-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Photo
          </button>
        </div>

        <div className="space-y-3">
          {invite.story.map((mem, idx) => (
            <div key={mem.id} className="rounded-xl border border-stone-200 p-3 space-y-2.5 bg-stone-50/70">
              <div className="flex items-start gap-2.5">
                {mem.imageUrl ? (
                  <img
                    src={mem.imageUrl}
                    alt={mem.title}
                    className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-stone-200 flex items-center justify-center text-[10px] text-stone-500 shrink-0">
                    No Photo
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={mem.year}
                      onChange={(e) => updateMemory(idx, { year: e.target.value })}
                      className="w-14 text-xs bg-white border border-stone-300 rounded-md px-2 py-1 font-semibold"
                    />
                    <input
                      type="text"
                      value={mem.title}
                      onChange={(e) => updateMemory(idx, { title: e.target.value })}
                      placeholder="Photo title"
                      className="flex-1 text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1 font-semibold min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => removeMemory(idx)}
                      className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={mem.caption}
                    onChange={(e) => updateMemory(idx, { caption: e.target.value })}
                    placeholder="Short caption"
                    className="w-full text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-[11px] font-semibold text-stone-700 cursor-pointer shrink-0">
                  <ImagePlus className="w-3.5 h-3.5 text-amber-700" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleUploadMemoryPhoto(idx, f);
                    }}
                  />
                </label>

                <input
                  type="url"
                  value={mem.imageUrl?.startsWith('data:') ? '' : mem.imageUrl ?? ''}
                  onChange={(e) => updateMemory(idx, { imageUrl: e.target.value })}
                  placeholder="Or paste photo URL..."
                  className="flex-1 text-[11px] bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 min-w-0"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ceremonies */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Ceremonies ({invite.ceremonies.length})
          </h4>
          <button
            type="button"
            onClick={addCeremony}
            className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold flex items-center gap-1 hover:bg-amber-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Event
          </button>
        </div>

        <div className="space-y-3">
          {invite.ceremonies.map((event, idx) => (
            <div key={event.id} className="rounded-xl border border-stone-200 p-3 space-y-2 bg-stone-50/70">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={event.title}
                  onChange={(e) => updateCeremony(idx, { title: e.target.value })}
                  className="font-semibold text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1 flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeCeremony(idx)}
                  className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer"
                  title="Remove event"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={event.dateLabel}
                  onChange={(e) => updateCeremony(idx, { dateLabel: e.target.value })}
                  placeholder="Date"
                  className="text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1"
                />
                <input
                  type="text"
                  value={event.timeLabel}
                  onChange={(e) => updateCeremony(idx, { timeLabel: e.target.value })}
                  placeholder="Time"
                  className="text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={event.venue}
                  onChange={(e) => updateCeremony(idx, { venue: e.target.value })}
                  placeholder="Venue"
                  className="text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1"
                />
                <input
                  type="text"
                  value={event.dressCode}
                  onChange={(e) => updateCeremony(idx, { dressCode: e.target.value })}
                  placeholder="Dress Code"
                  className="text-xs bg-white border border-stone-300 rounded-md px-2.5 py-1"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
