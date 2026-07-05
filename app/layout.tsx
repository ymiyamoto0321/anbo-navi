import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: "安貿ナビ e-learning",
  description: "CISTEC安全保障貿易 資格試験対策オンライン講座（貿易ナビ／安貿ナビ）",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <StoreProvider>
          <DemoBanner />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
