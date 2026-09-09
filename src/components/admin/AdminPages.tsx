import React, { useEffect, useMemo, useState } from 'react';
import { FileCode2, FilePlus2, Plus, Save, Trash2, Eye, Code2, Search, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { CustomPage } from '../../types';

interface AdminPagesProps { onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void; }

type PageForm = Omit<CustomPage, 'id' | 'updatedAt'>;

const starterHtml = `<main class="container">
  <section class="card">
    <p>Al Hadi Quran Academy</p>
    <h1>Your Page Heading</h1>
    <p>Create your page with clean semantic HTML. Put styling in the CSS tab and interactions in JavaScript.</p>
    <a class="button" href="/contact">Contact Us</a>
  </section>
</main>`;

const starterCss = `* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; color: #0E2145; background: #F8FBFF; }
.container { max-width: 1100px; margin: 0 auto; padding: 60px 24px; }
.card { background: white; border-radius: 24px; padding: 40px; box-shadow: 0 10px 30px rgba(14,33,69,.08); }
.button { display: inline-block; padding: 12px 20px; border-radius: 999px; background: #0A9A63; color: white; text-decoration: none; font-weight: 700; }`;

const starterJs = `document.querySelectorAll('.button').forEach((button) => {
  button.addEventListener('click', () => console.log('CTA clicked'));
});`;

const blankPage = (): PageForm => ({
  title: '', slug: '', navLabel: '', parentNavId: '', showInNavigation: false, published: false,
  editorMode: 'code',
  code: { html: starterHtml, css: starterCss, js: starterJs },
  seo: {
    canonicalUrl: '', robotsIndex: true, robotsFollow: true, ogTitle: '', ogDescription: '', ogImageUrl: '',
    twitterCard: 'summary_large_image', schemaJsonLd: '', authorName: '', breadcrumbLabel: '', sitemapIncluded: true,
    sitemapPriority: 0.7, changeFrequency: 'weekly', focusKeyword: ''
  },
  seoTitle: '', metaDescription: '', heroBadge: '', heroHeading: '', heroSubheading: '', heroImageUrl: '', sections: []
});

const buildPreviewDocument = (htmlSource: string, cssSource: string, jsSource: string) => {
  const html = htmlSource.trim() || '<main style="font-family:Arial;padding:40px"><h1>Live Preview</h1><p>Start writing your page.</p></main>';
  const css = cssSource || '';
  const js = jsSource || '';
  if (/<html[\s>]/i.test(html)) {
    return html.replace(/<head([\s>])/i, `<head$1<style>${css.replace(/<\/style>/gi, '<\\/style>')}</style>`).replace(/<\/body>/i, `<script>${js.replace(/<\/script>/gi, '<\\/script>')}</script></body>`);
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${css}</style></head><body>${html}<script>${js.replace(/<\/script>/gi, '<\\/script>')}</script></body></html>`;
};

const countLines = (text: string) => Math.max(1, text.split('\n').length);

export const AdminPages: React.FC<AdminPagesProps> = ({ onShowToast }) => {
  const { customPages, addCustomPage, updateCustomPage, deleteCustomPage } = useCms();
  const [form, setForm] = useState<PageForm>(blankPage());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(true);
  const [seoOpen, setSeoOpen] = useState(true);

  const editing = useMemo(() => editingId ? customPages.find(p => p.id === editingId) : null, [editingId, customPages]);
  const code = form.code?.html || '';
  const css = form.code?.css || '';
  const js = form.code?.js || '';
  const [codeTab, setCodeTab] = useState<'html' | 'css' | 'js'>('html');
  const seo = form.seo || {};

  useEffect(() => {
    if (!form.code) setForm(prev => ({ ...prev, editorMode: 'code', code: { html: starterHtml, css: starterCss, js: starterJs } }));
  }, [form.code]);

  const loadPage = (page: CustomPage) => {
    setEditingId(page.id);
    const { id, updatedAt, ...data } = page;
    setForm({ ...blankPage(), ...data, code: { ...blankPage().code, ...(page.code || {}) }, seo: { ...blankPage().seo, ...(page.seo || {}) } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => { setEditingId(null); setForm(blankPage()); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const setField = <K extends keyof PageForm>(key: K, value: PageForm[K]) => setForm(prev => ({ ...prev, [key]: value }));
  const setSeo = <K extends keyof NonNullable<PageForm['seo']>>(key: K, value: NonNullable<PageForm['seo']>[K]) => setForm(prev => ({ ...prev, seo: { ...(prev.seo || {}), [key]: value } }));

  const validateSeo = () => {
    const warnings: string[] = [];
    if (!form.seoTitle?.trim()) warnings.push('SEO title is empty.');
    else if ((form.seoTitle || '').length > 60) warnings.push('SEO title is longer than about 60 characters.');
    if (!form.metaDescription?.trim()) warnings.push('Meta description is empty.');
    else if ((form.metaDescription || '').length > 160) warnings.push('Meta description is longer than about 160 characters.');
    if (!/<h1\b/i.test(code)) warnings.push('No H1 heading was detected in the page code.');
    if (!seo.canonicalUrl?.trim()) warnings.push('Canonical URL is not set; the production URL will be used automatically.');
    if (seo.robotsIndex === false) warnings.push('This page is set to NOINDEX, so search engines should not index it.');
    if (seo.schemaJsonLd?.trim()) {
      try { JSON.parse(seo.schemaJsonLd); } catch { warnings.push('Schema / JSON-LD contains invalid JSON.'); }
    }
    if (!warnings.length) return onShowToast('SEO check passed: the main fields look ready.', 'success');
    onShowToast(`SEO check: ${warnings[0]}${warnings.length > 1 ? ` (+${warnings.length - 1} more)` : ''}`, 'info');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim()) return onShowToast('Page title and URL slug are required.', 'error');
    const slug = form.slug.toLowerCase().trim().replace(/^\/+|\/+$/g, '').replace(/\s+/g, '-').replace(/[^a-z0-9\-/]/g, '');
    if (!slug) return onShowToast('Please enter a valid URL slug.', 'error');
    const duplicate = customPages.find(p => p.slug === slug && p.id !== editingId);
    if (duplicate) return onShowToast('That URL is already used by another custom page.', 'error');
    if (seo.schemaJsonLd?.trim()) {
      try { JSON.parse(seo.schemaJsonLd); } catch { return onShowToast('Schema / JSON-LD must contain valid JSON.', 'error'); }
    }
    setSaving(true);
    try {
      const payload: PageForm = {
        ...form,
        slug,
        editorMode: 'code',
        code: { html: form.code?.html || '', css: form.code?.css || '', js: form.code?.js || '' },
        seo: { ...form.seo }
      };
      if (editingId) await updateCustomPage(editingId, payload);
      else await addCustomPage(payload);
      onShowToast(editingId ? 'Page updated successfully.' : 'New code page created successfully.', 'success');
      if (!editingId) resetForm();
    } catch (err: any) { onShowToast(err?.message || 'Could not save page.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (page: CustomPage) => {
    if (!window.confirm(`Delete “${page.title}”?`)) return;
    await deleteCustomPage(page.id); if (editingId === page.id) resetForm(); onShowToast('Page deleted.', 'info');
  };

  return <div className="space-y-6">
    <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex items-center justify-between gap-4">
      <div><div className="flex items-center gap-2"><FileCode2 className="w-5 h-5 text-[#086A47]"/><h1 className="text-xl font-extrabold text-[#0E2145]">Pages & Page Builder</h1></div><p className="text-xs text-slate-600 mt-1 font-medium">Create custom pages from one complete HTML file. Put your HTML, CSS and JavaScript together in the editor. Existing website pages are not changed.</p></div>
      <button type="button" onClick={resetForm} className="px-4 py-2 rounded-xl bg-emerald-50 text-[#086A47] text-xs font-bold flex items-center gap-2"><Plus className="w-4 h-4"/> New Page</button>
    </div>

    <form onSubmit={handleSave} className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <label className="text-xs font-bold text-slate-700">Page Title<input value={form.title} onChange={e => setField('title', e.target.value)} placeholder="Quran for Beginners" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-emerald-500"/></label>
        <label className="text-xs font-bold text-slate-700">URL Slug<input value={form.slug} onChange={e => setField('slug', e.target.value)} placeholder="quran-for-beginners" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-emerald-500"/><span className="block mt-1 text-[10px] text-slate-500">You can use subpaths too, e.g. courses/quran-for-kids</span></label>
        <label className="text-xs font-bold text-slate-700">Navigation Label<input value={form.navLabel || ''} onChange={e => setField('navLabel', e.target.value)} placeholder="Quran for Beginners" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-emerald-500"/></label>
        <label className="text-xs font-bold text-slate-700">Parent Menu<select value={form.parentNavId || ''} onChange={e => setField('parentNavId', e.target.value)} className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none"><option value="">Top-level page</option><option value="courses">Courses</option><option value="kids-zone">Kids</option><option value="resources">Resources</option></select></label>
        <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-xs font-bold"><input type="checkbox" checked={form.showInNavigation} onChange={e => setField('showInNavigation', e.target.checked)} className="w-4 h-4"/> Show this page in website navigation</label>
        <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-xs font-bold"><input type="checkbox" checked={form.published} onChange={e => setField('published', e.target.checked)} className="w-4 h-4"/> Publish page publicly</label>
      </div>

      <div className="border-t pt-5 space-y-4">
        <div className="flex items-center justify-between gap-3"><div><h2 className="font-extrabold text-[#0E2145] flex items-center gap-2"><Code2 className="w-5 h-5 text-[#086A47]"/> HTML / CSS / JavaScript Editor</h2><p className="text-[11px] text-slate-500 mt-1">Design the whole page yourself. Code runs in a sandboxed preview and cannot access the Admin Panel or Supabase credentials.</p></div><span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 text-[#086A47] font-extrabold">3 CODE TABS</span></div>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b1220] shadow-lg">
          <div className="flex items-center gap-1 px-3 py-2 bg-[#111827] border-b border-slate-700">
            {(['html','css','js'] as const).map(tab => <button key={tab} type="button" onClick={() => setCodeTab(tab)} className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold ${codeTab === tab ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>{tab.toUpperCase()}</button>)}
            <span className="ml-auto text-[10px] text-slate-400 font-mono">{countLines(codeTab === 'html' ? code : codeTab === 'css' ? css : js)} lines</span>
          </div>
          <textarea spellCheck={false} value={codeTab === 'html' ? code : codeTab === 'css' ? css : js} onChange={e => setField('code', { html: code, css, js, [codeTab]: e.target.value })} className="w-full min-h-[520px] resize-y bg-[#0b1220] text-slate-100 font-mono text-[12px] leading-5 p-4 outline-none border-0" placeholder={codeTab === 'html' ? '<main>...</main>' : codeTab === 'css' ? 'body { ... }' : 'document.querySelector(...)'} />
        </div>
        <div className="flex flex-wrap gap-2"><button type="button" onClick={() => setField('code', { html: starterHtml, css: starterCss, js: starterJs })} className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">Load starter</button><button type="button" onClick={() => setPreviewOpen(v => !v)} className="px-3 py-2 rounded-xl bg-emerald-50 text-[#086A47] text-xs font-bold flex items-center gap-2"><Eye className="w-4 h-4"/>{previewOpen ? 'Hide Preview' : 'Live Preview'}</button></div>
        {previewOpen && <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white"><div className="px-4 py-2.5 bg-slate-50 border-b text-xs font-bold text-slate-700">Live Preview</div><iframe title="Page code live preview" sandbox="allow-scripts allow-forms allow-popups allow-top-navigation-by-user-activation" srcDoc={buildPreviewDocument(code, css, js)} className="w-full h-[650px] border-0" /></div>}
      </div>

      <div className="border-t pt-5 space-y-4">
        <button type="button" onClick={() => setSeoOpen(v => !v)} className="w-full flex items-center justify-between text-left"><div><h2 className="font-extrabold text-[#0E2145] flex items-center gap-2"><Search className="w-5 h-5 text-[#086A47]"/> Advanced SEO & Search Settings</h2><p className="text-[11px] text-slate-500 mt-1">Technical SEO controls for Google and other search/AI crawlers. These settings improve readiness but cannot guarantee rankings.</p></div><span className="text-xs font-bold text-[#086A47]">{seoOpen ? 'Hide' : 'Show'}</span></button>
        {seoOpen && <div className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <label className="text-xs font-bold text-slate-700">SEO Title<input value={form.seoTitle || ''} onChange={e => setField('seoTitle', e.target.value)} placeholder="Online Quran Classes for Beginners | Al Hadi" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/><span className="block mt-1 text-[10px] text-slate-500">{(form.seoTitle || '').length} characters</span></label>
            <label className="text-xs font-bold text-slate-700">Focus Topic / Keyword<input value={seo.focusKeyword || ''} onChange={e => setSeo('focusKeyword', e.target.value)} placeholder="online Quran classes" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/><span className="block mt-1 text-[10px] text-slate-500">For your editorial guidance; the meta keywords tag is not added.</span></label>
            <label className="text-xs font-bold text-slate-700 md:col-span-2">Meta Description<textarea value={form.metaDescription || ''} onChange={e => setField('metaDescription', e.target.value)} rows={3} placeholder="Explain the page clearly and naturally for searchers." className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/><span className="block mt-1 text-[10px] text-slate-500">{(form.metaDescription || '').length} characters</span></label>
            <label className="text-xs font-bold text-slate-700 md:col-span-2">Canonical URL<input value={seo.canonicalUrl || ''} onChange={e => setSeo('canonicalUrl', e.target.value)} placeholder="https://www.alhadiquran.com/courses/quran-for-kids" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 text-xs font-bold"><input type="checkbox" checked={seo.robotsIndex !== false} onChange={e => setSeo('robotsIndex', e.target.checked)} className="w-4 h-4"/> Allow indexing</label>
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 text-xs font-bold"><input type="checkbox" checked={seo.robotsFollow !== false} onChange={e => setSeo('robotsFollow', e.target.checked)} className="w-4 h-4"/> Allow link following</label>
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 text-xs font-bold"><input type="checkbox" checked={seo.sitemapIncluded !== false} onChange={e => setSeo('sitemapIncluded', e.target.checked)} className="w-4 h-4"/> Include in sitemap</label>
            <label className="text-xs font-bold text-slate-700">Change Frequency<select value={seo.changeFrequency || 'weekly'} onChange={e => setSeo('changeFrequency', e.target.value as any)} className="mt-1 w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"><option>always</option><option>hourly</option><option>daily</option><option>weekly</option><option>monthly</option><option>yearly</option><option>never</option></select></label>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="text-xs font-bold text-slate-700">Open Graph Title<input value={seo.ogTitle || ''} onChange={e => setSeo('ogTitle', e.target.value)} placeholder="Leave empty to use SEO title" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <label className="text-xs font-bold text-slate-700">Open Graph Image URL<input value={seo.ogImageUrl || ''} onChange={e => setSeo('ogImageUrl', e.target.value)} placeholder="https://..." className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <label className="text-xs font-bold text-slate-700 md:col-span-2">Open Graph Description<textarea value={seo.ogDescription || ''} onChange={e => setSeo('ogDescription', e.target.value)} rows={2} placeholder="Leave empty to use meta description" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <label className="text-xs font-bold text-slate-700">Social Card<select value={seo.twitterCard || 'summary_large_image'} onChange={e => setSeo('twitterCard', e.target.value as any)} className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"><option value="summary_large_image">Large image</option><option value="summary">Small summary</option></select></label>
            <label className="text-xs font-bold text-slate-700">Author / Organization<input value={seo.authorName || ''} onChange={e => setSeo('authorName', e.target.value)} placeholder="Al Hadi Quran Academy" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <label className="text-xs font-bold text-slate-700">Breadcrumb Label<input value={seo.breadcrumbLabel || ''} onChange={e => setSeo('breadcrumbLabel', e.target.value)} placeholder="Quran for Kids" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <label className="text-xs font-bold text-slate-700">Sitemap Priority<input type="number" min="0" max="1" step="0.1" value={seo.sitemapPriority ?? 0.7} onChange={e => setSeo('sitemapPriority', Math.max(0, Math.min(1, Number(e.target.value))))} className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
          </div>

          <label className="text-xs font-bold text-slate-700 block">Schema / JSON-LD<textarea value={seo.schemaJsonLd || ''} onChange={e => setSeo('schemaJsonLd', e.target.value)} rows={10} spellCheck={false} placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Your Page"\n}'} className="mt-1 w-full px-3.5 py-2.5 bg-slate-950 text-emerald-100 border border-slate-800 rounded-xl font-mono text-xs leading-5"/><span className="block mt-1 text-[10px] text-slate-500">Paste valid JSON-LD only. You can use WebPage, Article, Course, ProfilePage, BreadcrumbList, Organization, etc. Validate structured data before publishing.</span></label>

          <div className="flex flex-wrap gap-2"><button type="button" onClick={validateSeo} className="px-4 py-2.5 rounded-xl bg-emerald-50 text-[#086A47] text-xs font-extrabold flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Check SEO</button><div className="flex items-center gap-2 text-[10px] text-slate-500 px-2"><AlertTriangle className="w-4 h-4"/> SEO settings help search engines understand your page; they do not guarantee a ranking.</div></div>

          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white"><div className="px-4 py-2 bg-slate-50 border-b text-xs font-bold">Search Preview</div><div className="p-5"><div className="text-lg text-blue-700 font-medium truncate">{form.seoTitle || form.title || 'Your page title'}</div><div className="text-xs text-emerald-700 mt-1">www.alhadiquran.com/{form.slug || 'your-page'}</div><div className="text-sm text-slate-600 mt-1 line-clamp-2">{form.metaDescription || 'Your meta description will appear here.'}</div></div></div>
        </div>}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2 border-t"><div className="text-[11px] text-slate-500">{editing ? `Editing: ${editing.title}` : 'New custom code page'} · Changes are saved to your CMS/Supabase when you save.</div><div className="flex gap-2"><button type="button" onClick={resetForm} className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">Clear</button><button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#0A9A63] text-white text-xs font-extrabold flex items-center gap-2 disabled:opacity-60"><Save className="w-4 h-4"/>{saving ? 'Saving...' : editing ? 'Update Page' : 'Create Page'}</button></div></div>
    </form>

    <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs"><div className="flex items-center justify-between mb-4"><h2 className="font-extrabold text-[#0E2145]">Your Custom Pages</h2><span className="text-[10px] text-slate-500">{customPages.length} page{customPages.length === 1 ? '' : 's'}</span></div>
      {customPages.length === 0 ? <p className="text-sm text-slate-500">No custom pages yet. Create your first page above.</p> : <div className="space-y-3">{customPages.map(page => <div key={page.id} className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="font-bold text-[#0E2145] truncate">{page.title}</p><span className={`text-[9px] px-2 py-0.5 rounded-full font-extrabold ${page.published ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>{page.published ? 'PUBLISHED' : 'DRAFT'}</span><span className="text-[9px] px-2 py-0.5 rounded-full font-extrabold bg-blue-50 text-blue-700">{page.editorMode === 'code' ? 'CODE' : 'VISUAL'}</span></div><p className="text-[11px] text-slate-500 mt-1">/{page.slug}</p></div><div className="flex gap-2 shrink-0"><button type="button" onClick={() => loadPage(page)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">Edit</button>{page.published && <button type="button" onClick={() => window.open(`/${page.slug}`, '_blank', 'noopener,noreferrer')} className="px-3 py-2 rounded-xl bg-emerald-50 text-[#086A47] text-xs font-bold">View</button>}<button type="button" onClick={() => handleDelete(page)} className="p-2 rounded-xl bg-red-50 text-red-600" title="Delete"><Trash2 className="w-4 h-4"/></button></div></div>)}</div>}
    </div>
  </div>;
};
