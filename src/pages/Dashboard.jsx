import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  ArrowUpRight,
  BarChart3,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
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
    archived: projects.filter(
      (p) => p.status === 'Archived' || p.status === 'Laid to Rest' || p.status === 'Salvaged'
    ).length,
  };

  const lifecycleItems = [
    {
      title: 'New Burial',
      description: 'Document a paused project, preserve its context, and record why you stopped.',
      icon: Plus,
      action: () => setBurialModalOpen(true),
      cta: 'Record project',
    },
    {
      title: 'Revive',
      description: 'Return to a resting project, log progress, and define the smallest next step.',
      icon: RefreshCw,
      to: '/revive',
      cta: 'Open revive queue',
    },
    {
      title: 'Crypt Archive',
      description: 'Search, filter, and inspect every project record stored in your archive.',
      icon: Archive,
      to: '/crypt',
      cta: 'Browse crypt',
    },
    {
      title: 'Autopsy Lab',
      description: 'Review lifecycle counts, common pause reasons, and reusable components.',
      icon: BarChart3,
      to: '/autopsy',
      cta: 'Inspect insights',
    },
  ];

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Editorial Hero */}
        <section className="space-y-4 border-b border-theme-border pb-10">
          <div className="border-l-2 border-theme-accent pl-3">
            <span className="text-meta uppercase tracking-widest text-theme-accent font-medium">
              Digital Archive
            </span>
          </div>
          <h1 className="font-serif-title text-display font-medium text-theme-text max-w-2xl">
            Not every project gets a second life.
          </h1>
          <p className="text-body text-theme-text-muted max-w-xl leading-relaxed">
            A quiet record of what you built, why it stopped, and what deserves to be revived, salvaged, or laid to rest.
          </p>
        </section>

        {/* Horizontal Statistics Strip */}
        <section aria-label="Archive statistics" className="border-b border-theme-border pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-theme-border">
            <div className="py-3 sm:py-0 sm:pr-6">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Total</p>
              <p className="font-serif-title text-section font-medium text-theme-text mt-1">
                {stats.total}
              </p>
            </div>
            <div className="py-3 sm:py-0 sm:px-6">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Resting</p>
              <p className="font-serif-title text-section font-medium text-theme-accent mt-1">
                {stats.resting}
              </p>
            </div>
            <div className="py-3 sm:py-0 sm:px-6">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Revived</p>
              <p className="font-serif-title text-section font-medium text-theme-sage mt-1">
                {stats.revived}
              </p>
            </div>
            <div className="py-3 sm:py-0 sm:pl-6">
              <p className="text-meta text-theme-text-muted uppercase tracking-wider">Archived</p>
              <p className="font-serif-title text-section font-medium text-theme-text mt-1">
                {stats.archived}
              </p>
            </div>
          </div>
        </section>

        {/* Intentional 2×2 Lifecycle Section */}
        <section className="space-y-6">
          <h2 className="font-serif-title text-section font-medium text-theme-text">Lifecycle</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lifecycleItems.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="surface-elevated rounded-lg p-6 h-full flex flex-col justify-between gap-4 hover:border-theme-accent transition-colors text-left">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded bg-theme-bg-secondary border border-theme-border flex items-center justify-center text-theme-accent">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif-title text-body font-medium text-theme-text">
                      {item.title}
                    </h3>
                    <p className="text-meta text-theme-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-meta font-medium text-theme-accent">
                    {item.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              );

              return item.to ? (
                <Link key={item.title} to={item.to} className="block h-full">
                  {inner}
                </Link>
              ) : (
                <button
                  key={item.title}
                  type="button"
                  onClick={item.action}
                  className="block w-full h-full"
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </section>

        {/* Editorial Project Archive List */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-theme-border pb-4">
            <div>
              <h2 className="font-serif-title text-section font-medium text-theme-text">
                Project Archive
              </h2>
              <p className="text-meta text-theme-text-muted mt-1">
                {projects.length === 0
                  ? 'No projects recorded yet.'
                  : `${projects.length} recorded ${projects.length === 1 ? 'entry' : 'entries'}.`}
              </p>
            </div>
            <Link
              to="/crypt"
              className="text-meta font-medium text-theme-accent hover:text-theme-accent-hover inline-flex items-center gap-1"
            >
              View full archive
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="surface-elevated rounded-lg p-12 text-center space-y-4">
              <Archive className="w-6 h-6 text-theme-text-subtle mx-auto" />
              <p className="text-body text-theme-text">Your archive is empty.</p>
              <p className="text-meta text-theme-text-muted max-w-sm mx-auto">
                Start by recording an unfinished project to preserve its context and track its lifecycle.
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
                <div
                  key={project.id}
                  className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-theme-bg-secondary/50 px-2 -mx-2 rounded transition-colors"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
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
                    <p className="text-meta text-theme-text-muted line-clamp-2 max-w-2xl">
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
                      <button
                        type="button"
                        onClick={() => deleteProject && deleteProject(project.id)}
                        className="p-1.5 rounded border border-theme-border text-theme-text-subtle hover:text-theme-destructive hover:border-theme-destructive transition-colors"
                        aria-label={`Delete ${project.name}`}
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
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
