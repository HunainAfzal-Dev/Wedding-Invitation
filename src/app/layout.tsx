import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "عاریش خان & زویا محمود (ن & ع) — شادی کا دعوت نامہ",
  description:
    "عاریش خان اور زویا محمود کی شادی کا دعوت نامہ • 5 – 7 October 2027 • مہر محمد بوٹا، ڈگری • آرائیں خاندان کی جانب سے پُرخلوص دعوت",
  openGraph: {
    title: "عاریش خان & زویا محمود (ن & ع) — شادی کا دعوت نامہ",
    description:
      "آرائیں خاندان کی جانب سے پُرخلوص دعوت • 5 – 7 October 2027 • ڈگری",
    type: "website",
    locale: "ur_PK",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0B0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#0D0B0A] text-[#F5EFE6] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
