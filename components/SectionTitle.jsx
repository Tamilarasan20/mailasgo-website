// A section's headline, centered. `soft` is its second half, in gray.
export default function SectionTitle({ title, soft, children }) {
	return (
		<div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
			<h2 className="display-2 text-balance">
				{title}
				{soft && <span className="text-muted-foreground"> {soft}</span>}
			</h2>
			{children && <p className="mx-auto mt-4 max-w-xl text-lg text-balance text-muted-foreground">{children}</p>}
		</div>
	);
}
