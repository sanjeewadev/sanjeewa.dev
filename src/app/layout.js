import "./globals.css";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL("https://sanjeewa.dev"),
  title: "Sanjeewa.dev",
  description: "Personal website of Sanjeewa Vipula Kumara — experiences, ideas and selected work.",
  robots: { index: true, follow: true },
  authors: [{ name: "Sanjeewa Vipula Kumara" }],
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml", sizes: "any" }],
    shortcut: "/favicon.svg?v=2",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body id="page-beginning">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Nav />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
