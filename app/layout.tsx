import type { Metadata } from 'next';
import { Inter, Cinzel, Noto_Serif_TC } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const cinzel = Cinzel({
  variable: '--font-serif',
  subsets: ['latin'],
});

const notoSerifTC = Noto_Serif_TC({
  variable: '--font-serif-tc',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Arcana Mirror | 塔羅鏡域 — AI 塔羅與自我探索鏡像',
  description: '抽一張牌，不是為了被命運決定，而是為了更清楚地看見自己。Arcana Mirror 結合西洋偉特塔羅與 AI 深度反思模型，提供結構化、溫和、行動導向的解牌日誌。',
  keywords: '塔羅牌, 占卜, AI 解牌, 塔羅鏡域, 每日一抽, 三張牌, 凱爾特十字, 自我反思, 心靈探索',
  openGraph: {
    title: 'Arcana Mirror | 塔羅鏡域',
    description: '抽一張牌，不是為了被命運決定，而是為了更清楚地看見自己。',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${inter.variable} ${cinzel.variable} ${notoSerifTC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />

        <main className="flex-grow flex flex-col">{children}</main>

        <footer className="bg-black/40 border-t border-white/5 py-8 text-center text-xs text-moon-ivory/50">
          <div className="max-w-4xl mx-auto px-4 space-y-4">
            <p className="font-serif text-mystic-gold text-sm tracking-wide">
              ARCANA MIRROR ｜ 讓牌面成為你思緒的鏡子
            </p>
            <p className="max-w-2xl mx-auto leading-relaxed">
              免責聲明：本網站所提供之塔羅占卜與 AI 解讀內容，適合作為自我探索、反思與心靈啟發之輔助工具，不應替代醫療、心理諮商、法律、財務等任何學術或行業專家之專業意見。若您正處於現實危機或身心困頓中，請務必尋求專業機構的現實協助。
            </p>
            <p>
              &copy; {new Date().getFullYear()} Arcana Mirror. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
