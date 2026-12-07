import { SectionWrapper, SectionHeader } from '@/components/layout/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { experiences } from '@/data/experience';
import { formatDateRange, cn } from '@/lib/utils';
import type { Experience as ExperienceItem } from '@/types';

const typeIcons: Record<ExperienceItem['type'], React.ReactNode> = {
  work: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  education: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  project: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  certification: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  volunteer: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm-6 0a3 3 0 11-6 0 3 3 0 016 0zm12 7.5a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

const typeColors: Record<ExperienceItem['type'], string> = {
  work: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  education: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  project: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  certification: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  volunteer: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
};

export function Experience() {
  const workExperiences = experiences.filter((e) => e.type === 'work');
  const educationExperiences = experiences.filter((e) => e.type === 'education');
  const otherExperiences = experiences.filter((e) => !['work', 'education'].includes(e.type));

  return (
    <SectionWrapper
      id="experience"
      background="muted"
      padding="lg"
    >
      <SectionHeader
        title="經歷與專業認證"
        subtitle="EXPERIENCE & CERTIFICATIONS"
        description="資料庫管理與維運職涯歷程、學術背景以及相關專業認證時間軸。"
        align="center"
      />

      <div className="space-y-16">
        {[
          { title: '工作經歷', items: workExperiences, type: 'work' as const },
          { title: '專業認證與其他經驗', items: otherExperiences, type: 'certification' as const },
          { title: '教育背景', items: educationExperiences, type: 'education' as const },
        ].map((section) => (
          section.items.length > 0 && (
            <div key={section.title} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', typeColors[section.type])}>
                  {typeIcons[section.type]}
                </div>
                <h3 className="text-2xl font-bold text-foreground">{section.title}</h3>
                <span className="flex-1 h-px bg-border" aria-hidden="true" />
              </div>

              <div className="relative ml-5 border-l-2 border-border pl-6">
                {section.items.map((exp, index) => (
                  <ExperienceCard
                    key={exp.id}
                    exp={exp}
                    type={exp.type}
                    isLast={index === section.items.length - 1}
                  />
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </SectionWrapper>
  );
}

function ExperienceCard({
  exp,
  type,
  isLast,
}: {
  exp: ExperienceItem;
  type: ExperienceItem['type'];
  isLast: boolean;
}) {
  return (
    <div
      className={cn(
        'relative pb-8 before:absolute before:top-1 before:left-[-31px] before:w-3 before:h-3 before:rounded-full before:border-2 before:border-primary before:bg-background',
        isLast && 'pb-2'
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn('flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center', typeColors[type])}>
          {typeIcons[type]}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="font-semibold text-foreground">{exp.title}</h4>
              <p className="text-muted-foreground text-sm">{exp.company}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
              <span>{formatDateRange(exp.startDate, exp.endDate, exp.current)}</span>
              {exp.location && <span>· {exp.location}</span>}
            </div>
          </div>

          {exp.description.length > 0 && (
            <ul className="space-y-1.5 text-sm text-muted-foreground mb-4">
              {exp.description.map((item, i) => (
                <li key={i} className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/60">
                  {item}
                </li>
              ))}
            </ul>
          )}

          {(exp.skills.length > 0 || (exp.links && exp.links.length > 0)) && (
            <div className="flex flex-wrap items-center gap-2">
              {exp.skills.slice(0, 8).map((skill) => (
                <Badge key={skill} variant="outline" size="sm" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {exp.skills.length > 8 && (
                <Badge variant="outline" size="sm" className="text-xs">
                  +{exp.skills.length - 8} 更多
                </Badge>
              )}
              {exp.links && exp.links.map((link) => (
                <Button key={`${link.type}-${link.url}`} variant="ghost" size="sm" asChild className="h-8 px-2">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs">
                    {link.label || link.type}
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
