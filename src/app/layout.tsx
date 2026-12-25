import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kala Media Creative — Built to Be Seen",
  description:
    "Partner Scale-Up Bisnismu. Bikin bisnismu naik kelas dengan konten kreatif, iklan digital, website, dan identitas brand yang berdampak.",
  icons: {
    icon: "/images/2026_05_cropped-icon-kmc-white.png",
    apple: "/images/2026_05_cropped-icon-kmc-white.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('kmc-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;700&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#03040C] text-white antialiased selection:bg-[#998058]/40 selection:text-white">
        <ScrollProgressBar />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
