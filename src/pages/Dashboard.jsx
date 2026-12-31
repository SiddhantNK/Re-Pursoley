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
      return 'text-theme-sage bg-theme-sage-surface border-theme-sage/30';
    case 'Fresh Grave':
    case 'Resting':
      return 'text-theme-accent bg-theme-accent-surface border-theme-accent/30';
    default:
      return 'text-theme-text-muted bg-theme-surface-tertiary border-theme-border';
  }
};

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Editorial Hero */}
        <section className="space-y-6 border-b border-theme-border pb-12">
          <div className="border-l-2 border-theme-accent pl-3">
            <span className="text-meta uppercase tracking-widest text-theme-accent font-medium">
              The Graveyard
            </span>
          </div>
          <h1 className="font-serif-title text-display font-medium text-theme-text max-w-2xl">
            Ideas deserve a place to rest.
          </h1>
          <p className="text-body text-theme-text-muted max-w-xl leading-relaxed">
            Your unfinished work, preserved with context. Revisit what matters. Let go of what doesn&apos;t.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setBurialModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-body font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Burial</span>
            </button>
            <Link
              to="/crypt"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-theme-border text-body text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
            >
              <span>Explore Archive</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Compact Horizontal Statistics Strip */}
        <section aria-label="Archive statistics" className="border-b border-theme-border pb-8">
          <div className="flex flex-wrap items-baseline gap-x-10 gap-y-4 sm:divide-x sm:divide-theme-border">
            <div className="sm:pr-10">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Total</p>
              <p className="font-serif-title text-section font-medium text-theme-text mt-1">
                {stats.total}
              </p>
            </div>
            <div className="sm:px-10">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Resting</p>
              <p className="font-serif-title text-section font-medium text-theme-accent mt-1">
                {stats.resting}
              </p>
            </div>
            <div className="sm:pl-10">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Revived</p>
              <p className="font-serif-title text-section font-medium text-theme-sage mt-1">
                {stats.revived}
              </p>
            </div>
          </div>
        </section>

        {/* Recent Entries — Primary Focus */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-theme-border pb-4">
            <div>
              <h2 className="font-serif-title text-section font-medium text-theme-text">
                Recent Entries
              </h2>
              <p className="text-meta text-theme-text-muted mt-1">
                {projects.length === 0
                  ? 'No archived projects yet.'
                  : `${projects.length} ${projects.length === 1 ? 'record' : 'records'} in your archive.`}
              </p>
            </div>
            <Link
              to="/crypt"
              className="text-meta font-medium text-theme-accent hover:text-theme-accent-hover inline-flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="surface-elevated rounded-lg p-12 text-center space-y-4">
              <Archive className="w-6 h-6 text-theme-text-subtle mx-auto" />
              <p className="text-body text-theme-text">Your archive is empty.</p>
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
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-theme-bg-secondary/50 px-3 -mx-3 rounded transition-colors"
                >
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/grave/${project.id}`}
                        className="font-serif-title text-body font-medium text-theme-text hover:text-theme-accent transition-colors truncate"
                      >
                        {project.name}
                      </Link>
                      <span
                        className={`text-meta px-2 py-0.5 rounded border ${getStatusClass(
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

                  <div className="flex flex-wrap items-center gap-6 flex-shrink-0">
                    <div className="text-meta text-theme-text-subtle space-y-0.5">
                      <div>Created {formatDate(project.createdAt)}</div>
                      <div>Updated {formatDate(project.updatedAt)}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/grave/${project.id}`}
                        className="px-3 py-1.5 rounded border border-theme-border text-meta text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
                      >
                        Open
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
