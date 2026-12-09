'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { gql } from '@/lib/gql';
import ProjectArticleFields from '@/components/admin/ProjectArticleFields';
import { parseProjectArticle } from '@/lib/project-article';
import type { Project } from '@/lib/types';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Save, X, LogOut, Rocket, MessageSquare, Check, Ban, Calendar, Globe, Monitor, Apple, Terminal, ShoppingBag, Link, Play, Upload, ImageIcon, AlertTriangle, Loader2, Mail, Star, Eye, Smartphone } from 'lucide-react';

/** Try hard to extract a human-readable message from any error shape
 *  (graphql-request, fetch, plain Error, JSON blobs, etc). */
function extractErrorMessage(err: any): string {
  if (!err) return 'Error desconocido';
  if (typeof err === 'string') return err;
  // graphql-request shape
  const gqlErrors = err?.response?.errors;
  if (Array.isArray(gqlErrors) && gqlErrors.length) {
    return gqlErrors.map((e: any) => e?.message || JSON.stringify(e)).join(' · ');
  }
  if (err?.message) {
    // graphql-request sometimes stuffs the whole JSON into .message
    const m = String(err.message);
    // strip a leading "Project validation failed:" payload tail
    const idx = m.indexOf(': {');
    return idx > 0 ? m.slice(0, idx) : m;
  }
  try { return JSON.stringify(err); } catch { return 'Error desconocido'; }
}

function slugify(s: string): string {
  return (s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/graphql').replace(/\/graphql\/?$/, '');

const ADMIN_DATA = `query {
  esProjects: projects(locale: "es", includeHidden: true) {
    id slug order featured color isMobile tech year visible
    i18n { name tagline description longDescription }
    repos { type url label isPublic }
    links { web playStore appStore windows macOS linux msStore }
    screenshots { url caption }
    thumbnail
  }
  enProjects: projects(locale: "en", includeHidden: true) {
    id slug order featured color isMobile tech year visible
    i18n { name tagline description longDescription }
    repos { type url label isPublic }
    links { web playStore appStore windows macOS linux msStore }
    screenshots { url caption }
    thumbnail
  }
  siteConfig(locale: "es") {
    profile { name role bio }
    social { github linkedin youtube email }
    avatar
    workingOn { title name proposalId }
  }
  proposals {
    id name email title message status createdAt
  }
}`;

const CREATE = `mutation($input: CreateProjectInput!) { createProject(input: $input) { id } }`;
const UPDATE = `mutation($input: UpdateProjectInput!) { updateProject(input: $input) { id } }`;
const DELETE = `mutation($id: String!) { deleteProject(id: $id) }`;
const LOGOUT = `mutation { logout }`;

const ACCEPT_PROPOSAL = `mutation($id: String!) { acceptProposal(id: $id) { id status } }`;
const REJECT_PROPOSAL = `mutation($id: String!) { rejectProposal(id: $id) { id status } }`;
const COMPLETE_PROPOSAL = `mutation($id: String!) { completeProposal(id: $id) { id status } }`;
const DELETE_PROPOSAL = `mutation($id: String!) { deleteProposal(id: $id) }`;
const CLEAR_WORKING_ON = `mutation { updateSiteConfig(input: { clearWorkingOn: true }) { profile { name } } }`;
const UPDATE_WORKING_ON = `mutation($title: String!, $name: String!) {
  updateSiteConfig(input: { workingOn: { title: $title, name: $name } }) {
    profile { name }
  }
}`;

type Form = {
  id?: string;
  slug: string;
  color: string;
  order: number;
  featured: boolean;
  visible: boolean;
  isMobile: boolean;
  year?: number;
  thumbnail?: string;
  tech: string;
  nameEs: string; taglineEs: string; descEs: string; longEs: string;
  nameEn: string; taglineEn: string; descEn: string; longEn: string;
  web: string; playStore: string; appStore: string;
  windows: string; macOS: string; linux: string; msStore: string;
  repos: { type: string; url: string; label: string; isPublic: boolean }[];
};

const blank: Form = {
  slug: '', color: '#8b5cf6', order: 0, featured: false, visible: true, isMobile: false,
  tech: '', nameEs: '', taglineEs: '', descEs: '', longEs: '',
  nameEn: '', taglineEn: '', descEn: '', longEn: '',
  web: '', playStore: '', appStore: '', windows: '', macOS: '', linux: '', msStore: '', repos: [],
};

export default function Admin() {
  const router = useRouter();
  const [list, setList] = useState<Project[]>([]);
  const [enList, setEnList] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Form | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [proposals, setProposals] = useState<any[]>([]);
  const [siteConfig, setSiteConfig] = useState<any>(null);
  const [tab, setTab] = useState<'projects' | 'proposals'>('projects');

  async function load() {
    try {
      const r: any = await gql().request(ADMIN_DATA);
      setList(r.esProjects || []);
      setEnList(r.enProjects || []);
      setProposals(r.proposals || []);
      setSiteConfig(r.siteConfig || null);
    } catch (e) {
      console.error(e);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleAcceptProposal(id: string) {
    try {
      await gql().request(ACCEPT_PROPOSAL, { id });
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  async function handleRejectProposal(id: string) {
    try {
      await gql().request(REJECT_PROPOSAL, { id });
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  async function handleCompleteProposal(id: string) {
    try {
      await gql().request(COMPLETE_PROPOSAL, { id });
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  async function handleDeleteProposal(id: string) {
    if (!confirm('¿Borrar esta propuesta permanentemente?')) return;
    try {
      await gql().request(DELETE_PROPOSAL, { id });
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  async function handleClearWorkingOn() {
    try {
      await gql().request(CLEAR_WORKING_ON);
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  async function handleSetWorkingOn(title: string, name: string) {
    try {
      await gql().request(UPDATE_WORKING_ON, { title, name });
      load();
    } catch (e: any) {
      alert('Error: ' + (e.message || 'unknown'));
    }
  }

  function startEdit(p: Project) {
    const enProject = enList.find((x) => x.id === p.id);
    setEditing({
      id: p.id, slug: p.slug, color: p.color, order: p.order, featured: p.featured,
      visible: p.visible, isMobile: p.isMobile, year: p.year, thumbnail: p.thumbnail,
      tech: (p.tech || []).join(', '),
      nameEs: p.i18n?.name || '', taglineEs: p.i18n?.tagline || '', descEs: p.i18n?.description || '', longEs: p.i18n?.longDescription || '',
      nameEn: enProject?.i18n?.name || '', taglineEn: enProject?.i18n?.tagline || '', descEn: enProject?.i18n?.description || '', longEn: enProject?.i18n?.longDescription || '',
      web: p.links?.web || '', playStore: p.links?.playStore || '', appStore: p.links?.appStore || '',
      windows: p.links?.windows || '', macOS: p.links?.macOS || '', linux: p.links?.linux || '', msStore: p.links?.msStore || '',
      repos: (p.repos || []).map((r) => ({ type: r.type, url: r.url, label: r.label || '', isPublic: r.isPublic })),
    });
  }

  const savedProject = list.find(({ id }) => id === editing?.id);
  const savedEnglish = enList.find(({ id }) => id === editing?.id);

  async function save() {
    if (!editing) return;
    setFormError(null);

    // --- Client-side validation: surface required fields BEFORE hitting the API ---
    const errors: string[] = [];
    let workingSlug = (editing.slug || '').trim();
    const nameEs = (editing.nameEs || '').trim();
    const nameEn = (editing.nameEn || '').trim();
    if (!nameEs && !nameEn) {
      errors.push('Falta el nombre del proyecto (en español o inglés).');
    }
    if (!workingSlug) {
      // Try to auto-generate from nameEs/nameEn instead of failing
      workingSlug = slugify(nameEs || nameEn);
      if (!workingSlug) {
        errors.push('Falta el slug (identificador url-friendly). Ej: "mi-proyecto".');
      } else {
        // reflect it in the form so user sees what was used
        setEditing({ ...editing, slug: workingSlug });
      }
    } else if (!/^[a-z0-9][a-z0-9-_]{0,59}$/.test(workingSlug)) {
      errors.push('Slug inválido: usa solo minúsculas, números y guiones (- _).');
    }
    if (errors.length) {
      setFormError(errors.join(' '));
      // Scroll to top of the modal so user sees the banner
      try {
        document.querySelector('[data-modal-scroll]')?.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {}
      return;
    }

    setSaving(true);
    const input: any = {
      slug: workingSlug, color: editing.color, order: Number(editing.order),
      featured: editing.featured, visible: editing.visible, isMobile: editing.isMobile,
      year: editing.year ? Number(editing.year) : undefined,
      thumbnail: editing.thumbnail || undefined,
      tech: editing.tech.split(',').map((t) => t.trim()).filter(Boolean),
      i18n: {
        es: { name: nameEs || nameEn, tagline: editing.taglineEs, description: editing.descEs, longDescription: editing.longEs },
        en: { name: nameEn || nameEs, tagline: editing.taglineEn || editing.taglineEs, description: editing.descEn || editing.descEs, longDescription: editing.longEn },
      },
      links: {
        web: editing.web || undefined,
        playStore: editing.playStore || undefined,
        appStore: editing.appStore || undefined,
        windows: editing.windows || undefined,
        macOS: editing.macOS || undefined,
        linux: editing.linux || undefined,
        msStore: editing.msStore || undefined,
      },
      repos: editing.repos.filter((r) => r.url),
    };
    try {
      if (editing.id) await gql().request(UPDATE, { input: { id: editing.id, ...input } });
      else await gql().request(CREATE, { input });
      setEditing(null);
      setFormError(null);
      load();
    } catch (e: any) {
      setFormError(extractErrorMessage(e));
      try {
        document.querySelector('[data-modal-scroll]')?.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {}
    } finally {
      setSaving(false);
    }
  }

  async function del(id: string) {
    if (!confirm('¿Borrar este proyecto?')) return;
    await gql().request(DELETE, { id });
    load();
  }

  async function logout() {
    try { await gql().request(LOGOUT); } catch {}
    document.cookie = 'pf_token=; path=/; max-age=0';
    router.push('/');
  }

  return (
    <main className="relative z-10 min-h-[100svh] p-4 sm:p-6 md:p-10 max-w-6xl mx-auto safe-x">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-10">
        <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-3">
          <Rocket className="text-violet-400" size={22} /> <span className="text-gradient">Mission Control</span>
        </h1>
        <div className="flex gap-2">
          {tab === 'projects' && (
            <button onClick={() => { setFormError(null); setEditing({ ...blank }); }} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-violet-500 text-slate-900 rounded-lg font-semibold hover:bg-violet-400 transition text-sm">
              <Plus size={16} /> Nuevo
            </button>
          )}
          <button onClick={logout} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 glass rounded-lg hover:bg-white/10 transition text-sm">
            <LogOut size={16} /> <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </header>

      {/* Tabs Selector */}
      <div className="flex gap-6 border-b border-white/10 mb-8">
        <button
          onClick={() => setTab('projects')}
          className={`pb-3 text-sm font-semibold tracking-wider transition relative outline-none ${
            tab === 'projects' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Proyectos
          {tab === 'projects' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-500" />
          )}
        </button>
        <button
          onClick={() => setTab('proposals')}
          className={`pb-3 text-sm font-semibold tracking-wider transition relative outline-none flex items-center gap-2 ${
            tab === 'proposals' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          <span>Propuestas y Mensajes</span>
          {proposals.filter((p) => p.status === 'pending').length > 0 && (
            <span className="bg-violet-500 text-slate-900 text-[10px] px-2 py-0.5 rounded-full font-extrabold animate-pulse">
              {proposals.filter((p) => p.status === 'pending').length}
            </span>
          )}
          {tab === 'proposals' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-500" />
          )}
        </button>
      </div>

      {loading && <div className="text-slate-400">Cargando…</div>}

      {!loading && tab === 'projects' && (
        <>
          {list.length === 0 && (
            <div className="glass rounded-xl p-8 text-center text-slate-400">
              <p className="mb-2">Aún no hay proyectos.</p>
              <p className="text-sm text-slate-500">Crea el primero con el botón <b>Nuevo</b> ↑</p>
            </div>
          )}

          <div className="space-y-3">
            {list.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4"
                style={{ borderLeftColor: p.color, borderLeftWidth: 4 }}
              >
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex-shrink-0 overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center"
                  style={{ boxShadow: `inset 0 0 0 1px ${p.color}33` }}
                >
                  {p.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.thumbnail} alt={p.i18n?.name || p.slug} className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="text-[10px] sm:text-xs font-bold" style={{ color: p.color }}>
                      {(p.i18n?.name || p.slug || '?').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold truncate text-sm sm:text-base">{p.i18n?.name || p.slug}</span>
                    {p.featured && <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-amber-400 text-amber-400"><Star size={12} aria-hidden="true" /></span>}
                    {p.visible && parseProjectArticle(p.i18n.longDescription) && <span className="text-xs text-emerald-300">Artículo publicado</span>}
                    {!p.visible && <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-slate-500 text-slate-400">HIDDEN</span>}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-mono truncate">{p.slug} · order {p.order} {p.year ? `· ${p.year}` : ''}</div>
                </div>
                <button onClick={() => startEdit(p)} className="p-2 hover:bg-white/10 active:bg-white/15 rounded-lg" aria-label="Edit"><Pencil size={16} /></button>
                <button onClick={() => del(p.id)} className="p-2 hover:bg-rose-500/20 active:bg-rose-500/30 rounded-lg text-rose-400" aria-label="Delete"><Trash2 size={16} /></button>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {!loading && tab === 'proposals' && (
        <>
          {/* Active work in progress banner */}
          {siteConfig?.workingOn ? (
            <div className="glass rounded-xl p-4 mb-6 border border-amber-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xs font-mono tracking-wider text-amber-400 uppercase mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Trabajo en Curso Activo
                </h3>
                <p className="text-sm text-slate-200 font-semibold">{siteConfig.workingOn.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">Cliente: {siteConfig.workingOn.name}</p>
              </div>
              <button
                onClick={handleClearWorkingOn}
                className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 active:bg-rose-500/25 text-rose-400 text-xs font-semibold rounded-lg transition border border-rose-500/20"
              >
                Desactivar Estado
              </button>
            </div>
          ) : (
            <div className="glass rounded-xl p-4 mb-6 border border-emerald-500/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xs font-mono tracking-wider text-emerald-400 uppercase mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Estado Disponible
                </h3>
                <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                  Actualmente se muestra "Disponible para proyectos" en el portfolio. Puedes activar un estado de trabajo aceptando una propuesta de la lista de abajo, o creándolo manualmente.
                </p>
              </div>
              <button
                onClick={() => {
                  const t = prompt('Título del proyecto:');
                  const n = prompt('Nombre del cliente / empresa:');
                  if (t && n) handleSetWorkingOn(t, n);
                }}
                className="px-3.5 py-2 bg-violet-500 hover:bg-violet-400 text-slate-900 font-bold text-xs rounded-lg transition"
              >
                + Activar Manualmente
              </button>
            </div>
          )}

          {/* Proposals List */}
          {proposals.length === 0 && (
            <div className="glass rounded-xl p-8 text-center text-slate-400">
              <p className="mb-2">Aún no hay propuestas ni mensajes.</p>
              <p className="text-sm text-slate-500">Los mensajes enviados desde el formulario de contacto aparecerán aquí.</p>
            </div>
          )}

          <div className="space-y-4">
            {proposals.map((p) => {
              let badgeColor = 'text-slate-400 border-slate-500/20 bg-slate-500/5';
              let badgeText = 'Pendiente';
              if (p.status === 'accepted') {
                badgeColor = 'text-violet-300 border-violet-500/20 bg-violet-500/10';
                badgeText = 'Aceptado (En Curso)';
              } else if (p.status === 'completed') {
                badgeColor = 'text-emerald-300 border-emerald-500/20 bg-emerald-500/10';
                badgeText = 'Completado';
              } else if (p.status === 'rejected') {
                badgeColor = 'text-rose-400 border-rose-500/20 bg-rose-500/10';
                badgeText = 'Rechazado';
              }

              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-xl p-4 sm:p-5 flex flex-col gap-4 border border-white/5 hover:border-white/10 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="font-semibold text-base text-slate-200">{p.title}</h4>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeColor}`}>
                          {badgeText.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-2 gap-y-1">
                        <span className="font-medium text-slate-300">{p.name}</span>
                        <span className="text-slate-600">·</span>
                        <a href={`mailto:${p.email}`} className="text-violet-400 hover:underline">{p.email}</a>
                      </p>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5 sm:self-start mt-1 sm:mt-0">
                      <Calendar size={12} /> {new Date(p.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  <div className="text-sm text-slate-300 bg-black/20 rounded-lg p-3 whitespace-pre-wrap leading-relaxed font-sans border border-white/5">
                    {p.message}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={`mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(`Re: ${p.title}`)}&body=${encodeURIComponent(`Hola ${p.name},\n\n`)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold rounded-lg transition"
                    >
                      <Mail size={13} /> Responder por correo
                    </a>
                    {p.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAcceptProposal(p.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-500 hover:bg-violet-400 text-slate-900 text-xs font-bold rounded-lg transition"
                        >
                          <Check size={13} /> Aceptar y Empezar
                        </button>
                        <button
                          onClick={() => handleRejectProposal(p.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 glass hover:bg-rose-500/10 hover:text-rose-300 border border-white/10 hover:border-rose-500/20 text-slate-300 text-xs font-semibold rounded-lg transition"
                        >
                          <Ban size={13} /> Rechazar
                        </button>
                      </>
                    )}
                    {p.status === 'accepted' && (
                      <>
                        <button
                          onClick={() => handleCompleteProposal(p.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 text-xs font-bold rounded-lg transition"
                        >
                          <Check size={13} /> Marcar Completado
                        </button>
                        <button
                          onClick={() => handleRejectProposal(p.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 glass hover:bg-rose-500/10 hover:text-rose-300 border border-white/10 hover:border-rose-500/20 text-slate-300 text-xs font-semibold rounded-lg transition"
                        >
                          <Ban size={13} /> Cancelar / Rechazar
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDeleteProposal(p.id)}
                      className="ml-auto p-2 hover:bg-rose-500/20 active:bg-rose-500/30 rounded-lg text-rose-400 transition"
                      title="Eliminar propuesta"
                      aria-label="Delete proposal"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
          <div
            className="flex max-h-[95svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-slate-950 sm:max-h-[90vh] sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <h2 className="text-lg sm:text-xl font-bold">{editing.id ? 'Editar' : 'Nuevo proyecto'}</h2>
              <button onClick={() => { setEditing(null); setFormError(null); }} className="p-2 hover:bg-white/10 rounded" aria-label="Close"><X size={18} /></button>
            </div>

            <div data-modal-scroll className="min-h-0 overflow-y-auto px-5 py-5 scrollbar-thin safe-x sm:px-6">
            {formError && (
              <div className="mb-4 p-3 sm:p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-200 flex items-start gap-3">
                <AlertTriangle size={18} className="flex-shrink-0 mt-0.5 text-rose-400" />
                <div className="text-sm leading-relaxed flex-1">
                  <div className="font-semibold text-rose-100 mb-0.5">No se pudo guardar el proyecto</div>
                  <div className="text-rose-200/90">{formError}</div>
                </div>
                <button onClick={() => setFormError(null)} className="text-rose-300 hover:text-rose-100 p-1 -mr-1" aria-label="Cerrar"><X size={16} /></button>
              </div>
            )}
 
            {/* General Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 bg-white/5 p-4 rounded-xl border border-white/5">
              <Field
                label="Slug (identificador URL)"
                v={editing.slug}
                placeholder="se autogenera del nombre"
                on={(v) => setEditing({ ...editing, slug: v })}
              />
              <ColorField label="Color" v={editing.color} on={(v) => setEditing({ ...editing, color: v })} />
              <Field label="Order (Orden)" v={String(editing.order)} on={(v) => setEditing({ ...editing, order: Number(v) || 0 })} type="number" />
              <Field label="Year (Año)" v={String(editing.year || '')} on={(v) => setEditing({ ...editing, year: v ? Number(v) : undefined })} type="number" />
              <div className="col-span-1 sm:col-span-2">
                <Field label="Tech stack (Tecnologías, separadas por coma)" v={editing.tech} on={(v) => setEditing({ ...editing, tech: v })} />
              </div>
            </div>

            {/* Logo / Thumbnail uploader */}
            <div className="mb-5">
              <LogoUpload
                value={editing.thumbnail || ''}
                slug={editing.slug || slugify(editing.nameEs || editing.nameEn)}
                onChange={(url) => setEditing({ ...editing, thumbnail: url })}
              />
            </div>

            {/* Checkboxes styled as modern toggle cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setEditing({ ...editing, featured: !editing.featured })}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                  editing.featured
                    ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-md shadow-amber-500/5'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                <span className="text-sm font-bold flex items-center gap-1"><Star size={15} aria-hidden="true" /> Destacado</span>
                <span className="text-[10px] opacity-75">Featured</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing({ ...editing, visible: !editing.visible })}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                  editing.visible
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-500/5'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                <span className="text-sm font-bold flex items-center gap-1"><Eye size={15} aria-hidden="true" /> Visible</span>
                <span className="text-[10px] opacity-75">Público en web</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing({ ...editing, isMobile: !editing.isMobile })}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                  editing.isMobile
                    ? 'bg-blue-500/10 border-blue-500 text-blue-400 shadow-md shadow-blue-500/5'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                <span className="text-sm font-bold flex items-center gap-1"><Smartphone size={15} aria-hidden="true" /> App Móvil</span>
                <span className="text-[10px] opacity-75">Mobile App</span>
              </button>
            </div>

            {/* Language Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <h3 className="text-xs font-mono tracking-widest text-slate-400 mb-3 border-b border-white/5 pb-2">CONTENIDO EN ESPAÑOL</h3>
                <div className="space-y-3">
                  <Field
                    label="Nombre del proyecto"
                    v={editing.nameEs}
                    on={(v) => {
                      // Auto-generate slug while it's still blank or in sync with the previous name
                      const prevAuto = slugify(editing.nameEs);
                      const next: any = { ...editing, nameEs: v };
                      if (!editing.slug || editing.slug === prevAuto) {
                        next.slug = slugify(v);
                      }
                      setEditing(next);
                    }}
                  />
                  <Field label="Tagline (Subtítulo)" v={editing.taglineEs} on={(v) => setEditing({ ...editing, taglineEs: v })} />
                  <Field label="Descripción corta" v={editing.descEs} on={(v) => setEditing({ ...editing, descEs: v })} multiline />
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <h3 className="text-xs font-mono tracking-widest text-slate-400 mb-3 border-b border-white/5 pb-2">CONTENT IN ENGLISH</h3>
                <div className="space-y-3">
                  <Field label="Project Name" v={editing.nameEn} on={(v) => setEditing({ ...editing, nameEn: v })} placeholder="Vacío = usa ES" />
                  <Field label="Tagline (Subtitle)" v={editing.taglineEn} on={(v) => setEditing({ ...editing, taglineEn: v })} placeholder="Vacío = usa ES" />
                  <Field label="Short Description" v={editing.descEn} on={(v) => setEditing({ ...editing, descEn: v })} multiline placeholder="Vacío = usa ES" />
                </div>
              </div>
            </div>

            <ProjectArticleFields
              visible={editing.visible}
              savedSlug={savedProject?.visible ? savedProject.slug : undefined}
              fields={[
                { locale: 'es', value: editing.longEs, onChange: (longEs) => setEditing({ ...editing, longEs }), published: Boolean(parseProjectArticle(savedProject?.i18n.longDescription)) },
                { locale: 'en', value: editing.longEn, onChange: (longEn) => setEditing({ ...editing, longEn }), published: Boolean(parseProjectArticle(savedEnglish?.i18n.longDescription)) },
              ]}
            />

            {/* Download Links & Platforms Grid */}
            <div className="mb-5 bg-white/5 p-4 rounded-xl border border-white/5">
              <h3 className="text-xs font-mono tracking-widest text-slate-400 mb-3 border-b border-white/5 pb-2">ENLACES DE DESCARGA Y TIENDAS</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <FieldWithIcon icon={<Globe size={16} className="text-sky-400" />} label="Sitio Web (Web App)" placeholder="https://..." v={editing.web} on={(v) => setEditing({ ...editing, web: v })} />
                  <FieldWithIcon icon={<Play size={16} className="text-emerald-400" />} label="Google Play (Android Store)" placeholder="https://play.google.com/..." v={editing.playStore} on={(v) => setEditing({ ...editing, playStore: v })} />
                  <FieldWithIcon icon={<Apple size={16} className="text-slate-300" />} label="App Store (iOS Store)" placeholder="https://apps.apple.com/..." v={editing.appStore} on={(v) => setEditing({ ...editing, appStore: v })} />
                  <FieldWithIcon icon={<ShoppingBag size={16} className="text-amber-400" />} label="Microsoft Store (Windows Store)" placeholder="https://apps.microsoft.com/..." v={editing.msStore} on={(v) => setEditing({ ...editing, msStore: v })} />
                </div>
                <div className="space-y-3">
                  <FieldWithIcon icon={<Monitor size={16} className="text-sky-300" />} label="Descarga Directa Windows (.exe / .msi)" placeholder="https://..." v={editing.windows} on={(v) => setEditing({ ...editing, windows: v })} />
                  <FieldWithIcon icon={<Apple size={16} className="text-violet-300" />} label="Descarga Directa macOS (.dmg / .zip)" placeholder="https://..." v={editing.macOS} on={(v) => setEditing({ ...editing, macOS: v })} />
                  <FieldWithIcon icon={<Terminal size={16} className="text-emerald-300" />} label="Descarga Directa Linux (.deb / .AppImage)" placeholder="https://..." v={editing.linux} on={(v) => setEditing({ ...editing, linux: v })} />
                </div>
              </div>
            </div>

            {/* Repositories Custom Cards Grid */}
            <div className="mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                <h3 className="text-xs font-mono tracking-widest text-slate-400">REPOSITORIOS DE CÓDIGO</h3>
                <button
                  type="button"
                  onClick={() => setEditing({ ...editing, repos: [...editing.repos, { type: 'frontend', url: '', label: '', isPublic: true }] })}
                  className="text-xs px-3 py-1.5 bg-violet-500 hover:bg-violet-400 text-slate-900 font-bold rounded-lg transition flex items-center gap-1.5"
                >
                  <Plus size={14} /> Agregar Repo
                </button>
              </div>
              
              {editing.repos.length === 0 && (
                <div className="text-center py-6 text-slate-500 text-sm font-mono border border-dashed border-white/10 rounded-xl">
                  Sin repositorios asignados.
                </div>
              )}

              <div className="space-y-4">
                {editing.repos.map((r, i) => (
                  <div key={i} className="bg-black/40 border border-white/5 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-[11px] font-mono text-slate-400 font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                        REPOSITORIO #{i + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const c = [...editing.repos];
                          c.splice(i, 1);
                          setEditing({ ...editing, repos: c });
                        }}
                        className="p-1 text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-mono text-slate-500 tracking-wider">TIPO DE CÓDIGO</label>
                        <select
                          value={r.type}
                          onChange={(e) => {
                            const c = [...editing.repos];
                            c[i].type = e.target.value;
                            setEditing({ ...editing, repos: c });
                          }}
                          className="mt-1 w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-violet-400"
                        >
                          {['frontend','backend','mobile','fullstack','infra','other'].map((t) => (
                            <option key={t} value={t} className="bg-slate-950">{t.toUpperCase()}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-slate-500 tracking-wider">ETIQUETA (LABEL)</label>
                        <input
                          type="text"
                          placeholder="Ej: Front, API, Mobile..."
                          value={r.label}
                          onChange={(e) => {
                            const c = [...editing.repos];
                            c[i].label = e.target.value;
                            setEditing({ ...editing, repos: c });
                          }}
                          className="mt-1 w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-violet-400"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-slate-500 tracking-wider block mb-1">VISIBILIDAD</label>
                        <div className="grid grid-cols-2 gap-1.5 mt-1">
                          <button
                            type="button"
                            onClick={() => {
                              const c = [...editing.repos];
                              c[i].isPublic = true;
                              setEditing({ ...editing, repos: c });
                            }}
                            className={`py-1.5 text-xs font-semibold rounded-lg border transition ${
                              r.isPublic
                                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                            }`}
                          >
                            Público
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const c = [...editing.repos];
                              c[i].isPublic = false;
                              setEditing({ ...editing, repos: c });
                            }}
                            className={`py-1.5 text-xs font-semibold rounded-lg border transition ${
                              !r.isPublic
                                ? 'bg-rose-500/10 border-rose-500 text-rose-400'
                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                            }`}
                          >
                            Privado
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-slate-500 tracking-wider">URL DEL REPOSITORIO</label>
                      <div className="relative mt-1 flex items-center">
                        <div className="absolute left-3 text-slate-400 pointer-events-none">
                          <Link size={14} />
                        </div>
                        <input
                          type="text"
                          placeholder="https://github.com/..."
                          value={r.url}
                          onChange={(e) => {
                            const c = [...editing.repos];
                            c[i].url = e.target.value;
                            setEditing({ ...editing, repos: c });
                          }}
                          className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-3 py-2 outline-none focus:border-violet-400 text-sm transition focus:bg-black/50"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={save}
              disabled={saving}
              className="w-full py-3.5 bg-violet-500 hover:bg-violet-400 disabled:opacity-60 text-slate-900 rounded-xl font-bold inline-flex items-center justify-center gap-2 text-base shadow-lg shadow-violet-500/20 transition active:scale-[0.99]"
            >
              <Save size={18} /> {saving ? 'Guardando…' : 'Guardar Proyecto'}
            </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-mono tracking-widest text-slate-500 mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, v, on, type = 'text', multiline = false, placeholder = '' }: { label: string; v: string; on: (v: string) => void; type?: string; multiline?: boolean; placeholder?: string }) {
  const id = `f_${label.replace(/\W/g, '_')}`;
  return (
    <div>
      <label htmlFor={id} className="text-[11px] sm:text-xs font-mono text-slate-500 tracking-widest">{label.toUpperCase()}</label>
      {multiline ? (
        <textarea id={id} value={v} placeholder={placeholder} onChange={(e) => on(e.target.value)} rows={3} className="mt-1 w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2 outline-none focus:border-violet-400 text-sm transition focus:bg-black/50" />
      ) : (
        <input id={id} type={type} value={v} placeholder={placeholder} onChange={(e) => on(e.target.value)} className="mt-1 w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2 outline-none focus:border-violet-400 text-sm transition focus:bg-black/50" />
      )}
    </div>
  );
}

function FieldWithIcon({ icon, label, v, on, placeholder = '' }: { icon: React.ReactNode; label: string; v: string; on: (v: string) => void; placeholder?: string }) {
  const id = `f_${label.replace(/\W/g, '_')}`;
  return (
    <div>
      <label htmlFor={id} className="text-[11px] sm:text-xs font-mono text-slate-500 tracking-widest">{label.toUpperCase()}</label>
      <div className="relative mt-1 flex items-center">
        <div className="absolute left-3 text-slate-400 pointer-events-none">{icon}</div>
        <input
          id={id}
          type="text"
          value={v}
          placeholder={placeholder}
          onChange={(e) => on(e.target.value)}
          className="w-full bg-black/30 border border-white/10 rounded-xl pl-10 pr-3 py-2 outline-none focus:border-violet-400 text-sm transition focus:bg-black/50"
        />
      </div>
    </div>
  );
}

function ColorField({ label, v, on }: { label: string; v: string; on: (v: string) => void }) {
  const presets = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#d946ef', // Fuchsia
    '#f43f5e', // Rose
    '#3b82f6', // Blue
    '#06b6d4', // Cyan
    '#10b981', // Emerald
    '#f59e0b', // Amber
  ];

  return (
    <div>
      <label className="text-[11px] sm:text-xs font-mono text-slate-500 tracking-widest block">{label.toUpperCase()}</label>
      
      <div className="mt-1 flex items-center gap-2">
        <div className="relative flex items-center flex-1">
          {/* Custom color preview swatch / native color trigger */}
          <div className="absolute left-2.5 w-6 h-6 rounded-lg border border-white/10 overflow-hidden cursor-pointer flex-shrink-0">
            <input
              type="color"
              value={v}
              onChange={(e) => on(e.target.value)}
              className="absolute inset-0 w-[200%] h-[200%] -translate-x-[25%] -translate-y-[25%] cursor-pointer border-0 p-0"
              style={{ backgroundColor: v }}
            />
          </div>
          <input
            type="text"
            value={v}
            onChange={(e) => on(e.target.value)}
            placeholder="#ffffff"
            maxLength={7}
            className="w-full bg-black/30 border border-white/10 rounded-xl pl-11 pr-3 py-2 outline-none focus:border-violet-400 text-sm font-mono transition focus:bg-black/50"
          />
        </div>
      </div>
      
      {/* Preset Swatches */}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {presets.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => on(color)}
            className={`w-6 h-6 rounded-full border transition-all ${
              v.toLowerCase() === color.toLowerCase()
                ? 'scale-110 border-white ring-2 ring-violet-500/50'
                : 'border-white/10 hover:scale-105 hover:border-white/30'
            }`}
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Logo / thumbnail uploader.
 * - Drag & drop or click to pick a PNG/JPG/WebP/SVG/GIF.
 * - Uploads to backend REST `POST /upload/logo` (cookie-authenticated).
 * - On success, fills `thumbnail` with the public URL.
 * - User can also paste a URL manually.
 */
function LogoUpload({
  value,
  slug,
  onChange,
}: {
  value: string;
  slug?: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  async function uploadFile(file: File) {
    setErr(null);
    const MAX = 4 * 1024 * 1024;
    if (!file.type.startsWith('image/')) {
      setErr('El archivo debe ser una imagen (PNG, JPG, WebP, SVG, GIF).');
      return;
    }
    if (file.size > MAX) {
      setErr(`Imagen muy pesada (${(file.size / 1024 / 1024).toFixed(2)} MB). Máximo 4 MB.`);
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const qs = slug ? `?slug=${encodeURIComponent(slug)}` : '';
      const res = await fetch(`${API_BASE}/upload/logo${qs}`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      if (!res.ok) {
        let msg = `HTTP ${res.status}`;
        try {
          const j = await res.json();
          msg = j?.message || j?.error || msg;
        } catch {}
        throw new Error(msg);
      }
      const data = await res.json();
      if (!data?.url) throw new Error('Respuesta inválida del servidor (sin URL).');
      onChange(data.url);
    } catch (e: any) {
      setErr(e?.message || 'No se pudo subir la imagen.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
      <h3 className="text-xs font-mono tracking-widest text-slate-400 mb-3 border-b border-white/5 pb-2 flex items-center gap-2">
        <ImageIcon size={14} className="text-violet-400" /> LOGO / THUMBNAIL DEL PROYECTO
      </h3>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Preview */}
        <div className="w-full sm:w-44 flex-shrink-0">
          <div className="aspect-video rounded-xl border border-white/10 bg-black/40 overflow-hidden flex items-center justify-center">
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="Logo preview" className="w-full h-full object-contain p-3" />
            ) : (
              <div className="text-slate-600 text-xs font-mono flex flex-col items-center gap-1">
                <ImageIcon size={28} />
                <span>Sin logo</span>
              </div>
            )}
          </div>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="mt-2 w-full text-[11px] font-mono text-rose-400 hover:text-rose-300 px-2 py-1.5 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 transition flex items-center justify-center gap-1.5"
            >
              <Trash2 size={12} /> Quitar
            </button>
          )}
        </div>

        {/* Drop zone + URL */}
        <div className="flex-1 space-y-3">
          <label
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f) uploadFile(f);
            }}
            className={`block cursor-pointer rounded-xl border-2 border-dashed transition px-4 py-6 text-center ${
              dragOver
                ? 'border-violet-400 bg-violet-500/10'
                : 'border-white/15 bg-black/30 hover:border-violet-400/50 hover:bg-black/40'
            } ${uploading ? 'opacity-60 pointer-events-none' : ''}`}
          >
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadFile(f);
                // reset so re-selecting the same file fires onChange
                e.currentTarget.value = '';
              }}
              disabled={uploading}
            />
            <div className="flex flex-col items-center gap-1.5 text-slate-300">
              {uploading ? (
                <>
                  <Loader2 size={20} className="animate-spin text-violet-400" />
                  <span className="text-sm">Subiendo…</span>
                </>
              ) : (
                <>
                  <Upload size={20} className="text-violet-400" />
                  <span className="text-sm font-semibold">Arrastra una imagen o haz clic</span>
                  <span className="text-[10px] text-slate-500 font-mono tracking-wider">PNG · JPG · WEBP · SVG · GIF · máx 4 MB</span>
                </>
              )}
            </div>
          </label>

          {/* Manual URL fallback */}
          <div>
            <label className="text-[10px] font-mono text-slate-500 tracking-widest">O PEGA UNA URL</label>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://…/logo.png"
              className="mt-1 w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2 outline-none focus:border-violet-400 text-sm font-mono transition focus:bg-black/50"
            />
          </div>

          {err && (
            <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2 flex items-start gap-2">
              <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
              <span>{err}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
