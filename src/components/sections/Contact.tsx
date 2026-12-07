import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionWrapper, SectionHeader } from '@/components/layout/SectionWrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { contactConfig, profile } from '@/data/profile';
import { cn } from '@/lib/utils';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  const validateForm = () => {
    const newErrors: Partial<typeof formData> = {};
    if (!formData.name.trim()) newErrors.name = '請輸入姓名';
    if (!formData.email.trim()) newErrors.email = '請輸入 Email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email 格式不正確';
    if (!formData.subject.trim()) newErrors.subject = '請輸入主旨';
    if (!formData.message.trim()) newErrors.message = '請輸入訊息內容';
    else if (formData.message.trim().length < 10) newErrors.message = '訊息至少 10 字元';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');

    if (!contactConfig.formAction) {
      const mailtoSubject = encodeURIComponent(formData.subject);
      const mailtoBody = encodeURIComponent(
        `姓名：${formData.name}\n聯絡信箱：${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      return;
    }

    try {
      const response = await fetch(contactConfig.formAction, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('提交失敗');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const githubSocial = profile.social.find((s) => s.platform === 'github');
  const linkedinSocial = profile.social.find((s) => s.platform === 'linkedin');

  const contactMethods = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    ...(githubSocial
      ? [
          {
            label: githubSocial.label || 'GitHub',
            value: githubSocial.handle || githubSocial.url,
            href: githubSocial.url,
            icon: (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            ),
          },
        ]
      : []),
    ...(linkedinSocial
      ? [
          {
            label: linkedinSocial.label || 'LinkedIn',
            value: linkedinSocial.handle || linkedinSocial.url,
            href: linkedinSocial.url,
            icon: (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            ),
          },
        ]
      : []),
  ];

  return (
    <SectionWrapper
      id="contact"
      background="muted"
      padding="lg"
    >
      <SectionHeader
        title="聯絡我"
        subtitle="CONTACT"
        description="有資料庫架構設計、SQL 效能調校、上雲遷移需求，或想交換 DBA 實務經驗？歡迎隨時聯繫我。"
        align="center"
      />

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>發送訊息</CardTitle>
            <CardDescription>我通常會在 24 小時內回覆</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                label="姓名"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="您的姓名 / 稱呼"
                required
                autoComplete="name"
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="your@email.com"
                required
                autoComplete="email"
              />
              <Input
                label="主旨"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                error={errors.subject}
                placeholder="資料庫架構諮詢 / 效能調校 / 工作機會 / 技術交流"
                required
              />
              <Textarea
                label="訊息內容"
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                placeholder="請簡述您的資料庫類型（如 PostgreSQL / MySQL / SQL Server）、目前遇到的瓶頸或合作需求..."
                rows={5}
                required
              />

              {status === 'success' && (
                <div className="p-4 rounded-lg bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-sm" role="alert">
                  {contactConfig.formAction
                    ? '訊息發送成功！我會盡快回覆您。'
                    : `已為您開啟郵件軟體寄送至 ${profile.email}，若未自動開啟請直接複製信箱聯繫。`}
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 rounded-lg bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-sm" role="alert">
                  發送失敗，請稍後再試，或直接寄 Email 至 {profile.email}
                </div>
              )}

              <Button type="submit" className="w-full" size="lg" loading={status === 'submitting'}>
                {status === 'submitting' ? '發送中...' : '發送訊息'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card variant="bordered" padding="lg">
            <CardHeader>
              <CardTitle>其他聯絡方式</CardTitle>
              <CardDescription>歡迎透過 Email 或技術社群聯繫</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactMethods.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.label === 'Email' ? undefined : '_blank'}
                  rel={contact.label === 'Email' ? undefined : 'noopener noreferrer'}
                  className={cn(
                    'flex items-center gap-4 p-4 rounded-lg border border-border',
                    'hover:bg-accent hover:border-primary/50 transition-all duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
                  )}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    {contact.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{contact.label}</p>
                    <p className="text-sm text-muted-foreground truncate">{contact.value}</p>
                  </div>
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </CardContent>
          </Card>

          <Card variant="bordered" padding="lg">
            <CardHeader>
              <CardTitle>常見問題 (DBA FAQ)</CardTitle>
              <CardDescription>協作與技術支援方式說明</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactConfig.faqs.map((faq, index) => (
                <details key={index} className="group border border-border rounded-lg overflow-hidden">
                  <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                    <span className="font-medium text-foreground">{faq.q}</span>
                    <svg className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-4 pb-4 text-muted-foreground text-sm leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}
