import type { Metadata } from "next";
import { Anton, Inter, Noto_Sans_JP } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "./components/shared/SiteHeader";
import { SiteFooter } from "./components/shared/SiteFooter";
import { SiteMotion } from "./components/animation/SiteMotion";
// Display sans for huge English headlines (NHA-style condensed grotesque)
const anton = Anton({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
  display: "swap",
});

// Body sans for English UI / labels
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Modern Japanese gothic, even-stroke
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-jp",
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

const siteTitle =
  "Walk-in tattoo in Japan today | Osaka, Kyoto, Shibuya, Shinjuku";
const siteDescription =
  "No appointment needed. Get tattooed in Japan today at walk-in studios in Osaka, Kyoto, Shibuya and Shinjuku. Japanese souvenir tattoos. Open 11:00–21:00.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kyoto-walkin-tattoo-studio.com"),
  title: {
    default: siteTitle,
    template: "%s | WALK-IN TATTOO STUDIO JAPAN",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-auto md:scroll-smooth ${anton.variable} ${inter.variable} ${notoSansJP.variable}`}
    >
      <body className="font-sans antialiased min-h-screen bg-[#0a0a0a] text-white selection:bg-[#c8102e] selection:text-white">
        <SiteMotion>
          <SiteHeader />
          <main
            id="main-content"
            className="bg-[#0a0a0a] text-white"
            tabIndex={-1}
          >
            {children}
          </main>
          <SiteFooter />
        </SiteMotion>
        <Script
          src="https://site-annotator.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        {/* Google Tag Manager */}
        <Script
          id="pulse-gtm-w98rvbkz"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W98RVBKZ');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Microsoft Clarity (PULSE auto-install) */}
        <Script
          type="text/javascript"
          id="pulse-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "x568kmlrgp");
`,
          }}
        />
        {/* End Microsoft Clarity */}
      </body>
    </html>
  );
}
