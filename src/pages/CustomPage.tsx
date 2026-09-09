import React from 'react';
import { ArrowRight, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { CustomPage as CustomPageData } from '../types';

interface CustomPageProps {
  page: CustomPageData;
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

const buildCodeDocument = (htmlSource: string, cssSource = '', jsSource = '') => {
  const html = htmlSource.trim() || '<main style="font-family:Arial;padding:40px"><h1>Page</h1></main>';
  const css = cssSource || '';
  const js = jsSource || '';
  if (/<html[\s>]/i.test(html)) {
    return html.replace(/<head([\s>])/i, `<head$1<style>${css.replace(/<\/style>/gi, '<\\/style>')}</style>`).replace(/<\/body>/i, `<script>${js.replace(/<\/script>/gi, '<\\/script>')}</script></body>`);
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${css}</style></head><body>${html}<script>${js.replace(/<\/script>/gi, '<\\/script>')}</script></body></html>`;
};

export const CustomPage: React.FC<CustomPageProps> = ({ page, onNavigate, onOpenTrial }) => {
  if (page.editorMode === 'code') {
    return (
      <div className="min-h-screen bg-white">
        <iframe
          title={page.title}
          sandbox="allow-scripts allow-forms allow-popups allow-top-navigation-by-user-activation"
          srcDoc={buildCodeDocument(page.code?.html || '', page.code?.css || '', page.code?.js || '')}
          className="block w-full min-h-screen border-0"
        />
      </div>
    );
  }

  const handleLink = (url?: string) => {
    if (!url) return;
    if (url.startsWith('/')) onNavigate(url);
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F8FBFF]">
      <section className="bg-gradient-to-br from-[#E8F8F0] via-white to-[#EEF7FF] border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            {page.heroBadge && <span className="inline-flex px-3 py-1 rounded-full bg-white border border-emerald-200 text-[#086A47] text-xs font-extrabold uppercase tracking-wide">{page.heroBadge}</span>}
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-[#0E2145] leading-tight">{page.heroHeading || page.title}</h1>
            {page.heroSubheading && <p className="mt-5 text-base sm:text-lg text-slate-600 leading-8 max-w-2xl">{page.heroSubheading}</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={onOpenTrial} className="px-5 py-3 rounded-full bg-[#0A9A63] hover:bg-[#086A47] text-white text-sm font-bold">Book Free Trial</button>
            </div>
          </div>
          {page.heroImageUrl ? (
            <img src={page.heroImageUrl} alt={page.title} className="w-full aspect-[4/3] object-cover rounded-3xl shadow-xl border border-white" />
          ) : (
            <div className="aspect-[4/3] rounded-3xl bg-white border border-emerald-100 flex items-center justify-center text-slate-300"><ImageIcon className="w-16 h-16" /></div>
          )}
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {page.sections.map((section) => {
          if (section.type === 'image-text') return (
            <section key={section.id} className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-3xl border border-emerald-100 p-6 md:p-8 shadow-sm">
              {section.imageUrl && <img src={section.imageUrl} alt={section.heading || page.title} className="w-full aspect-[4/3] object-cover rounded-2xl" />}
              <div><h2 className="text-2xl font-extrabold text-[#0E2145]">{section.heading}</h2><p className="mt-3 text-slate-600 leading-8 whitespace-pre-line">{section.text}</p></div>
            </section>
          );
          if (section.type === 'cards') return (
            <section key={section.id}><h2 className="text-2xl font-extrabold text-[#0E2145] mb-5">{section.heading}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{(section.items || []).map((item, i) => <article key={i} className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm"><CheckCircle2 className="w-5 h-5 text-[#0A9A63]" /><h3 className="mt-3 font-bold text-[#0E2145]">{item.title}</h3><p className="mt-2 text-sm text-slate-600 leading-6">{item.text}</p></article>)}</div></section>
          );
          if (section.type === 'faq') return (
            <section key={section.id}><h2 className="text-2xl font-extrabold text-[#0E2145] mb-5">{section.heading}</h2><div className="space-y-3">{(section.items || []).map((item, i) => <details key={i} className="bg-white rounded-2xl border border-slate-200 p-5"><summary className="font-bold text-[#0E2145] cursor-pointer">{item.title}</summary><p className="mt-3 text-sm text-slate-600 leading-7">{item.text}</p></details>)}</div></section>
          );
          if (section.type === 'cta') return (
            <section key={section.id} className="rounded-3xl bg-[#0E2145] text-white p-8 md:p-10"><h2 className="text-2xl font-extrabold">{section.heading}</h2><p className="mt-3 text-slate-200 leading-7">{section.text}</p><button onClick={() => section.buttonUrl ? handleLink(section.buttonUrl) : onOpenTrial()} className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0A9A63] font-bold text-sm">{section.buttonText || 'Get Started'}<ArrowRight className="w-4 h-4" /></button></section>
          );
          if (section.type === 'html') return <section key={section.id} className="bg-white rounded-3xl border border-emerald-100 p-6 md:p-8"><h2 className="text-2xl font-extrabold text-[#0E2145]">{section.heading}</h2><div className="mt-4 prose prose-slate max-w-none whitespace-pre-line" dangerouslySetInnerHTML={{ __html: section.text || '' }} /></section>;
          return <section key={section.id} className="bg-white rounded-3xl border border-emerald-100 p-6 md:p-8"><h2 className="text-2xl font-extrabold text-[#0E2145]">{section.heading}</h2><p className="mt-4 text-slate-600 leading-8 whitespace-pre-line">{section.text}</p></section>;
        })}
      </main>
    </div>
  );
};
