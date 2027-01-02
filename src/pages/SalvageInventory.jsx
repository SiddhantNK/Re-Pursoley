import React, { useState, useEffect, useCallback } from 'react';
import {
  Archive,
  CheckCircle2,
  ExternalLink,
  Layers,
  Plus,
  Search,
  Trash2,
  X,
  AlertCircle,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectContext';

const ASSET_TYPES = [
  'React Component',
  'Flutter Widget',
  'Backend API',
  'Authentication Module',
  'Database Schema',
  'Algorithm',
  'Script / Automation',
  'Infrastructure Config',
  'Design System',
  'Documentation',
  'Research / Findings',
];

const STATUS_META = {
  reusable: {
    label: 'Reusable',
    className: 'text-theme-sage border-theme-sage/40 bg-theme-sage-surface',
  },
  reused: {
    label: 'Already Reused',
    className: 'text-theme-accent border-theme-accent/40 bg-theme-accent-surface',
  },
  not_worth_salvaging: {
    label: 'Retired',
    className: 'text-theme-text-muted border-theme-border bg-theme-surface-tertiary',
  },
};

const EMPTY_FORM = {
  name: '',
  description: '',
  asset_type: 'React Component',
  project_id: '',
  technology: '',
  reference_url: '',
  reusability_notes: '',
  status: 'reusable',
};

const SalvageInventory = () => {
  const { user } = useAuth();
  const { projects } = useProjects();

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const loadAssets = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const { data, error: fetchError } = await supabase
      .from('salvage_assets')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setAssets(data || []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !supabase || !user) return;
    setSaving(true);
    setError('');

    const payload = {
      user_id: user.id,
      project_id: form.project_id || null,
      name: form.name.trim(),
      description: form.description.trim(),
      asset_type: form.asset_type,
      technology: form.technology.trim(),
      reference_url: form.reference_url.trim(),
      reusability_notes: form.reusability_notes.trim(),
      status: form.status,
    };

    const { data, error: insertError } = await supabase
      .from('salvage_assets')
      .insert(payload)
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
    } else if (data) {
      setAssets((prev) => [data, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
    }
    setSaving(false);
  };

  const handleStatusChange = async (id, nextStatus) => {
    if (!supabase) return;
    const { error: updateError } = await supabase
      .from('salvage_assets')
      .update({ status: nextStatus, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (updateError) {
      setError(updateError.message);
    } else {
      setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a)));
    }
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    const { error: deleteError } = await supabase
      .from('salvage_assets')
      .delete()
      .eq('id', id);

    if (deleteError) {
      setError(deleteError.message);
    } else {
      setAssets((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const projectNameById = (projectId) => {
    if (!projectId) return null;
    const found = projects.find((p) => p.id === projectId);
    return found?.name || null;
  };

  const filtered = assets.filter((asset) => {
    if (statusFilter !== 'all' && asset.status !== statusFilter) return false;
    if (typeFilter !== 'all' && asset.asset_type !== typeFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        asset.name.toLowerCase().includes(q) ||
        asset.description.toLowerCase().includes(q) ||
        asset.technology.toLowerCase().includes(q) ||
        asset.asset_type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const reusableCount = assets.filter((a) => a.status === 'reusable').length;
  const reusedCount = assets.filter((a) => a.status === 'reused').length;

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-theme-border pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-theme-accent" aria-hidden="true" />
              <span className="text-meta uppercase tracking-[0.18em] text-theme-accent font-medium">
                Reusable Engineering Assets
              </span>
            </div>
            <h1 className="font-serif-title text-display font-medium text-theme-text">
              Salvage Inventory
            </h1>
            <p className="text-body text-theme-text-muted max-w-xl">
              Document components, APIs, schemas, and research worth keeping from paused projects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-meta font-semibold transition-colors flex-shrink-0"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{showForm ? 'Cancel' : 'Catalog Asset'}</span>
          </button>
        </section>

        {/* Compact Ledger */}
        <section className="flex flex-wrap items-baseline gap-x-10 gap-y-4 sm:divide-x sm:divide-theme-border border-b border-theme-border pb-6">
          <div className="sm:pr-10">
            <p className="text-meta uppercase tracking-wider text-theme-text-muted">Total</p>
            <p className="font-serif-title text-section font-medium text-theme-text tabular-nums mt-1">
              {assets.length}
            </p>
          </div>
          <div className="sm:px-10">
            <p className="text-meta uppercase tracking-wider text-theme-text-muted">Reusable</p>
            <p className="font-serif-title text-section font-medium text-theme-sage tabular-nums mt-1">
              {reusableCount}
            </p>
          </div>
          <div className="sm:pl-10">
            <p className="text-meta uppercase tracking-wider text-theme-text-muted">Reused</p>
            <p className="font-serif-title text-section font-medium text-theme-accent tabular-nums mt-1">
              {reusedCount}
            </p>
          </div>
        </section>

        {error && (
          <div className="p-3 rounded border border-theme-destructive/40 bg-theme-destructive-surface text-meta text-theme-destructive flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Create Asset Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="surface-elevated rounded-lg p-6 space-y-5 animate-slide-up"
          >
            <h2 className="font-serif-title text-section font-medium text-theme-text">
              Catalog reusable asset
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">Asset name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. JWT Auth Middleware"
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">Asset type</label>
                <select
                  value={form.asset_type}
                  onChange={(e) => setForm((f) => ({ ...f, asset_type: e.target.value }))}
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                >
                  {ASSET_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">Technology</label>
                <input
                  type="text"
                  value={form.technology}
                  onChange={(e) => setForm((f) => ({ ...f, technology: e.target.value }))}
                  placeholder="e.g. React, FastAPI, PostgreSQL"
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">
                  Source project (optional)
                </label>
                <select
                  value={form.project_id}
                  onChange={(e) => setForm((f) => ({ ...f, project_id: e.target.value }))}
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                >
                  <option value="">None / standalone</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-meta text-theme-text-muted mb-1.5">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="What does this asset do?"
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">
                  Repository or file reference
                </label>
                <input
                  type="text"
                  value={form.reference_url}
                  onChange={(e) => setForm((f) => ({ ...f, reference_url: e.target.value }))}
                  placeholder="https://github.com/..."
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                >
                  <option value="reusable">Reusable</option>
                  <option value="reused">Already Reused</option>
                  <option value="not_worth_salvaging">Not Worth Salvaging</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-meta text-theme-text-muted mb-1.5">
                  Reusability notes
                </label>
                <textarea
                  rows={2}
                  value={form.reusability_notes}
                  onChange={(e) => setForm((f) => ({ ...f, reusability_notes: e.target.value }))}
                  placeholder="What needs adapting before reusing it?"
                  className="w-full px-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded border border-theme-border text-meta text-theme-text-muted hover:text-theme-text"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-meta font-semibold disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Asset'}
              </button>
            </div>
          </form>
        )}

        {/* Filters */}
        <section className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-theme-text-subtle absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, technology, or type..."
              className="w-full pl-9 pr-3 py-2 rounded bg-theme-surface border border-theme-border text-meta text-theme-text placeholder-theme-text-subtle focus:border-theme-accent focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded bg-theme-surface border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
          >
            <option value="all">All statuses</option>
            <option value="reusable">Reusable</option>
            <option value="reused">Already Reused</option>
            <option value="not_worth_salvaging">Retired</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded bg-theme-surface border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
          >
            <option value="all">All types</option>
            {ASSET_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </section>

        {/* Asset Index */}
        {loading ? (
          <div className="py-12 text-center text-meta text-theme-text-muted">
            Loading salvage inventory...
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-theme-border rounded-lg p-12 text-center space-y-3 bg-theme-bg-secondary/50">
            <Layers className="w-6 h-6 text-theme-text-subtle mx-auto" />
            <p className="font-serif-title text-body text-theme-text">
              {assets.length === 0 ? 'No reusable assets catalogued yet.' : 'No assets match your filters.'}
            </p>
            <p className="text-meta text-theme-text-muted max-w-sm mx-auto">
              {assets.length === 0
                ? 'Start recording components, APIs, schemas, or research worth preserving across projects.'
                : 'Try adjusting your search or filter selections.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-theme-border border-y border-theme-border">
            {filtered.map((asset, idx) => {
              const statusMeta = STATUS_META[asset.status] || STATUS_META.reusable;
              const projName = projectNameById(asset.project_id);
              return (
                <article
                  key={asset.id}
                  className="archive-row py-6 pl-4 pr-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-theme-bg-secondary/40"
                >
                  <div className="flex items-start gap-5 min-w-0 flex-1">
                    <span className="text-meta text-theme-text-subtle tabular-nums pt-1 flex-shrink-0">
                      {String(idx + 1).padStart(3, '0')}
                    </span>
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif-title text-body font-medium text-theme-text">
                          {asset.name}
                        </h3>
                        <span className={`text-meta px-2 py-0.5 rounded border ${statusMeta.className}`}>
                          {statusMeta.label}
                        </span>
                        <span className="text-meta text-theme-text-subtle">{asset.asset_type}</span>
                      </div>
                      {asset.description && (
                        <p className="text-meta text-theme-text-muted max-w-2xl leading-relaxed">
                          {asset.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-meta text-theme-text-subtle">
                        {asset.technology && <span>Tech: {asset.technology}</span>}
                        {projName && (
                          <span className="inline-flex items-center gap-1">
                            <Archive className="w-3 h-3" /> {projName}
                          </span>
                        )}
                        {asset.reference_url && (
                          <a
                            href={asset.reference_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-theme-accent hover:underline"
                          >
                            Reference <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      {asset.reusability_notes && (
                        <p className="text-meta text-theme-text-subtle italic">
                          Note: {asset.reusability_notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-12 lg:pl-0 flex-shrink-0">
                    <select
                      value={asset.status}
                      onChange={(e) => handleStatusChange(asset.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded bg-theme-surface border border-theme-border text-meta text-theme-text focus:border-theme-accent focus:outline-none"
                      aria-label={`Change status for ${asset.name}`}
                    >
                      <option value="reusable">Reusable</option>
                      <option value="reused">Already Reused</option>
                      <option value="not_worth_salvaging">Retired</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDelete(asset.id)}
                      className="p-1.5 rounded border border-theme-border text-theme-text-subtle hover:text-theme-destructive hover:border-theme-destructive transition-colors"
                      aria-label={`Delete ${asset.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SalvageInventory;
