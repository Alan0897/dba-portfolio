import { useState } from 'react';
import { Link } from 'react-scroll';
import { Button } from '@/components/ui/Button';
import { profile, siteConfig } from '@/data/profile';
import { cn } from '@/lib/utils';
import { useDarkMode, useScrollPosition } from '@/hooks/useScrollSpy';

const navItems = [
  { id: 'about', label: '關於我' },
  { id: 'projects', label: '實戰專案' },
  { id: 'experience', label: '經歷與認證' },
  { id: 'skills', label: '技術能力' },
  { id: 'contact', label: '聯絡我' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScrollPosition();
  const { isDark, toggleDarkMode } = useDarkMode();
  const isScrolled = scrollY > 20;

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/95 backdrop-blur-sm shadow-sm border-b border-border'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="container-custom" aria-label="主導覽列">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="flex items-center gap-2 font-semibold text-xl text-foreground hover:opacity-80 transition-opacity cursor-pointer"
            aria-label={`${siteConfig.name} - 首頁`}
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground text-sm font-bold">
              DB
            </span>
            <span className="hidden sm:block">{profile.name}</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                activeClass="text-foreground after:scale-x-100"
                className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 after:origin-center hover:after:scale-x-100 transition-all duration-200"
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              aria-label={isDark ? '切換至淺色模式' : '切換至深色模式'}
              title={isDark ? '切換至淺色模式' : '切換至深色模式'}
            >
              {isDark ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </Button>

            {profile.resumeUrl && (
              <Button variant="outline" size="sm" className="hidden lg:inline-flex" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  下載履歷
                </a>
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? '關閉選單' : '開啟選單'}
            >
              {isMobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </Button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-border bg-background',
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 border-t-0'
          )}
          role="navigation"
          aria-label="行動裝置選單"
        >
          <div className="py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                className="px-4 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors cursor-pointer"
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
            {profile.resumeUrl && (
              <Button variant="outline" className="px-4 mt-2" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  下載履歷
                </a>
              </Button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
