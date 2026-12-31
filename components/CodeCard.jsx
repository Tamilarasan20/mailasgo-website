import { Tile } from "@/components/Tiles";

// A piece of code to read, always left to right. It scrolls sideways inside itself on a phone.
export default function CodeCard({ title, children }) {
	return (
		<Tile className="min-w-0 overflow-hidden rounded-3xl">
			<p className="border-b border-border px-5 py-3.5 text-sm font-medium">{title}</p>
			<pre tabIndex={0} className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
				<code>{children}</code>
			</pre>
		</Tile>
	);
}
