import Link from "next/link";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";

export default function LogoWordmark({ href, className, children }) {
	const Wordmark = href ? Link : "span";

	return (
		<Wordmark href={href} className={cn("flex items-center gap-2", className)}>
			<Logo />
			<span className="text-[17px] font-semibold tracking-tight">MailAsGo</span>
			{children}
		</Wordmark>
	);
}
