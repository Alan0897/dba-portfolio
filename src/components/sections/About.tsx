import { SectionWrapper, SectionHeader } from '@/components/layout/SectionWrapper';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { profile } from '@/data/profile';
import { skills, levelColors } from '@/data/skills';
import { assetUrl, cn } from '@/lib/utils';

const statusDotColors = {
  green: 'bg-green-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
} as const;

export function About() {
  return (
    <SectionWrapper
      id="about"
      background="muted"
      padding="lg"
    >
      <SectionHeader
        title="關於我"
        subtitle="ABOUT DBA"
        description="深耕資料庫架構與可靠性工程，專注於守護核心業務資料的穩定性、效能與安全合規。"
        align="center"
      />

      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-8">
          <Card variant="bordered" padding="lg">
            <h3 className="text-xl font-semibold text-foreground mb-4">個人簡介與目標</h3>
            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              {profile.description.split('\n').filter(Boolean).map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'font-medium text-foreground text-base sm:text-lg' : undefined}>
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </Card>

          <Card variant="bordered" padding="lg">
            <h3 className="text-xl font-semibold text-foreground mb-4">DBA 核心優勢</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {profile.highlights.map((item, index) => (
                <div key={index} className="flex gap-3 p-4 bg-muted/40 rounded-lg hover:bg-muted/70 transition-colors">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="bordered" padding="lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">資料庫與維運技術棧</h3>
              <span className="text-sm text-muted-foreground">共 {skills.length} 項技能</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill.id}
                  variant="outline"
                  className={cn(
                    'hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-colors',
                    levelColors[skill.level]
                  )}
                >
                  {skill.name}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card variant="elevated" padding="lg" className="sticky top-24">
            <div className="text-center mb-6">
              <img
                src={assetUrl(profile.avatar)}
                alt={`${profile.name} 頭像`}
                className="w-20 h-20 mx-auto mb-4 rounded-full object-cover border-2 border-border bg-slate-900"
              />
              <h3 className="text-lg font-semibold text-foreground">{profile.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{profile.title}</p>
              <p className="text-xs text-muted-foreground mt-2">{profile.location}</p>
            </div>

            <div className="space-y-3 mb-6 p-4 bg-muted/40 rounded-lg">
              {profile.metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{metric.label}</span>
                  <span className="font-semibold text-foreground font-mono">{metric.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              {profile.resumeUrl && (
                <Button className="w-full" asChild>
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    下載完整履歷 (PDF)
                  </a>
                </Button>
              )}
              <Button variant="outline" className="w-full" asChild>
                <a href="#contact">技術交流 / 顧問洽詢</a>
              </Button>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="text-sm font-medium text-foreground mb-3">目前狀態</h4>
              <div className="space-y-2 text-sm">
                {profile.statusItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-muted-foreground">
                    <span className={cn('w-2 h-2 rounded-full flex-shrink-0', statusDotColors[item.color])} aria-hidden="true" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}
