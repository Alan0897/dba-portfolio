import { useState, useMemo } from 'react';
import { SectionWrapper, SectionHeader } from '@/components/layout/SectionWrapper';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { projects, projectCategories } from '@/data/projects';
import { assetUrl, cn } from '@/lib/utils';
import type { Project, ProjectCategory } from '@/types';

const categoryIcons: Record<ProjectCategory, React.ReactNode> = {
  'ha-dr': (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  tuning: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  migration: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  automation: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  'cloud-db': (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  other: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
};

const statusLabels: Record<Project['status'], string> = {
  completed: '已完成',
  'in-progress': '持續演進',
  archived: '封存',
};

const statusColors: Record<Project['status'], string> = {
  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  archived: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredProjects = useMemo(() => {
    return projects.filter((p) => p.featured);
  }, []);

  return (
    <SectionWrapper
      id="projects"
      background="default"
      padding="lg"
    >
      <SectionHeader
        title="實戰專案與架構案例"
        subtitle="DBA CASE STUDIES"
        description="精選過往資料庫架構設計、慢查詢調校、零停機遷移與自動化可觀測性建置案例。"
        align="center"
      />

      <div className="mb-12">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6" role="group" aria-label="專案分類篩選">
          {projectCategories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200 cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                activeCategory === category.value
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20'
                  : 'bg-background text-muted-foreground border-border hover:text-foreground hover:border-primary/50'
              )}
              aria-pressed={activeCategory === category.value}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="max-w-xl mx-auto">
          <label htmlFor="project-search" className="sr-only">搜尋專案</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="project-search"
              type="search"
              placeholder="搜尋專案名稱、資料庫引擎、架構關鍵字..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-border rounded-lg bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 placeholder:text-muted-foreground"
              aria-describedby="search-hint"
            />
          </div>
          <p id="search-hint" className="mt-2 text-sm text-muted-foreground text-center">
            找到 {filteredProjects.length} 個專案案例
          </p>
        </div>
      </div>

      {featuredProjects.length > 0 && activeCategory === 'all' && searchQuery === '' && (
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center">代表性實戰案例</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects
          .filter((p) => !(activeCategory === 'all' && searchQuery === '' && p.featured))
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="col-span-full text-center py-16">
          <svg className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-muted-foreground">沒有符合條件的專案案例</p>
          <p className="text-sm text-muted-foreground mt-1">嘗試調整分類條件或搜尋關鍵字</p>
        </div>
      )}
    </SectionWrapper>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      variant="interactive"
      padding="none"
      className="overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-900">
        {project.thumbnail ? (
          <img
            src={assetUrl(project.thumbnail)}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground/50">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          {project.featured && (
            <Badge variant="primary" className="text-xs">
              精選案例
            </Badge>
          )}
          <Badge variant="outline" className={cn('text-xs border-0', statusColors[project.status])}>
            {statusLabels[project.status]}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 w-8 h-8 rounded-lg bg-slate-950/80 text-blue-400 flex items-center justify-center border border-slate-700">
          {categoryIcons[project.category]}
        </div>
      </div>

      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

          {project.impact && (
            <div className="mb-4 px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium">
              成效指標：{project.impact}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.techStack.slice(0, 6).map((tech) => (
              <Badge key={tech} variant="outline" size="sm" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 6 && (
              <Badge variant="outline" size="sm" className="text-xs">
                +{project.techStack.length - 6} 更多
              </Badge>
            )}
          </div>

          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" size="sm" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6 pt-4 mt-0 flex flex-wrap gap-2 border-t border-border">
        {project.links.map((link) => (
          <Button
            key={`${link.type}-${link.url}`}
            variant="outline"
            size="sm"
            asChild
            className="flex-1 sm:flex-none min-w-[110px]"
          >
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
              {link.type === 'github' && (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              )}
              {link.type === 'doc' && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
              {link.type === 'demo' && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              )}
              {link.type === 'website' && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              )}
              {link.label || link.type}
            </a>
          </Button>
        ))}
      </CardFooter>
    </Card>
  );
}
