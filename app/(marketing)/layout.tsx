import { JetBrains_Mono, Work_Sans } from "next/font/google";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`surface-marketing min-h-screen bg-mkt-bg text-mkt-fg ${workSans.variable} ${jetbrainsMono.variable}`}>
      {children}
    </div>
  );
}
