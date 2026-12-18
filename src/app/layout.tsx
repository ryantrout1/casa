import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ClosureBanner from "@/components/ClosureBanner";
import { bannerLines, noticeFor } from "@/lib/closures";
import { phoenixToday } from "@/lib/websiteNow";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casa de Leyva — Mexican Restaurant & Cantina | Buckeye, AZ",
  description:
    "Family-run Mexican restaurant in downtown Buckeye, AZ. Molcajete, birria tacos, chilaquiles, margaritas and weekend brunch at Casa de Leyva.",
  verification: {
    google: "yDIXr2ZTkwu7nfCq2Mv-NGbnavRyh0zMvkHzF06GpmQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const today = phoenixToday(Date.now());
  const notice = noticeFor(today);
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Mulish:wght@300;400;500;600;700;800&family=Bangers&family=Pacifico&family=Fredoka:wght@400;500;600;700&family=Kaushan+Script&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClosureBanner initial={notice ? bannerLines(notice, today) : null} />
        {children}
        <Analytics />
        <GoogleAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
