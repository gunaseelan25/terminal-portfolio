export type Project = {
  id: number;
  title: string;
  desc: string;
  url?: string;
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
  resumeUrl: "https://gunaseelan.dev/resume.pdf",
  aboutGreeting:
    "Hi, I am Guna. I build backend systems that move real money, and run them in production.",

  about: [
    "Backend and DevOps engineer with 5+ years on payment, trading and transaction systems in TypeScript and Node.js.",
    "I own services end to end: APIs, PostgreSQL and Redis, CI/CD, Docker, Kubernetes, AWS and Cloudflare.",
    "Most of it shipped in Web3: a payment gateway settling in under 60s across 10 networks, and a prediction-market platform on Avalanche.",
    "I enjoy building products from scratch and making complex systems simple to use.",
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
    title: "Xyra Payment Gateway",
    desc: "Merchant payment gateway that settles in under 60 seconds with exact output amounts, orchestrating CCTP, Relay and Across across 10 networks behind one TypeScript backend. QR deposits and per-user deposit addresses on Alchemy webhooks.",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/payment-api/payment-api-overview",
  },
  {
    id: 2,
    title: "Vistapex",
    desc: "Prediction-market trading platform on Avalanche that routes orders to Polymarket's order book. Market resolution service, per-user WebSocket feed, copy trading with risk limits, and k3s deploys with automatic rollback.",
  },
  {
    id: 3,
    title: "Trade-Routing API",
    desc: "Path-finding and order-splitting engine across 10+ liquidity venues with reverse pricing math for exact-output trades. Redis cache layer, worker-thread quote pool with a priority queue, API keys, integrator fees and rate limiting.",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/aggregator-api/aggregator-api-overview",
  },
  {
    id: 4,
    title: "Cross-Chain Transfer SDKs",
    desc: "Unified TypeScript SDKs over CCTP, Relay and Across across 7+ networks, plus the initial transfer relay service (Fastify, PostgreSQL, TypeORM).",
    url: "https://xyra.trade/swap",
    github: "https://github.com/kanalabs",
    docs: "https://docs.xyralabs.io/cross-chain-swaps/amm-dex-aggregator",
  },
  {
    id: 5,
    title: "EthosX OPerps",
    desc: "Perpetual options trading platform: trade execution backend in Node.js, full-stack React frontend with wagmi, and Solidity contract integration on Arbitrum and BSC.",
    url: "https://operps.ethosx.finance",
    github: "https://x.com/ethosx_finance?lang=en",
    docs: "https://ethosx.gitbook.io/ethosx-kanalabs-operps",
  },
  {
    id: 6,
    title: "OBLIQ",
    desc: "Gasless SDK for Solana with 1-click onboarding, sponsored transactions, and USDC gas payments.",
    url: "https://obliq-demo.vercel.app",
    github: "https://github.com/gunaseelan25/OBLIQ",
    docs: "https://www.npmjs.com/package/obliq-sdk",
  },
  {
    id: 7,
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
  { cmd: "resume", desc: "open my resume (PDF)", tab: 10 },
  { cmd: "socials", desc: "check social links", tab: 9 },
  { cmd: "theme", desc: "cycle the color scheme", tab: 11 },
  { cmd: "themes", desc: "list and set themes", tab: 10 },
  { cmd: "welcome", desc: "display the hero section", tab: 8 },
  { cmd: "whoami", desc: "print current visitor", tab: 9 },
];

export const projectIds = projects.map(({ id }) => String(id));
export const socialIds = socials.map(({ id }) => String(id));
