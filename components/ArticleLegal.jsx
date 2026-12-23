import { formatDate } from "@/lib/format";
import { UPDATED_AT } from "@/lib/legal";

const textClass =
	"text-[17px] leading-relaxed text-pretty text-foreground/85 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6";

// Privacy and Terms. sections: [id, title, content].
export default function ArticleLegal({ title, intro, sections }) {
	return (
		<main className="px-4 pt-16 pb-28 sm:px-6 sm:pt-24 lg:px-8">
			<article className={`mx-auto max-w-2xl ${textClass}`}>
				<h1 className="font-display text-5xl leading-[1.02] font-[500] tracking-[-0.035em] text-foreground sm:text-6xl">{title}</h1>
				<p className="mt-4 text-sm text-muted-foreground">Last updated {formatDate(UPDATED_AT)}</p>
				<div className="mt-8 flex flex-col gap-4">{intro}</div>
				{sections.map(([id, heading, content]) => (
					<section key={id} id={id} className="scroll-mt-20 pt-12">
						<h2 className="font-display text-3xl leading-tight font-[480] tracking-[-0.025em] text-foreground">{heading}</h2>
						<div className="mt-4 flex flex-col gap-4">{content}</div>
					</section>
				))}
			</article>
		</main>
	);
}
