import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, MessageCircle, QrCode, X } from 'lucide-react';
import { InvitationData } from '../../types/invitation';
import { buildInviteShareUrl, buildWhatsappShareLink } from '../../utils/shareUtils';

interface ShareQrModalProps {
  invite: InvitationData;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareQrModal: React.FC<ShareQrModalProps> = ({ invite, isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const shareUrl = buildInviteShareUrl(invite, guestName, true);
  const whatsappUrl = buildWhatsappShareLink(invite, shareUrl, guestName);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#1c1917', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [isOpen, shareUrl]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${invite.partnerOne}-${invite.partnerTwo}-Invite-QR.png`;
    link.click();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(invite, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${invite.partnerOne}-${invite.partnerTwo}-config.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white text-stone-900 shadow-2xl border border-stone-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-amber-700" />
            <h3 className="font-semibold text-base">Share Personalized Invite</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">
              Personalize for Guest (optional)
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Sharma Family or Priya & Kabir"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
            <p className="text-[11px] text-stone-500 mt-1">
              Adds a custom welcome greeting right on the opener &amp; hero card.
            </p>
          </div>

          {/* QR Preview */}
          <div className="flex flex-col items-center justify-center rounded-2xl bg-stone-50 border border-stone-200 p-4">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Wedding Invitation QR Code"
                className="w-40 h-40 rounded-xl shadow-sm"
              />
            ) : (
              <div className="w-40 h-40 flex items-center justify-center text-xs text-stone-400">
                Generating QR...
              </div>
            )}
            <button
              type="button"
              onClick={handleDownloadQr}
              className="mt-3 text-xs font-medium text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download QR Image (for printed cards)
            </button>
          </div>

          {/* Link Copy */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-600 truncate"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-stone-800 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleExportJson}
              className="py-2.5 px-3 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-800 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export Config JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
