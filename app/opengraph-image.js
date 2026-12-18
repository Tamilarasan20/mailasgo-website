import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "MailAsGo, pay-as-you-go newsletters";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
	const [regular, semiBold, logo] = await Promise.all([
		readFile(join(process.cwd(), "assets/fonts/Geist-Regular.ttf")),
		readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf")),
		readFile(join(process.cwd(), "public/logo.png")),
	]);

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				width: "100%",
				height: "100%",
				padding: 72,
				backgroundColor: "#0d0d0d",
				backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1.5px, transparent 0)",
				backgroundSize: "28px 28px",
				fontFamily: "Geist",
				color: "#fafafa",
			}}
		>
			<div style={{ display: "flex", alignItems: "center", gap: 18 }}>
				<img src={`data:image/png;base64,${logo.toString("base64")}`} width={56} height={56} alt="" />
				<span style={{ fontSize: 36, fontWeight: 600, letterSpacing: -1 }}>MailAsGo</span>
			</div>
			<div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
				<span style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3.4 }}>Pay-as-you-go newsletters</span>
				<span style={{ fontSize: 34, color: "#a3a3a3" }}>No subscription. Credits never expire. Unlimited subscribers.</span>
			</div>
		</div>,
		{
			...size,
			fonts: [
				{ name: "Geist", data: regular, weight: 400, style: "normal" },
				{ name: "Geist", data: semiBold, weight: 600, style: "normal" },
			],
		}
	);
}
