import { useEffect, useMemo, useState } from 'react';
import {
  Edit3,
  Globe,
  LayoutGrid,
  Maximize2,
  Play,
  QrCode,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_INVITATION } from './data/defaultInvite';
import { getTemplateById } from './data/templates';
import {
  extractSlugFromLocation,
  fetchInvitationBySlug,
} from './services/inviteBackend';
import { InvitationData, OpenerStyle, TemplateTheme } from './types/invitation';
import { decodeCompactConfig } from './utils/shareUtils';
import { clearUploadedSong, loadUploadedSong, saveUploadedSong } from './utils/songStorage';
import { InvitationView } from './components/invite/InvitationView';
import { CustomizeFormPanel } from './components/studio/CustomizeFormPanel';
import { PublishModal } from './components/studio/PublishModal';
import { ShareQrModal } from './components/studio/ShareQrModal';
import { TemplateGalleryPanel } from './components/studio/TemplateGalleryPanel';

type StudioTab = 'templates' | 'customize';
type MobileStudioView = 'builder' | 'preview';

const STORAGE_INVITE_KEY = 'utsav_invite_data_v6';

export function App() {
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const routeSlug = useMemo(() => extractSlugFromLocation(), []);
  const initialGuest = urlParams.get('guest') ?? undefined;
  const initialModeInvite = urlParams.get('mode') === 'invite' || Boolean(routeSlug);

  const [invite, setInvite] = useState<InvitationData>(() => {
    const tplParam = urlParams.get('template');
    const openerParam = urlParams.get('opener') as OpenerStyle | null;
    const cfgPatch = decodeCompactConfig(urlParams.get('cfg'));

    let base = DEFAULT_INVITATION;
    try {
      const saved = localStorage.getItem(STORAGE_INVITE_KEY);
      if (saved && !cfgPatch && !routeSlug) {
        base = { ...DEFAULT_INVITATION, ...(JSON.parse(saved) as Partial<InvitationData>) };
      }
    } catch {
      // Ignore invalid storage
    }

    if (tplParam) {
      const tpl = getTemplateById(tplParam);
      base = {
        ...base,
        templateId: tpl.id,
        openerStyle: openerParam ?? tpl.defaultOpener,
      };
    } else if (openerParam) {
      base = { ...base, openerStyle: openerParam };
    }

    if (cfgPatch) {
      base = { ...base, ...cfgPatch };
    }

    return base;
  });

  const [loadingSlug, setLoadingSlug] = useState<boolean>(Boolean(routeSlug));
  const [uploadedSongUrl, setUploadedSongUrl] = useState<string | null>(null);
  const [uploadedSongBlob, setUploadedSongBlob] = useState<Blob | null>(null);
  const [activeTab, setActiveTab] = useState<StudioTab>('templates');
  const [mobileView, setMobileView] = useState<MobileStudioView>('preview');
  const [fullscreenInvite, setFullscreenInvite] = useState<boolean>(initialModeInvite);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [openerTriggerKey, setOpenerTriggerKey] = useState(0);

  const theme = useMemo(() => getTemplateById(invite.templateId), [invite.templateId]);

  // Fetch published invitation from Supabase / Local Cache if /i/<slug> or ?invite=<slug>
  useEffect(() => {
    if (!routeSlug) return;
    let active = true;
    fetchInvitationBySlug(routeSlug)
      .then((remote) => {
        if (active && remote) {
          setInvite({ ...DEFAULT_INVITATION, ...remote });
        }
      })
      .finally(() => {
        if (active) setLoadingSlug(false);
      });
    return () => {
      active = false;
    };
  }, [routeSlug]);

  useEffect(() => {
    if (routeSlug) return;
    try {
      localStorage.setItem(STORAGE_INVITE_KEY, JSON.stringify(invite));
    } catch {
      // Ignore quota errors
    }
  }, [invite, routeSlug]);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;
    loadUploadedSong().then((stored) => {
      if (!active || !stored) return;
      createdUrl = URL.createObjectURL(stored.blob);
      setUploadedSongUrl(createdUrl);
      setUploadedSongBlob(stored.blob);
      setInvite((prev) =>
        prev.uploadedSongName === stored.name
          ? prev
          : { ...prev, uploadedSongName: stored.name }
      );
    });
    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, []);

  const handleUploadSongFile = async (file: File) => {
    try {
      const stored = await saveUploadedSong(file);
      if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
      const nextUrl = URL.createObjectURL(stored.blob);
      setUploadedSongUrl(nextUrl);
      setUploadedSongBlob(stored.blob);
      setInvite((prev) => ({
        ...prev,
        enableMusic: true,
        musicMode: 'uploaded-file',
        uploadedSongName: stored.name,
        musicTitle: stored.name,
      }));
    } catch {
      const nextUrl = URL.createObjectURL(file);
      setUploadedSongUrl(nextUrl);
      setUploadedSongBlob(file);
      setInvite((prev) => ({
        ...prev,
        enableMusic: true,
        musicMode: 'uploaded-file',
        uploadedSongName: file.name,
        musicTitle: file.name,
      }));
    }
  };

  const handleClearSongFile = async () => {
    await clearUploadedSong();
    if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
    setUploadedSongUrl(null);
    setUploadedSongBlob(null);
    setInvite((prev) => ({
      ...prev,
      musicMode: 'ambient-harp',
      uploadedSongName: '',
    }));
  };

  const handleSelectTemplate = (tpl: TemplateTheme) => {
    setInvite((prev) => ({
      ...prev,
      templateId: tpl.id,
      openerStyle: tpl.defaultOpener,
      blessingLine: tpl.sampleCouple.blessing,
    }));
    setOpenerTriggerKey((k) => k + 1);
  };

  const handleSelectOpener = (opener: OpenerStyle) => {
    setInvite((prev) => ({ ...prev, openerStyle: opener }));
    setOpenerTriggerKey((k) => k + 1);
  };

  const handleResetDefault = () => {
    setInvite(DEFAULT_INVITATION);
    setOpenerTriggerKey((k) => k + 1);
  };

  if (loadingSlug) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center text-center px-6"
        style={{ background: '#16110e', color: '#f5e6c4' }}
      >
        <Sparkles className="w-7 h-7 text-amber-400 animate-pulse mb-3" />
        <p className="font-display-serif text-lg tracking-wide">
          Unsealing your wedding invitation...
        </p>
      </div>
    );
  }

  // FULLSCREEN GUEST INVITE MODE (Mobile-First Live Link)
  if (fullscreenInvite) {
    return (
      <div className="min-h-screen w-full" style={{ background: theme.bgPrimary }}>
        <InvitationView
          invite={invite}
          theme={theme}
          guestName={initialGuest}
          uploadedSongUrl={uploadedSongUrl}
          onOpenShareModal={() => setShareModalOpen(true)}
          isFullscreenMode
          onExitFullscreen={() => setFullscreenInvite(false)}
          openerTriggerKey={openerTriggerKey}
        />
        <ShareQrModal
          invite={invite}
          isOpen={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4efe7] text-stone-900 flex flex-col">
      {/* Luxury Obsidian & Champagne-Gold Studio Header */}
      <header className="sticky top-0 z-30 bg-[#181310]/95 backdrop-blur-md border-b border-amber-500/20 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-stone-100 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 text-stone-950 flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-display-royal text-sm sm:text-base font-bold tracking-wider text-amber-100 leading-none">
              UTSAV LUXE STUDIO
            </h1>
            <p className="text-[11px] text-stone-400 mt-0.5 hidden sm:block">
              Interactive Royal E-Invitations · Cloud &amp; Mobile Ready
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex lg:hidden rounded-xl bg-stone-800 p-1 border border-stone-700">
            <button
              type="button"
              onClick={() => setMobileView('builder')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                mobileView === 'builder' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
              }`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                mobileView === 'preview' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
              }`}
            >
              Preview
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpenerTriggerKey((k) => k + 1)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-xs font-semibold text-stone-200 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-amber-400" />
            Replay Doors
          </button>

          <button
            type="button"
            onClick={() => setFullscreenInvite(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-xs font-semibold text-stone-200 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Live View</span>
          </button>

          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-xs font-semibold text-stone-200 cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">QR</span>
          </button>

          <button
            type="button"
            onClick={() => setPublishModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-stone-950 text-xs font-bold shadow-md cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Publish</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6">
        {/* LEFT: Studio Editor Panels */}
        <section
          className={`lg:col-span-7 flex flex-col bg-white/95 rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden ${
            mobileView === 'builder' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div className="grid grid-cols-2 border-b border-stone-200 bg-stone-50/80 p-1.5 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('templates')}
              className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-stone-900 text-amber-100 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Templates &amp; Openers
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('customize')}
              className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                activeTab === 'customize'
                  ? 'bg-stone-900 text-amber-100 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Customize, Photos &amp; MP4
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto lg:max-h-[calc(100vh-170px)]">
            {activeTab === 'templates' && (
              <TemplateGalleryPanel
                selectedTemplateId={invite.templateId}
                selectedOpener={invite.openerStyle}
                onSelectTemplate={handleSelectTemplate}
                onSelectOpener={handleSelectOpener}
              />
            )}

            {activeTab === 'customize' && (
              <CustomizeFormPanel
                invite={invite}
                uploadedSongUrl={uploadedSongUrl}
                onUploadSongFile={handleUploadSongFile}
                onClearSongFile={handleClearSongFile}
                onChange={setInvite}
                onResetDefault={handleResetDefault}
              />
            )}
          </div>
        </section>

        {/* RIGHT: Interactive Mobile Phone Preview */}
        <section
          className={`lg:col-span-5 flex flex-col items-center justify-start ${
            mobileView === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div className="w-full flex items-center justify-between max-w-[390px] mb-2.5 px-1">
            <span className="text-xs font-medium text-stone-600 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-700" />
              Mobile Preview (390×780)
            </span>
            <span className="text-xs font-semibold text-stone-800">{theme.name}</span>
          </div>

          <div className="relative w-full max-w-[390px] h-[760px] rounded-[46px] border-[10px] border-stone-900 bg-stone-900 shadow-2xl overflow-hidden ring-1 ring-black/15">
            <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black/85 z-50 border border-white/10" />

            <div className="w-full h-full rounded-[36px] overflow-hidden">
              <InvitationView
                invite={invite}
                theme={theme}
                guestName={initialGuest}
                uploadedSongUrl={uploadedSongUrl}
                onOpenShareModal={() => setShareModalOpen(true)}
                openerTriggerKey={openerTriggerKey}
              />
            </div>
          </div>
        </section>
      </main>

      <ShareQrModal
        invite={invite}
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      <PublishModal
        invite={invite}
        uploadedSongBlob={uploadedSongBlob}
        isOpen={publishModalOpen}
        onClose={() => setPublishModalOpen(false)}
      />
    </div>
  );
}

export default App;
