import { Bot, ChevronsLeftRight, FileUp, Info, LifeBuoy, Mail, Plug, Scale, ShieldCheck, Users, Workflow } from "lucide-react";

// The header's two menus, the phone's menu and the footer all read these. Each: address, name, one short line, icon.
export const PRODUCT = [
	{ href: "/newsletters", label: "Newsletters", text: "Write, schedule and send", icon: Mail },
	{ href: "/automations", label: "Automations", text: "Emails that send themselves", icon: Workflow },
	{ href: "/contacts", label: "Contacts", text: "Unlimited, and free to keep", icon: Users },
	{ href: "/ai", label: "AI agents", text: "ChatGPT, Claude and Cursor", icon: Bot },
	{ href: "/open", label: "Deliverability", text: "What keeps you out of spam", icon: ShieldCheck },
	{ href: "/migrate", label: "Move your list", text: "With an API key or a CSV", icon: FileUp },
];

export const RESOURCES = [
	{ href: "/help", label: "Help", text: "Guides for every page", icon: LifeBuoy },
	{ href: "/docs", label: "API docs", text: "Every endpoint, with examples", icon: ChevronsLeftRight },
	{ href: "/docs/mcp", label: "MCP server", text: "Connect your AI app", icon: Plug },
	{ href: "/compare", label: "Compare", text: "Next to three other tools", icon: Scale },
	{ href: "/about", label: "About", text: "Who we are, and how to reach us", icon: Info },
];

export const MENUS = [
	{ label: "Product", links: PRODUCT },
	{ label: "Resources", links: RESOURCES },
];

export const LINKS = [
	{ href: "/ai", label: "AI agents" },
	{ href: "/pricing", label: "Pricing" },
];
