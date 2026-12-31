import {
	Bell,
	Bot,
	ChartNoAxesColumn,
	ChevronsLeftRight,
	FileUp,
	Filter,
	Globe,
	Info,
	LayoutTemplate,
	LifeBuoy,
	Mail,
	Palette,
	Plug,
	Scale,
	ShieldCheck,
	TextCursorInput,
	Users,
	Workflow,
	Zap,
} from "lucide-react";

// The header's two menus, the phone's menu and the footer all read these. Each: address, name, one short line, icon.
// Products are grouped by the job they do, in the order someone starting out needs them.
export const PRODUCT_GROUPS = [
	{
		title: "Create",
		links: [
			{ href: "/newsletters", label: "Newsletters", text: "Write, schedule, send", icon: Mail },
			{ href: "/newsletters#themes", label: "Themes", text: "Eight, or your colors", icon: Palette },
			{ href: "/newsletters#website", label: "Website", text: "A page for every issue", icon: Globe },
		],
	},
	{
		title: "Grow your list",
		links: [
			{ href: "/contacts", label: "Contacts", text: "Unlimited and free", icon: Users },
			{ href: "/contacts#signups", label: "Signup forms", text: "For your own site", icon: TextCursorInput },
			{ href: "/migrate", label: "Move your list", text: "API key or CSV", icon: FileUp },
		],
	},
	{
		title: "Automate",
		links: [
			{ href: "/automations", label: "Automations", text: "Send by themselves", icon: Workflow },
			{ href: "/automations#templates", label: "Templates", text: "25 to start from", icon: LayoutTemplate },
			{ href: "/automations#events", label: "App events", text: "Start from your app", icon: Zap },
			{ href: "/ai", label: "AI agents", text: "ChatGPT and Claude", icon: Bot },
		],
	},
	{
		title: "Reach people",
		links: [
			{ href: "/contacts#segments", label: "Segments", text: "The right readers", icon: Filter },
			{ href: "/contacts#topics", label: "Topics", text: "Readers pick theirs", icon: Bell },
			{ href: "/newsletters#report", label: "Reports", text: "Opens and clicks", icon: ChartNoAxesColumn },
			{ href: "/open", label: "Deliverability", text: "Stay out of spam", icon: ShieldCheck },
		],
	},
];

// The products with a page of their own, for the footer.
export const PRODUCT_PAGES = PRODUCT_GROUPS.flatMap(({ links }) => links).filter(({ href }) => !href.includes("#"));

export const RESOURCES = [
	{ href: "/help", label: "Help", text: "Guides for every page", icon: LifeBuoy },
	{ href: "/docs", label: "API docs", text: "Every endpoint, with examples", icon: ChevronsLeftRight },
	{ href: "/docs/mcp", label: "MCP server", text: "Connect your AI app", icon: Plug },
	{ href: "/compare", label: "Compare", text: "Next to three other tools", icon: Scale },
	{ href: "/about", label: "About", text: "Who we are, and how to reach us", icon: Info },
];

export const MENUS = [
	{ label: "Products", groups: PRODUCT_GROUPS },
	{ label: "Resources", groups: [{ links: RESOURCES }] },
];

export const LINKS = [
	{ href: "/ai", label: "AI agents" },
	{ href: "/pricing", label: "Pricing" },
];
