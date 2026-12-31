import { ChevronRight } from "lucide-react";
import Link from "@/components/LinkSite";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";

// Where an API key brings the list over (help/importing-contacts). Loops and Postmark give less than the list with a
// key, so /migrate says what each one brings.
export const PLATFORMS = ["Mailchimp", "Kit", "beehiiv", "MailerLite", "Brevo", "Klaviyo", "Resend", "SendGrid", "Mailgun", "Postmark", "Loops"];

export function PlatformPills() {
	return (
		<ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
			{[...PLATFORMS, "Any CSV"].map((name) => (
				<li key={name} className="pill-soft rounded-full px-4 py-2 text-[15px] font-medium">
					{name}
				</li>
			))}
		</ul>
	);
}

export default function MoveFrom() {
	return (
		<section className="wrap py-16 text-center sm:py-24">
			<SectionTitle title="Already sending elsewhere?" soft="Bring it over.">
				Paste an API key or drop a CSV. You check everything before it goes in.
			</SectionTitle>
			<PlatformPills />
			<Button asChild size="lg" className="mt-10">
				<Link href="/migrate">
					How moving works
					<ChevronRight data-icon="inline-end" />
				</Link>
			</Button>
		</section>
	);
}
