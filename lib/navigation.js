import {
	Bell,
	BellRing,
	Blocks,
	Bot,
	Braces,
	CalendarClock,
	ChartNoAxesColumn,
	ChevronsLeftRight,
	FileUp,
	Filter,
	Flag,
	Globe,
	Info,
	LayoutTemplate,
	LifeBuoy,
	Mail,
	MessageCircle,
	Palette,
	PenLine,
	Plug,
	Scale,
	ShieldCheck,
	TextCursorInput,
	Users,
	Webhook,
	Workflow,
	Zap,
} from "lucide-react";
import { Discord, Slack, WhatsApp } from "./brand-icons.js";

// The Products menu. A product with groups shows them beside it in the header, and under it in the phone's menu. One without
// an href isn't ready, and shows as Soon. Every part is a section or page that exists (tests/navigation.test.mjs).
const CHANNELS = [
	{
		href: "/newsletters",
		label: "Email",
		icon: Mail,
		color: "text-blue-600 dark:text-blue-400",
		groups: [
			{
				title: "Create",
				links: [
					{ href: "/newsletters#write", label: "Editor", icon: PenLine },
					{ href: "/newsletters#themes", label: "Themes", icon: Palette },
					{ href: "/newsletters#website", label: "Website", icon: Globe },
				],
			},
			{
				title: "Send",
				links: [
					{ href: "/newsletters#schedule", label: "Scheduling", icon: CalendarClock },
					{ href: "/newsletters#report", label: "Reports", icon: ChartNoAxesColumn },
				],
			},
			{ title: "Deliver", links: [{ href: "/open", label: "Deliverability", icon: ShieldCheck }] },
		],
	},
	{ href: "/integrations#slack", label: "Slack", icon: Slack },
	{ href: "/integrations#discord", label: "Discord", icon: Discord },
	{ label: "WhatsApp", icon: WhatsApp },
	{ label: "Push", icon: BellRing, color: "text-pink-600 dark:text-pink-400" },
	{ label: "Live chat", icon: MessageCircle, color: "text-violet-600 dark:text-violet-400" },
];

const TOOLS = [
	{
		href: "/automations",
		label: "Automations",
		icon: Workflow,
		groups: [
			{
				title: "Build",
				links: [
					{ href: "/automations#templates", label: "Templates", icon: LayoutTemplate },
					{ href: "/automations#canvas", label: "Canvas", icon: Workflow },
				],
			},
			{
				title: "Run",
				links: [
					{ href: "/automations#events", label: "App events", icon: Zap },
					{ href: "/automations#goals", label: "Goals", icon: Flag },
				],
			},
		],
	},
	{
		href: "/contacts",
		label: "Contacts",
		icon: Users,
		groups: [
			{
				title: "Grow",
				links: [
					{ href: "/contacts#signups", label: "Signup forms", icon: TextCursorInput },
					{ href: "/migrate", label: "Move your list", icon: FileUp },
				],
			},
			{
				title: "Organize",
				links: [
					{ href: "/contacts#segments", label: "Segments", icon: Filter },
					{ href: "/contacts#topics", label: "Topics", icon: Bell },
				],
			},
		],
	},
	{
		href: "/integrations",
		label: "Integrations",
		icon: Blocks,
		groups: [
			{
				title: "Connect",
				links: [
					{ href: "/integrations#connect", label: "Zapier, Make and n8n", icon: Plug },
					{ href: "/ai", label: "AI agents", icon: Bot },
				],
			},
			{
				title: "Build",
				links: [
					{ href: "/docs/api", label: "API reference", icon: Braces },
					{ href: "/docs/mcp", label: "MCP server", icon: ChevronsLeftRight },
				],
			},
		],
	},
	{ href: "/docs/webhooks", label: "Webhooks", icon: Webhook },
];

// The two parts of the menu, with a line between them.
export const PRODUCTS = [CHANNELS, TOOLS];

export const PRODUCT_LINKS = PRODUCTS.flat()
	.flatMap((product) => [product, ...(product.groups ?? []).flatMap(({ links }) => links)])
	.filter(({ href }) => href);

// The products with a page of their own on this site, for the footer.
export const PRODUCT_PAGES = PRODUCT_LINKS.filter(({ href }) => !href.includes("#") && !href.startsWith("/docs"));

export const RESOURCES = [
	{ href: "/help", label: "Help", text: "Guides for every page", icon: LifeBuoy },
	{ href: "/docs", label: "API docs", text: "Every endpoint, with examples", icon: ChevronsLeftRight },
	{ href: "/docs/mcp", label: "MCP server", text: "Connect your AI app", icon: Plug },
	{ href: "/compare", label: "Compare", text: "Next to three other tools", icon: Scale },
	{ href: "/about", label: "About", text: "Who we are, and how to reach us", icon: Info },
];

export const LINKS = [
	{ href: "/ai", label: "AI agents" },
	{ href: "/pricing", label: "Pricing" },
];
