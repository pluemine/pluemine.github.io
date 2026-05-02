import {
  Space_Grotesk,
  Noto_Sans_Thai,
  JetBrains_Mono,
} from "next/font/google";
import { Providers } from "@/components/providers";
import { AppNavbar } from "@/components/layout/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-var",
  display: "swap",
});
const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-thai-var",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
});

export const metadata = {
  title: "Suchut Sapsathien | AI Engineer & Developer",
  description:
    "Portfolio of Suchut Sapsathien (pluemine) - Data Science & AI Engineer",
};

const themeBootstrapScript = `
(() => {
  try {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("theme") || "system";
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const resolvedTheme = savedTheme === "system" ? systemTheme : savedTheme;

    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
    root.setAttribute("data-theme", savedTheme);
    root.style.colorScheme = resolvedTheme;
  } catch (_error) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${notoSansThai.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeBootstrapScript,
          }}
        />
      </head>
      <body className="font-sans antialiased text-ink min-h-screen selection:bg-accent selection:text-accent-fg overflow-x-hidden">
        <Providers>
          <AppNavbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
