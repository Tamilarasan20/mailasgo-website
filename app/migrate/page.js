import { Check, FileCheck, KeyRound, ListChecks, Minus, Send, ShieldCheck, UserX } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { FeatureHero, QuietCards } from "@/components/Feature";
import { PlatformPills } from "@/components/MoveFrom";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { Done, Tile } from "@/components/Tiles";
import { formatNumber, formatPercent } from "@/lib/format";
import { getQuestions } from "@/lib/questions";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "Move your newsletter to MailAsGo from Mailchimp or Kit" },
	description: "Bring your subscribers over with an API key or a CSV. People who unsubscribed stay unsubscribed, and you check everything before it goes in.",
	alternates: { canonical: "/migrate" },
};

// [what, does it come over]
const MOVES = [
	["Contacts and their names", true],
	["Who unsubscribed or bounced, kept that way", true],
	["Templates from SendGrid, Mailgun, Postmark and Loops", true],
	["Topics from SendGrid and Loops", true],
	["Past opens and clicks", false],
	["Your sending domain: you add it again here", false],
];

export default async function MigratePage() {
	const data = await getSiteData();
	const { bringList, domain } = getQuestions(data);
	const { firstSend } = data;
	return (
		<main className="overflow-x-clip">
			<FeatureHero
				title="Bring your list with you"
				text="Paste an API key or drop a CSV. You check it before it goes in."
				place="migrate_hero"
				second={["/help/importing-contacts", "Read the guide"]}
			>
				<Sky tone="dawn" className="grid h-[30rem] place-items-center px-5 sm:h-[32rem]">
					<Tile className="w-full max-w-sm rounded-3xl p-6">
						<p className="flex items-center justify-between font-medium">
							Mailchimp <Done>Read</Done>
						</p>
						<p className="mt-5 font-display text-5xl font-[450] tracking-[-0.04em] tabular-nums">12,906</p>
						<p className="text-sm text-muted-foreground">contacts found</p>
						<dl className="mt-5 divide-y divide-border border-t border-border text-[15px]">
							{[
								["Ready to add", "12,480"],
								["Unsubscribed, stay out", "391"],
								["Can't get email", "35"],
							].map(([label, value]) => (
								<div key={label} className="flex justify-between py-3">
									<dt className="text-muted-foreground">{label}</dt>
									<dd className="font-medium tabular-nums">{value}</dd>
								</div>
							))}
						</dl>
						<span className="pill-solid mt-3 block rounded-full py-3 text-center text-[15px] font-medium">Import</span>
					</Tile>
				</Sky>
			</FeatureHero>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Where are you now?" />
				<PlatformPills />
				<p className="mx-auto mt-6 max-w-xl text-center text-[15px] text-balance text-muted-foreground">
					Postmark&apos;s key only gives us blocked people, and Loops contacts come over by CSV. Substack, Buttondown and the rest: export a CSV.
				</p>
			</section>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Three steps." soft="Then write." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={KeyRound} />, "Connect or upload", "An API key, or a CSV of up to 250,000 rows."],
						[<Sketch key="b" icon={ListChecks} kind="list" />, "Check", "See who comes in and who stays out."],
						[<Sketch key="c" icon={Send} kind="steps" />, "Send", `${formatNumber(firstSend.emails)} first, then ${formatPercent(firstSend.nextShare)} more, then the rest.`],
					]}
				/>
			</section>

			<section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
				<h2 className="display-2">
					What comes over, <span className="text-muted-foreground">and what doesn&apos;t.</span>
				</h2>
				<ul className="divide-y divide-border border-y border-border">
					{MOVES.map(([label, comes]) => (
						<li key={label} className="flex items-center justify-between gap-4 py-4 text-[17px]">
							<span className={comes ? "font-medium" : "text-muted-foreground"}>{label}</span>
							{comes ? (
								<Check role="img" aria-label="Comes over" className="size-5 shrink-0 text-emerald-500" />
							) : (
								<Minus role="img" aria-label="Doesn't come over" className="size-5 shrink-0 text-muted-foreground" />
							)}
						</li>
					))}
				</ul>
			</section>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Your readers are safe." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={KeyRound} />, "Used once", "We never save the API key you paste."],
						[<Sketch key="b" icon={ShieldCheck} kind="steps" />, "Read only", "Nothing changes on the platform you leave."],
						[<Sketch key="c" icon={UserX} kind="list" />, "No means no", "Unsubscribed people stay unsubscribed."],
						[<Sketch key="d" icon={FileCheck} />, "Only with consent", "You confirm how people signed up."],
					]}
				/>
			</section>

			<Faq
				questions={[
					bringList,
					["Why does my first send go out in steps?", "Mailbox providers don't know your new setup yet. A small first step shows them your readers want your email, and it stops on its own if bounces climb."],
					domain,
				]}
			/>
			<CallToAction data={data} place="migrate_end" title="Bring everyone over. Contacts are free." />
		</main>
	);
}
