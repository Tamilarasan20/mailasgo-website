import {
	CalendarClock,
	ChartNoAxesColumn,
	CircleCheck,
	Globe,
	History,
	Image as ImageIcon,
	Link2,
	MailCheck,
	MousePointerClick,
	Palette,
	Search,
	SquareSlash,
	Type,
	UserPlus,
	Users,
} from "lucide-react";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { FeatureHero, FeatureRow, QuietCards } from "@/components/Feature";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { Done, Phone, PhoneEmail, Tile } from "@/components/Tiles";
import { getSiteData } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const metadata = {
	title: { absolute: "Newsletters · Write, schedule and send with MailAsGo" },
	description: "Write an issue, preview it on a phone, schedule it in any time zone and see who opened and clicked. Every issue can get its own web page.",
	alternates: { canonical: "/newsletters" },
};

const QUESTIONS = [
	["Can I write before I buy credits?", "Yes. Set up your newsletter, write drafts and preview them first. You need credits when you send."],
	["Can I write in HTML?", "Yes. Add an HTML block anywhere in an issue, next to the normal text and pictures."],
	["Does every issue have to go on my website?", "No. For each issue you choose email, website or both."],
	["Can I send to only some of my readers?", "Yes. Send to a segment, and leave out up to 5 others. You can also show a part of an issue only to some readers."],
	["Can I pause a send?", "Yes. Pause it while it's going out, then go on from where it stopped."],
];

export default async function NewslettersPage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<FeatureHero title="Write it. Send it. See who read it." text="Everything between an idea and your readers' inboxes." place="newsletters_hero" second={["/pricing", "See pricing"]}>
				<Sky tone="day" className="flex h-[29rem] items-end justify-center px-5 sm:h-[32rem]">
					<Phone from="The Growth Letter" className="h-[27rem] overflow-hidden sm:h-[29rem]">
						<PhoneEmail
							image="/landing/issue-list.jpg"
							title="Growing a list without paying for it"
							text="Three things that brought me my first 1,000 readers."
							button="Read online"
						/>
					</Phone>
				</Sky>
			</FeatureHero>

			<FeatureRow
				id="write"
				title="An editor"
				soft="that stays out of the way."
				points={[
					[SquareSlash, "Type / to add anything"],
					[ImageIcon, "Pictures, videos, buttons and HTML"],
					[Users, "Say hello by name"],
				]}
				more={["/help/writing", "Writing in MailAsGo"]}
			>
				<Sky tone="day" className="grid place-items-center px-5 py-14 sm:p-16">
					<Tile className="w-full max-w-md rounded-3xl p-6">
						<p className="text-[13px] text-muted-foreground">Subject</p>
						<p className="mt-1 border-b border-border pb-4 text-lg font-medium">Growing a list for free</p>
						<p className="mt-4 text-[15px]">
							Hi <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5">First name</span>,
						</p>
						<p className="mt-2 text-[15px] text-muted-foreground">Last month this newsletter passed 10,000 readers.</p>
						<p className="mt-3 text-[15px]">/</p>
						<ul className="tile mt-1 w-52 p-1.5 text-sm">
							{[
								[Type, "Heading"],
								[ImageIcon, "Picture"],
								[Link2, "Button"],
							].map(([Icon, label], index) => (
								<li key={label} className={cn("flex items-center gap-2.5 rounded-xl px-2.5 py-2", index === 1 && "bg-foreground/[0.07]")}>
									<Icon className="size-4" /> {label}
								</li>
							))}
						</ul>
					</Tile>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="schedule"
				title="Schedule it"
				soft="and close the laptop."
				points={[
					[CalendarClock, "Now or later, in any time zone"],
					[UserPlus, "Everyone, or one segment"],
					[MailCheck, "Broken links caught before you send"],
				]}
				more={["/help/sending", "How sending works"]}
				flip
			>
				<Sky tone="day" className="grid place-items-center px-5 py-14 sm:p-16">
					<Tile className="w-full max-w-sm rounded-3xl p-6">
						<p className="font-medium">Ready to send</p>
						<dl className="mt-3 divide-y divide-border text-[15px]">
							{[
								["To", "Everyone, 10,482"],
								["Leave out", "New this week"],
								["When", "Tuesday, 8:00"],
								["Where", "Email and website"],
							].map(([label, value]) => (
								<div key={label} className="flex justify-between py-3">
									<dt className="text-muted-foreground">{label}</dt>
									<dd className="font-medium">{value}</dd>
								</div>
							))}
						</dl>
						<div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
							<Done>Links work</Done>
							<Done>Test sent</Done>
						</div>
						<span className="pill-solid mt-5 block rounded-full py-3 text-center text-[15px] font-medium">Schedule</span>
					</Tile>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="themes"
				title="Eight themes."
				soft="Or your own colors."
				points={[
					[Palette, "Light and dark, with 12 fonts"],
					[Globe, "Takes the look from your website"],
					[CircleCheck, "Save an issue as a template"],
				]}
				more={["/help/design", "Changing the design"]}
			>
				<Sky tone="day" className="px-5 py-14 sm:p-14">
					<div className="grid grid-cols-2 gap-3">
						{[
							["Broadsheet", { background: "#f5f0e8", color: "#1a1a1a" }, "#e0533d", "font-serif"],
							["Midnight", { background: "#0b1020", color: "#e8ecf5" }, "#a3e635", "font-sans"],
						].map(([name, colors, accent, font]) => (
							<div key={name} style={colors} className="rounded-3xl p-5 shadow-[var(--tile-shadow)]">
								<p className={cn(font, "text-xl leading-tight sm:text-2xl")}>The Growth Letter</p>
								<span className="mt-4 block h-16 rounded-xl" style={{ background: accent }} />
								<span className="mt-4 block h-1.5 w-full rounded-full bg-current opacity-25" />
								<span className="mt-2 block h-1.5 w-2/3 rounded-full bg-current opacity-25" />
								<p className="mt-5 text-[13px]">{name}</p>
							</div>
						))}
					</div>
					<div className="mt-4 flex flex-wrap gap-2">
						{["Garden", "Poster", "Swiss", "Typewriter", "Sunset", "MailAsGo"].map((name) => (
							<span key={name} className="tile rounded-full px-3.5 py-1.5 text-[13px]">
								{name}
							</span>
						))}
					</div>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="report"
				title="Know what worked."
				soft="Do more of it."
				points={[
					[ChartNoAxesColumn, "Opens and clicks, next to past issues"],
					[MousePointerClick, "A map of every click"],
					[Users, "Who opened, and who clicked"],
				]}
				more={["/help/sending", "Reading a report"]}
				flip
			>
				<Sky tone="day" className="grid place-items-center px-5 py-14 sm:p-16">
					<Tile className="w-full max-w-md rounded-3xl p-6">
						<p className="font-medium">Most clicked links</p>
						<ul className="mt-5 flex flex-col gap-4 text-[15px]">
							{[
								["The welcome email I use", "312", "100%"],
								["My list, month by month", "204", "65%"],
								["Reply and tell me", "141", "45%"],
								["Last week's issue", "66", "21%"],
							].map(([label, clicks, width]) => (
								<li key={label}>
									<span className="flex justify-between gap-4">
										{label} <span className="text-muted-foreground tabular-nums">{clicks}</span>
									</span>
									<span className="mt-2 block h-2 rounded-full bg-foreground/10">
										<span className="block h-full rounded-full bg-blue-500" style={{ width }} />
									</span>
								</li>
							))}
						</ul>
					</Tile>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="website"
				title="A website"
				soft="that fills itself in."
				points={[
					[Globe, "A page for every issue you publish"],
					[Search, "Ready for Google"],
					[UserPlus, "Readers sign up right there"],
				]}
				more={["/help/website", "Your newsletter website"]}
			>
				<Sky tone="day" className="px-5 pt-14 sm:px-12 sm:pt-16">
					<div className="tile rounded-b-none">
						<p className="border-b border-border px-5 py-3 text-center font-mono text-xs text-muted-foreground">news.yourdomain.com</p>
						<div className="p-6 text-center">
							<p className="font-display text-2xl font-[450] tracking-[-0.02em]">The Growth Letter</p>
							<div className="mx-auto mt-4 flex max-w-72 items-center rounded-full bg-foreground/[0.06] p-1 pl-4 text-left text-[13px] text-muted-foreground">
								<span className="flex-1">you@example.com</span>
								<span className="pill-solid rounded-full px-4 py-2 font-medium">Subscribe</span>
							</div>
							<div className="mt-6 grid grid-cols-2 gap-3 text-left text-[13px]">
								{[
									["/landing/issue-list.jpg", "Growing a list for free"],
									["/landing/issue-writing.jpg", "Write every morning"],
								].map(([src, title]) => (
									<span key={title}>
										{/* eslint-disable-next-line @next/next/no-img-element -- a small static picture inside a drawing */}
										<img src={src} alt="" width={960} height={600} loading="lazy" className="aspect-[16/10] w-full rounded-xl object-cover" />
										<span className="mt-2 block font-medium">{title}</span>
									</span>
								))}
							</div>
						</div>
					</div>
				</Sky>
			</FeatureRow>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="And the small things." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={Users} kind="list" />, "Parts for some readers", "Show a section only to one tag or segment."],
						[<Sketch key="b" icon={MailCheck} kind="steps" />, "Test emails", "See it in your own inbox first."],
						[<Sketch key="c" icon={History} />, "Earlier versions", "Go back to yesterday's draft."],
						[<Sketch key="d" icon={Link2} kind="list" />, "UTM tags", "Added to your links for you."],
					]}
				/>
			</section>

			<Faq questions={QUESTIONS} />
			<CallToAction data={data} place="newsletters_end" title="Your next issue is waiting." />
		</main>
	);
}
