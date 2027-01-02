import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Archive, ArrowUpRight, Plus, Trash2 } from 'lucide-react';
import NewBurialModal from '../components/NewBurialModal';
import { useProjects } from '../context/ProjectContext';

const formatDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const getStatusClass = (status) => {
  switch (status) {
    case 'Revived':
    case 'Reborn':
      return 'text-theme-sage border-theme-sage/40 bg-theme-sage-surface';
    case 'Fresh Grave':
    case 'Resting':
      return 'text-theme-accent border-theme-accent/40 bg-theme-accent-surface';
    default:
      return 'text-theme-text-muted border-theme-border bg-theme-surface-tertiary';
  }
};

const formatIndex = (idx) => String(idx + 1).padStart(3, '0');

const Dashboard = () => {
  const { projects, deleteProject } = useProjects();
  const [burialModalOpen, setBurialModalOpen] = useState(false);

  const stats = {
    total: projects.length,
    resting: projects.filter((p) => p.status === 'Resting' || p.status === 'Fresh Grave').length,
    revived: projects.filter((p) => p.status === 'Revived' || p.status === 'Reborn').length,
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Asymmetric Editorial Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-theme-border pb-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-theme-accent" aria-hidden="true" />
              <span className="text-meta uppercase tracking-[0.18em] text-theme-accent font-medium">
                Digital Specimen Archive
              </span>
            </div>
            <h1 className="font-serif-title text-display font-medium text-theme-text tracking-tight">
              Ideas deserve a place to rest.
            </h1>
            <p className="text-body text-theme-text-muted max-w-xl leading-relaxed">
              Your unfinished work, preserved with context. Revisit what matters. Let go of what doesn&apos;t.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setBurialModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-meta font-semibold tracking-wide transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Burial</span>
              </button>
              <Link
                to="/crypt"
                className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-theme-border text-meta font-medium text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
              >
                <span>Explore Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Compact Archival Ledger */}
          <div className="lg:col-span-5">
            <div className="border-t border-theme-border pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-meta uppercase tracking-[0.16em] text-theme-text-subtle">
                  Archive Ledger
                </span>
                <span className="text-meta text-theme-text-subtle tabular-nums">
                  {new Date().getFullYear()}
                </span>
              </div>
              <div className="grid grid-cols-3 divide-x divide-theme-border border-y border-theme-border py-5">
                <div className="pr-4">
                  <p className="text-meta text-theme-text-muted uppercase tracking-wider">Total</p>
                  <p className="font-serif-title text-section font-medium text-theme-text mt-1 tabular-nums">
                    {stats.total}
                  </p>
                </div>
                <div className="px-4">
                  <p className="text-meta text-theme-text-muted uppercase tracking-wider">Resting</p>
                  <p className="font-serif-title text-section font-medium text-theme-accent mt-1 tabular-nums">
                    {stats.resting}
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-meta text-theme-text-muted uppercase tracking-wider">Revived</p>
                  <p className="font-serif-title text-section font-medium text-theme-sage mt-1 tabular-nums">
                    {stats.revived}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specimen Index — Primary Content */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-theme-border pb-4">
            <div className="space-y-1">
              <span className="text-meta uppercase tracking-[0.16em] text-theme-text-subtle">
                Catalogue
              </span>
              <h2 className="font-serif-title text-section font-medium text-theme-text">
                Recent Entries
              </h2>
            </div>
            <Link
              to="/crypt"
              className="group text-meta font-medium text-theme-accent hover:text-theme-accent-hover inline-flex items-center gap-1"
            >
              <span>Full Index</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="border border-theme-border rounded-lg p-12 text-center space-y-4 bg-theme-bg-secondary/60">
              <Archive className="w-6 h-6 text-theme-text-subtle mx-auto" />
              <p className="font-serif-title text-body text-theme-text">No specimens catalogued yet.</p>
              <p className="text-meta text-theme-text-muted max-w-sm mx-auto">
                Record your first unfinished project to preserve its context, progress, and next steps.
              </p>
              <button
                type="button"
                onClick={() => setBurialModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-meta font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Burial</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-theme-border border-b border-theme-border">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className="archive-row group py-6 pl-4 pr-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-theme-bg-secondary/50"
                >
                  <div className="flex items-start gap-5 min-w-0 flex-1">
                    <span className="text-meta text-theme-text-subtle tabular-nums pt-1 flex-shrink-0 tracking-wider">
                      NO. {formatIndex(index)}
                    </span>
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          to={`/grave/${project.id}`}
                          className="font-serif-title text-body font-medium text-theme-text group-hover:text-theme-accent transition-colors truncate"
                        >
                          {project.name}
                        </Link>
                        <span
                          className={`text-meta px-2 py-0.5 rounded border tracking-wide ${getStatusClass(
                            project.status
                          )}`}
                        >
                          {project.status}
                        </span>
                        <span className="text-meta text-theme-text-subtle">
                          {project.category || 'Uncategorized'}
                        </span>
                      </div>
                      <p className="text-meta text-theme-text-muted line-clamp-2 max-w-2xl leading-relaxed">
                        {project.epitaph || project.originalIdea || 'No description recorded.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 flex-shrink-0 pl-14 lg:pl-0">
                    <div className="text-meta text-theme-text-subtle space-y-0.5 tabular-nums">
                      <div>Created {formatDate(project.createdAt)}</div>
                      <div>Updated {formatDate(project.updatedAt)}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/grave/${project.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-theme-border text-meta text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      {deleteProject && (
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          className="p-1.5 rounded border border-theme-border text-theme-text-subtle hover:text-theme-destructive hover:border-theme-destructive transition-colors"
                          aria-label={`Delete ${project.name}`}
                          title="Delete project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <NewBurialModal isOpen={burialModalOpen} onClose={() => setBurialModalOpen(false)} />
    </div>
  );
};

export default Dashboard;
