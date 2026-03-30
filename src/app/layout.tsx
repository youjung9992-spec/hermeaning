import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { QueryProvider } from '@/components/layout/QueryProvider';

export const metadata: Metadata = {
  title: {
    default: '허미닝 | 탈임상 간호사를 위한 커리어 전환 강의',
    template: '%s | 허미닝',
  },
  description:
    '임상을 떠나고 싶은 간호사를 위한 커리어 전환 강의 플랫폼. 의료기기, 보험심사, 임상연구 등 다양한 분야의 전문 강의를 만나보세요.',
  keywords: ['탈임상', '간호사 취업', '커리어 전환', '의료기기 영업', '보험심사'],
  openGraph: {
    locale: 'ko_KR',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <QueryProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
