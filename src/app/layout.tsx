import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "鶴巻 敬大 | AI Researcher / Software Engineer",
  description: "鶴巻敬大の個人サイト。MLLMを用いた製品画像の異常検知の研究と、AIを活用したWebアプリケーション開発を紹介します。",
  authors: [{ name: "鶴巻 敬大", url: "https://github.com/takah1r0jp" }],
  openGraph: { title: "鶴巻 敬大 | AI Researcher / Software Engineer", description: "研究から、使える AI プロダクトへ。", siteName: "Takahiro Tsurumaki", locale: "ja_JP", type: "website" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja" suppressHydrationWarning><body>{children}</body></html>
}
