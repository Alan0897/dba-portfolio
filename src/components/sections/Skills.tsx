import { SectionWrapper, SectionHeader } from '@/components/layout/SectionWrapper';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { skills, skillCategories, levelLabels, levelColors } from '@/data/skills';
import { cn } from '@/lib/utils';
import type { Skill } from '@/types';

const levelToPercent: Record<Skill['level'], number> = {
  beginner: 25,
  intermediate: 50,
  advanced: 75,
  expert: 95,
};

type CategoryItem = (typeof skillCategories)[number] & { skills: Skill[] };

export function Skills() {
  const categorizedSkills: CategoryItem[] = skillCategories
    .map((cat) => ({
      ...cat,
      skills: skills.filter((s) => s.category === cat.key),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <SectionWrapper
      id="skills"
      background="default"
      padding="lg"
    >
      <SectionHeader
        title="資料庫與維運技術能力"
        subtitle="TECHNICAL SKILLS"
        description="按領域分類的 DBA 技術圖譜，涵蓋關聯式資料庫、NoSQL/快取、HA/DR、監控診斷、雲端資料庫與自動化維運。"
        align="center"
      />

      <div className="space-y-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {categorizedSkills.map((category) => (
            <SkillCategoryCard key={category.key} category={category} />
          ))}
        </div>

        <div className="mt-12">
          <Card variant="bordered" padding="lg">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">熟練度分級說明</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
              {(Object.entries(levelLabels) as [Skill['level'], string][]).map(([level, label]) => (
                <div key={level} className="p-4 rounded-lg bg-muted/40">
                  <div className={cn('w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center font-bold', levelColors[level])}>
                    {levelToPercent[level]}%
                  </div>
                  <h4 className="font-medium text-foreground">{label}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {getLevelDescription(level)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SkillCategoryCard({ category }: { category: CategoryItem }) {
  const categorySkills = [...category.skills].sort(
    (a, b) => levelToPercent[b.level] - levelToPercent[a.level]
  );

  return (
    <Card variant="bordered" padding="lg" className="h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-2xl', category.color)}>
          {category.icon}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{category.label}</h3>
          <p className="text-sm text-muted-foreground">{category.skills.length} 項專業能力</p>
        </div>
      </div>

      <div className="space-y-4">
        {categorySkills.map((skill) => (
          <SkillItem key={skill.id} skill={skill} />
        ))}
      </div>
    </Card>
  );
}

function SkillItem({ skill }: { skill: Skill }) {
  const percent = levelToPercent[skill.level];

  return (
    <div className="group">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="font-medium text-foreground text-sm sm:text-base truncate">{skill.name}</span>
          {skill.yearsOfExperience && (
            <Badge variant="secondary" size="sm" className="text-xs whitespace-nowrap">
              {skill.yearsOfExperience} 年
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Badge variant="outline" size="sm" className={cn('text-xs border-0', levelColors[skill.level])}>
            {levelLabels[skill.level]}
          </Badge>
          <span className="text-xs sm:text-sm font-mono text-muted-foreground w-10 text-right">{percent}%</span>
        </div>
      </div>
      <Progress value={percent} className="h-2" />
    </div>
  );
}

function getLevelDescription(level: Skill['level']): string {
  const descriptions: Record<Skill['level'], string> = {
    beginner: '熟悉基本原理與建置，可於指導下協助維運',
    intermediate: '能獨立負責日常維運、備份與常見異常排查',
    advanced: '深入引擎內部機制，能處理高併發與效能瓶頸',
    expert: '架構設計與技術決策等級，具大型線上事故處理與調優實戰',
  };
  return descriptions[level];
}
