import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import CookieChoice from "@/components/CookieChoice";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { newsreader } from "@/lib/fonts";
import { SITE_URL } from "@/lib/urls";
import { cn } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Pages leave openGraph to this one: a page's openGraph would replace it, share image included. Social cards take the
// page's title and description, and "./" resolves to each page's own address.
export const metadata = {
	metadataBase: new URL(SITE_URL),
	title: { default: "MailAsGo", template: "%s · MailAsGo" },
	openGraph: { type: "website", siteName: "MailAsGo", locale: "en_US", url: "./" },
	twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" suppressHydrationWarning className={cn(geistSans.variable, geistMono.variable, newsreader.variable)}>
			<body className="bg-site text-foreground">
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					<TooltipProvider delayDuration={200}>
						<div className="flex min-h-dvh flex-col [--site-width:72rem]">
							<Header />
							<div className="flex-1">{children}</div>
							<Footer />
						</div>
					</TooltipProvider>
				</ThemeProvider>
				<CookieChoice />
			</body>
		</html>
	);
}
