import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getFaqSchema } from "@/lib/identity";

// questions: [question, answer]. The same words go to search engines.
export default function Faq({ questions }) {
	return (
		<section id="faq" className="wrap scroll-mt-20 py-16 sm:py-24">
			<JsonLd data={getFaqSchema(questions)} />
			<h2 className="display-2">Common questions</h2>
			<div className="mt-10 divide-y divide-border border-y border-border">
				{questions.map(([question, answer]) => (
					<details key={question} className="group">
						<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
							{question}
							<ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
						</summary>
						<p className="max-w-3xl pb-6 text-[17px] leading-relaxed text-muted-foreground">{answer}</p>
					</details>
				))}
			</div>
			<p className="mt-6 text-[15px] text-muted-foreground">
				Something else?{" "}
				<a href="mailto:hello@mailasgo.com" className="font-medium text-foreground underline underline-offset-4">
					hello@mailasgo.com
				</a>
			</p>
		</section>
	);
}
