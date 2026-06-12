export type Project = {
  id: number;
  title: string;
  desc: string;
  url: string;
  github?: string;
  docs?: string;
};

export type Social = {
  id: number;
  title: string;
  url: string;
  tab: number;
};

export type EducationItem = {
  title: string;
  desc: string;
};

export type CommandInfo = {
  cmd: string;
  desc: string;
  tab: number;
};

export const profile = {
  name: "Guna",
  user: "guest",
  host: "terminal.guna.dev",
  version: "1.0.0",
  cwd: "/home/guna/portfolio",
  visitor: "visitor",
  email: "gunaon2509@gmail.com",
  guiUrl: "https://gunaseelan.dev",
  homeUrl: "https://terminal.gunaseelan.dev",
  repoUrl: "https://github.com/gunaseelan25/terminal-portfolio",
  aboutGreeting:
    "Hi, I am Guna. I build cross-chain infrastructure that makes multi-chain interactions feel effortless.",

  about: [
    "Blockchain engineer building production-grade infrastructure across Aptos, Solana, and EVM ecosystems.",
    "Focused on cross-chain protocols, DeFi aggregation, payment infrastructure, and chain abstraction.",
    "I enjoy hiding complexity in the backend so swaps, payments, and cross-chain experiences just work.",
  ],
  ascii: [
    " ██████╗ ██╗   ██╗ ███╗   ██╗  █████╗ ",
    "██╔════╝ ██║   ██║ ████╗  ██║ ██╔══██╗",
    "██║  ███╗██║   ██║ ██╔██╗ ██║ ███████║",
    "██║   ██║██║   ██║ ██║╚██╗██║ ██╔══██║",
    "╚██████╔╝╚██████╔╝ ██║ ╚████║ ██║  ██║",
    " ╚═════╝  ╚═════╝  ╚═╝  ╚═══╝ ╚═╝  ╚═╝",
  ],
} as const;

export const education: EducationItem[] = [
  {
    title: "S.A. Engineering College",
    desc: "Bachelor of Engineering (B.E.), Computer Engineering • 2018 – 2021 • CGPA: 8.07",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Xyra Payment",
    desc: "Cross-chain payment gateway that settles to any chain in under 60 seconds with exact output amounts. QR-based deposits let users fund from any chain instantly.",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/payment-api/payment-api-overview",
  },
  {
    id: 2,
    title: "XyraLabs Aggregator — Aptos DEX Aggregator",
    desc: "Move smart contracts for multi-path split routing across 10+ Aptos DEXs. Reverse AMM math for exact-output swaps and a parallelized TypeScript aggregator powered by worker threads.",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/aggregator-api/aggregator-api-overview",
  },
  {
    id: 3,
    title: "XyraLabs Cross-Chain Aggregator",
    desc: "Cross-chain bridge infrastructure across 7+ chains using CCTP v1/v2, Relay, and Across. Unified TypeScript interfaces spanning Solana, Aptos, and EVM ecosystems.",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/cross-chain-swaps/amm-dex-aggregator",
  },
  {
    id: 4,
    title: "Ethosx Operps",
    desc: "Derivatives trading platform spanning TradFi and crypto. Led smart contract integrations on Arbitrum and BSC, backend trade execution systems, and the frontend built with wagmi.",
    url: "https://operps.ethosx.finance",
    github: "https://x.com/ethosx_finance?lang=en",
    docs: "https://ethosx.gitbook.io/ethosx-kanalabs-operps",
  },
  {
    id: 5,
    title: "OBLIQ",
    desc: "Gasless SDK for Solana with 1-click onboarding, sponsored transactions, and USDC gas payments.",
    url: "https://obliq-demo.vercel.app",
    github: "https://github.com/gunaseelan25/OBLIQ",
    docs: "https://www.npmjs.com/package/obliq-sdk",
  },
  {
    id: 6,
    title: "Sui Liquid Staking",
    desc: "Liquid staking primitive for Sui submitted to the Sui Foundation Hackathon. Shortlisted globally and shipped end-to-end within a weekend.",
    url: "https://github.com/gunaseelan25",
    github: "https://github.com/gunaseelan25",
  },
];

export const socials: Social[] = [
  {
    id: 1,
    title: "GitHub",
    url: "https://github.com/gunaseelan25",
    tab: 5,
  },
  {
    id: 2,
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/gunaseelan25",
    tab: 3,
  },
  {
    id: 3,
    title: "X",
    url: "https://x.com/0xgunaseelan",
    tab: 3,
  },
  {
    id: 4,
    title: "Telegram",
    url: "https://t.me/OxGuna",
    tab: 3,
  },
  {
    id: 5,
    title: "Medium",
    url: "https://medium.com/@gunaon2509",
    tab: 3,
  },
  {
    id: 6,
    title: "Dev.to",
    url: "https://dev.to/gunaseelan25",
    tab: 3,
  },
  {
    id: 7,
    title: "Email",
    url: `mailto:${profile.email}`,
    tab: 6,
  },
  {
    id: 8,
    title: "Website",
    url: profile.guiUrl,
    tab: 4,
  },
];

export const commands: CommandInfo[] = [
  { cmd: "about", desc: "learn who I am", tab: 11 },
  { cmd: "banner", desc: "display the WebTerminal banner", tab: 10 },
  { cmd: "clear", desc: "clear the terminal", tab: 11 },
  { cmd: "echo", desc: "print out anything", tab: 12 },
  { cmd: "education", desc: "view learning background", tab: 7 },
  { cmd: "email", desc: "open an email draft", tab: 11 },
  { cmd: "gui", desc: "open the portfolio home page", tab: 13 },
  { cmd: "help", desc: "list available commands", tab: 12 },
  { cmd: "history", desc: "view command history", tab: 9 },
  { cmd: "home", desc: "open the home page", tab: 12 },
  { cmd: "projects", desc: "view selected projects", tab: 8 },
  { cmd: "pwd", desc: "print current working directory", tab: 13 },
  { cmd: "repo", desc: "open the GitHub repository", tab: 12 },
  { cmd: "socials", desc: "check social links", tab: 9 },
  { cmd: "theme", desc: "cycle the color scheme", tab: 11 },
  { cmd: "themes", desc: "list and set themes", tab: 10 },
  { cmd: "welcome", desc: "display the hero section", tab: 8 },
  { cmd: "whoami", desc: "print current visitor", tab: 9 },
];

export const projectIds = projects.map(({ id }) => String(id));
export const socialIds = socials.map(({ id }) => String(id));
