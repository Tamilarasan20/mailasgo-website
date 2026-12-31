"use client";

import { useId, useState } from "react";
import { Check, CreditCard, Globe, KeyRound, Mail, Users, UsersRound, Workflow } from "lucide-react";
import { KINDS, Switch } from "@/components/SliderCredits";
import { Button } from "@/components/ui/button";
import { LIMIT_GROUPS, getFacts, getFreePlan, getTier } from "@/lib/limits";
import { splitOffers } from "@/lib/offers";
import { cn } from "@/lib/utils";

const ICONS = { contacts: Users, newsletters: Mail, automations: Workflow, team: UsersRound, domain: Globe, api: KeyRound };

// What every pack and paid plan includes, in six facts under the price box, and what the Free plan has.
export function PlanFacts({ plans }) {
	const free = getFreePlan(plans);
	return (
		<section aria-labelledby="included" className="mt-4 rounded-[1.75rem] bg-panel p-6 sm:p-9">
			<h2 id="included" className="text-sm font-medium">
				With every pack and paid plan
			</h2>
			<ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
				{getFacts(plans).map(({ icon, text }) => {
					const Icon = ICONS[icon];
					return (
						<li key={text} className="flex items-center gap-3">
							<Icon aria-hidden className="size-4.5 shrink-0 text-muted-foreground" />
							{text}
						</li>
					);
				})}
			</ul>
			{free && (
				<p className="mt-6 border-t border-border pt-5 text-[15px] text-pretty text-muted-foreground">
					<span className="font-medium text-foreground">Start free:</span> {free.emails} emails a month, up to {free.emailsPerDay} a day. {free.contacts} contacts,{" "}
					{free.domains} domains, {free.people}.
				</p>
			)}
		</section>
	);
}

// Every price and every limit in one table. Wide screens show each size in its own column; smaller ones show one size at a
// time, picked above the table. What's the same for all of them is one cell across. plans: the app's limits by plan. The buy links aren't <Link>s: a
// prefetch would start a checkout.
export default function ComparePlans({ packs, plans }) {
	const id = useId();
	const { monthly, once, monthlyLeads } = splitOffers(packs);
	const [kind, setKind] = useState(monthlyLeads ? "monthly" : "once");
	const [picked, setPicked] = useState(0);
	const isMonthly = kind === "monthly";
	const offers = isMonthly ? monthly : once;
	const offer = offers[picked];
	const tiers = offers.map((item) => getTier(plans, item));
	const isSameForAll = tiers.every((tier) => tier === tiers[0]);
	const hidden = (index) => index !== picked && "max-lg:hidden";
	const pickKind = (next) => {
		setKind(next);
		setPicked(0);
	};

	const priceRows = [
		[isMonthly ? "Emails a month" : "Emails", (item) => item.emails],
		["Per 1,000 emails", (item) => getPerThousand(item)],
	];
	const planRows = isMonthly
		? [
				["Unused emails", "Reset each month"],
				["Need more?", "Add credits any time"],
				["Cancel any time", true],
			]
		: [
				["Unused emails", "Never expire"],
				["Renews", "Never, you pay once"],
			];

	return (
		<section id="compare" className="wrap py-16 sm:py-24">
			<header className="text-center">
				<h2 className="display-2">Compare plans</h2>
				<p className="mt-4 text-lg text-muted-foreground">Same features on all of them. {isSameForAll ? "Only the emails change." : "Bigger plans have higher limits."}</p>
				{monthly.length > 0 && once.length > 0 && (
					<div className="mt-8">
						<Switch name={`${id}-kind`} legend="Prices to compare" options={KINDS} value={kind} onChange={pickKind} />
					</div>
				)}
			</header>

			<div className="mt-10 lg:hidden">
				<fieldset className="flex rounded-xl bg-muted/70 p-1">
					<legend className="sr-only">Emails</legend>
					{offers.map((item, index) => (
						<label
							key={item.key}
							className="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-medium text-muted-foreground transition-colors select-none has-checked:bg-background has-checked:text-foreground has-checked:shadow-border has-focus-visible:ring-3 has-focus-visible:ring-ring/50 dark:has-checked:bg-muted"
						>
							<input type="radio" name={`${id}-size`} checked={index === picked} onChange={() => setPicked(index)} className="sr-only" />
							{item.emailsShort}
						</label>
					))}
				</fieldset>
				<div className="flex items-center justify-between py-5">
					<Price offer={offer} className="text-3xl" />
					<BuyLink offer={offer} />
				</div>
			</div>

			<table className="w-full text-left text-[15px] tabular-nums lg:mt-12 lg:table-fixed">
				<caption className="sr-only">{isMonthly ? "Monthly plans" : "Credits, paid once"}</caption>
				<thead className="max-lg:sr-only">
					<tr>
						<td className="lg:w-52" />
						{offers.map((item, index) => (
							<th key={item.key} scope="col" className={cn("px-2 pb-6 text-center font-normal", hidden(index))}>
								<span className="block text-sm text-muted-foreground">{item.emailsShort}</span>
								<Price offer={item} className="mt-1 mb-4 justify-center text-2xl" />
								<span className="max-lg:hidden">
									<BuyLink offer={item} />
								</span>
							</th>
						))}
					</tr>
				</thead>
				<Group title={isMonthly ? "Plan" : "Credits"} icon={CreditCard} columns={offers.length}>
					{priceRows.map(([name, read]) => (
						<Row key={name} name={name}>
							{offers.map((item, index) => (
								<td key={item.key} className={cn("py-3.5 text-right lg:px-2 lg:text-center", hidden(index))}>
									{read(item)}
								</td>
							))}
						</Row>
					))}
					<SharedRows rows={planRows} columns={offers.length} />
				</Group>
				{LIMIT_GROUPS.map(({ title, icon, rows }) => (
					<Group key={title} title={title} icon={ICONS[icon]} columns={offers.length}>
						{rows.map(([name, value]) => {
							const values = typeof value === "function" ? tiers.map(value) : [value];
							if (values.every((item) => item === values[0])) return <SharedRows key={name} rows={[[name, values[0]]]} columns={offers.length} />;
							return (
								<Row key={name} name={name}>
									{values.map((item, index) => (
										<td key={offers[index].key} className={cn("py-3.5 text-right lg:px-2 lg:text-center", hidden(index))}>
											{item}
										</td>
									))}
								</Row>
							);
						})}
					</Group>
				))}
			</table>
		</section>
	);
}

function Group({ title, icon: Icon, columns, children }) {
	return (
		<tbody>
			<tr>
				<th scope="rowgroup" colSpan={columns + 1} className="pt-10 pb-3 text-lg font-medium">
					<span className="flex items-center gap-2.5">
						<Icon aria-hidden className="size-4.5 text-muted-foreground" />
						{title}
					</span>
				</th>
			</tr>
			{children}
		</tbody>
	);
}

function Row({ name, children }) {
	return (
		<tr className="border-t border-border">
			<th scope="row" className="py-3.5 pr-4 font-normal text-muted-foreground">
				{name}
			</th>
			{children}
		</tr>
	);
}

function SharedRows({ rows, columns }) {
	return rows.map(([name, value]) => (
		<Row key={name} name={name}>
			<td colSpan={columns} className="py-3.5 text-right lg:text-center">
				{value === true ? (
					<>
						<Check aria-hidden className="ml-auto size-4.5 lg:mx-auto" />
						<span className="sr-only">Included</span>
					</>
				) : (
					value
				)}
			</td>
		</Row>
	));
}

function Price({ offer, className }) {
	return (
		<span className={cn("flex items-baseline gap-1 font-display font-[450] tabular-nums", className)}>
			{offer.price}
			{offer.monthly && <span className="font-sans text-sm font-normal text-muted-foreground">/mo</span>}
		</span>
	);
}

function BuyLink({ offer }) {
	return (
		<Button asChild size="sm" variant="outline">
			<a
				href={offer.href}
				rel="nofollow"
				aria-label={`Choose ${offer.emails} emails for ${offer.price}${offer.monthly ? " a month" : ""}`}
				data-ml-goal="pricing_cta"
				data-ml-goal-plan={offer.key}
			>
				Choose
			</a>
		</Button>
	);
}

const getPerThousand = (offer) => (offer.periods?.month ?? offer).perThousand;
