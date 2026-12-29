// Structured data for search engines and AI assistants. "<" is escaped so no text can close the script tag.
export default function JsonLd({ data }) {
	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
