export default function SectionTitle({ title, children }) {
	return (
		<div className="mx-auto mb-12 max-w-2xl text-center">
			<h2 className="font-display text-4xl leading-[1.08] font-[480] tracking-[-0.03em] text-balance sm:text-5xl">{title}</h2>
			{children && <p className="mt-4 text-lg text-pretty text-muted-foreground">{children}</p>}
		</div>
	);
}
