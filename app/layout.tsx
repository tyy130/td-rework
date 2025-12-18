import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Figure AI - Building the Future of Robotics",
  description: "Figure AI is developing general purpose humanoid robots to transform the workforce and address labor shortages.",
  keywords: ["robotics", "AI", "humanoid robots", "automation", "future of work"],
  openGraph: {
    title: "Figure AI - Building the Future of Robotics",
    description: "Figure AI is developing general purpose humanoid robots to transform the workforce and address labor shortages.",
    url: "https://figure.ai",
    siteName: "Figure AI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Figure AI - Building the Future of Robotics",
    description: "Figure AI is developing general purpose humanoid robots to transform the workforce and address labor shortages.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
