import { Syncopate } from 'next/font/google';
import "./globals.css";
import { getProfile } from "@/lib/getData";

// 1. INITIALIZE THE FONT HERE (Just below your imports)
const syncopate = Syncopate({ 
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-syncopate',
});

export async function generateMetadata() {
  const metadataBase = new URL("https://www.madukarichard.me");
  const fallbackDescription = "My personal portfolio";

  try {
    const profile = await getProfile();
    const rawDescription = profile.seoDescription || profile.bio || fallbackDescription;
    const description = rawDescription
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();

    return {
      metadataBase,
      title: profile.seoTitle || `${profile.name} — ${profile.role}`,
      description,
      openGraph: {
        title: profile.seoTitle || profile.name,
        description,
        ...(profile.ogImage ? { images: [profile.ogImage] } : {}),
      },
    };
  } catch {
    return {
      metadataBase,
      title: "Maduka Richard — Portfolio",
      description: fallbackDescription,
    };
  }
}
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={syncopate.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&f[]=clash-display@500,600,700&display=swap"
        />
      </head>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}