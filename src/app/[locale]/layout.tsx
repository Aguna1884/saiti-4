import { getDictionary } from '@/lib/i18n/dictionary';
import { Locale } from '@/types/i18n';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Noto_Sans_Georgian } from 'next/font/google';
import Script from 'next/script';

const notoGeorgian = Noto_Sans_Georgian({
  variable: '--font-noto-georgian',
  subsets: ['georgian'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  const currentLocale = (locale === 'en' ? 'en' : 'ka') as Locale;
  const dict = getDictionary(currentLocale);

  return (
    <html
      lang={currentLocale}
      className={`${notoGeorgian.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 font-sans economic-grid-pattern">
        <Script
          id="theme-initializer"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
        <ThemeProvider>
          <Header dict={dict} currentLocale={currentLocale} />
          
          <div className="flex-1 flex flex-col max-w-[1440px] mx-auto w-full">
            <main className="flex-1 p-4 sm:p-6 md:p-8 min-w-0">
              {children}
            </main>
          </div>
          
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

export async function generateStaticParams() {
  return [{ locale: 'ka' }, { locale: 'en' }];
}
