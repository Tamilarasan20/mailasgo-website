import { Code, Coins, Users } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import { LinkMore, QuietCards } from "@/components/Feature";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { COMPANY, CONTACT_EMAIL } from "@/lib/legal";
import { getSiteData } from "@/lib/site-data";
import { SOURCE_URL } from "@/lib/urls";

export const metadata = {
	title: { absolute: "About MailAsGo · Who runs it and why it charges per email" },
	description: "Why MailAsGo charges for the emails you send and not for the size of your list, who runs it, and how to reach a person.",
	alternates: { canonical: "/about" },
};

export default async function AboutPage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<section className="wrap pt-12 pb-12 sm:pt-20 sm:pb-16">
				<h1 className="display-1 max-w-4xl text-balance">
					Others bill you for people. <span className="text-muted-foreground">We bill for email.</span>
				</h1>
			</section>

			<section className="wrap grid gap-10 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-16">
				<Sky tone="day" aria-hidden className="grid min-h-80 place-items-center p-10">
					{/* eslint-disable-next-line @next/next/no-img-element -- the static logo */}
					<img src="/logo.png" alt="" width={256} height={256} className="size-36 rounded-[2.25rem] shadow-[var(--tile-shadow)]" />
				</Sky>
				<div className="flex flex-col justify-center gap-5 text-xl leading-relaxed text-pretty">
					<p>Newsletter platforms bill you for the size of your list. Every reader you gain raises your price, even the ones who haven&apos;t opened an email in a year.</p>
					<p>That never made sense to us. What costs money is sending email, so that&apos;s the only thing MailAsGo charges for.</p>
					<p className="text-muted-foreground">TK, founder of MailAsGo</p>
				</div>
			</section>

			<section className="wrap py-16 sm:py-24">
				<h2 className="display-2 mb-10 sm:mb-14">Three ideas</h2>
				<QuietCards
					items={[
						[<Sketch key="a" icon={Coins} />, "Pay as you go", "Buy credits, send, top up. Nothing expires and nothing renews on its own."],
						[<Sketch key="b" icon={Users} kind="list" />, "Every subscriber is free", "Grow as big as you like, and keep the readers who only open now and then."],
						[<Sketch key="c" icon={Code} />, "Built on open source", "MailAsGo runs on the open-source MailCheap project."],
					]}
				/>
				<div className="mt-6">
					<LinkMore href={SOURCE_URL}>See the source code</LinkMore>
				</div>
			</section>

			<section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
				<h2 className="display-2">
					Write to us. <span className="text-muted-foreground">A person answers.</span>
				</h2>
				<dl className="divide-y divide-border border-y border-border text-[17px]">
					{[
						[
							"Email",
							<a key="email" href={`mailto:${CONTACT_EMAIL}`} className="font-medium underline underline-offset-4">
								{CONTACT_EMAIL}
							</a>,
						],
						["Company", COMPANY.name],
						["Address", COMPANY.address],
					].map(([label, value]) => (
						<div key={label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
							<dt className="text-muted-foreground">{label}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
			</section>

			<CallToAction data={data} place="about_end" />
		</main>
	);
}
