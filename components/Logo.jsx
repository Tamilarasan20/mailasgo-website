import Image from "next/image";
import { cn } from "@/lib/utils";

// MailAsGo's tile (public/logo.png), the same in light and dark themes.
const LOGO_SRC = "/logo.png";

export default function Logo({ className }) {
	return <Image src={LOGO_SRC} alt="" aria-hidden="true" width={256} height={256} className={cn("size-6 shrink-0", className)} />;
}
