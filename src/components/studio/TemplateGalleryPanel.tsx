import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { OPENER_OPTIONS, TEMPLATES } from '../../data/templates';
import { OpenerStyle, TemplateCategory, TemplateTheme } from '../../types/invitation';

interface TemplateGalleryPanelProps {
  selectedTemplateId: string;
  selectedOpener: OpenerStyle;
  onSelectTemplate: (theme: TemplateTheme) => void;
  onSelectOpener: (opener: OpenerStyle) => void;
}

const CATEGORIES: ('All' | TemplateCategory)[] = ['All', 'Royal', 'Classic', 'Cultural', 'Modern'];

export const TemplateGalleryPanel: React.FC<TemplateGalleryPanelProps> = ({
  selectedTemplateId,
  selectedOpener,
  onSelectTemplate,
  onSelectOpener,
}) => {
  const [filter, setFilter] = useState<'All' | TemplateCategory>('All');

  const visibleTemplates =
    filter === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-semibold text-stone-800">
            1. Choose Style &amp; Layout ({TEMPLATES.length})
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                filter === cat
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleTemplates.map((tpl) => {
            const active = tpl.id === selectedTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectTemplate(tpl)}
                className={`group text-left rounded-2xl border overflow-hidden transition cursor-pointer ${
                  active
                    ? 'border-amber-600 ring-2 ring-amber-500/30 shadow-md'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div
                  className="h-24 p-3.5 flex flex-col justify-between relative"
                  style={{ background: tpl.previewGradient }}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/35 text-white backdrop-blur-xs">
                        {tpl.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/85 text-stone-900">
                        {tpl.layoutLabel}
                      </span>
                    </div>
                    {active && (
                      <span className="w-5 h-5 rounded-full bg-white text-amber-700 flex items-center justify-center shadow shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    )}
                  </div>
                  <p
                    className={`${tpl.scriptFontClass} text-2xl truncate drop-shadow-xs`}
                    style={{ color: tpl.previewTextColor }}
                  >
                    {tpl.sampleCouple.partnerOne} &amp; {tpl.sampleCouple.partnerTwo}
                  </p>
                </div>

                <div className="p-3 bg-white">
                  <p className="text-sm font-semibold text-stone-900">{tpl.name}</p>
                  <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">{tpl.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-2 border-t border-stone-200">
        <h3 className="text-sm font-semibold text-stone-800 flex items-center gap-1.5 mb-2.5">
          <Sparkles className="w-4 h-4 text-amber-600" />
          2. Interactive Entrance Animation
        </h3>
        <div className="space-y-2">
          {OPENER_OPTIONS.map((op) => {
            const active = op.id === selectedOpener;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => onSelectOpener(op.id)}
                className={`w-full text-left rounded-xl border p-3 flex items-center justify-between transition cursor-pointer ${
                  active
                    ? 'border-amber-600 bg-amber-50/70'
                    : 'border-stone-200 bg-white hover:bg-stone-50'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-stone-900">{op.name}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{op.tagline}</p>
                </div>
                {active && (
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
