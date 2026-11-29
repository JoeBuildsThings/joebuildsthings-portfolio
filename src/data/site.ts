export const site = {
  url: 'https://joebuildsthings.vercel.app',
  name: 'Adebiyi Joseph Ayomide',
  short: 'Joe',
  handle: 'JoeBuildsThings',
  email: 'adebiyijosephayomide@gmail.com',
  role: 'Software developer',
  country: 'Nigeria',
  status: 'Open to remote roles and freelance work',
};

export type Social = { label: string; href: string; icon: 'github' | 'linkedin' | 'x' | 'instagram' | 'facebook'; handle: string };

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/JoeBuildsThings', icon: 'github', handle: 'JoeBuildsThings' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joseph-ayomide-adebiyi-5bb66844b1/', icon: 'linkedin', handle: 'joseph-ayomide-adebiyi' },
  { label: 'X', href: 'https://x.com/Adebiyijoseph_', icon: 'x', handle: 'Adebiyijoseph_' },
  { label: 'Instagram', href: 'https://www.instagram.com/adebiyijosephayomide', icon: 'instagram', handle: 'adebiyijosephayomide' },
  { label: 'Facebook', href: 'https://www.facebook.com/adebiyi.joseph.ayomide', icon: 'facebook', handle: 'adebiyi.joseph.ayomide' },
];

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  status: string;
  pitch: string;
  proof: string[];
  stack: string;
  links: Link[];
  tone: 'ink' | 'yellow' | 'blue' | 'pink' | 'green';
  visual:
    | { kind: 'shot'; desktop: string; phone: string; alt: string }
    | { kind: 'svg'; src: string; alt: string }
    | { kind: 'readout'; items: string[] }
    | { kind: 'phones'; shots: { src: string; alt: string }[] };
};

export const projects: Project[] = [
  {
    slug: 'synsorempire',
    name: 'Synsorempire',
    status: 'Client work, live',
    pitch: 'A fashion store for a paying client in Ibadan. Customers browse, then order on WhatsApp in one tap.',
    proof: [
      'Every item carries a code like SYN0007 that lands in the WhatsApp order',
      'Admin locked down with Supabase auth and row level security',
      'Photos compressed before upload and served through Cloudinary',
    ],
    stack: 'Next.js, Supabase, Cloudinary, Vercel',
    links: [
      { label: 'Visit the store', href: 'https://synsorempire.vercel.app' },
      { label: 'Source', href: 'https://github.com/JoeBuildsThings/synsorempire' },
    ],
    tone: 'ink',
    visual: {
      kind: 'shot',
      desktop: '/work/synsorempire.webp',
      phone: '/work/synsorempire-phone.webp',
      alt: 'Synsorempire homepage with the headline Corporate wear, sneakers and streetwear in one place',
    },
  },
  {
    slug: 'netrecon',
    name: 'NetRecon',
    status: 'Security tool, live',
    pitch: 'Point it at a domain and see its DNS, TLS, headers, open ports and where it is hosted, on a 3D globe.',
    proof: [
      'Every target is pinned to a public IP before a probe runs, so it cannot be aimed inward',
      'Rate limited with Upstash Redis, with a local fallback',
      'Strict CSP, no third party scripts, no map tiles',
    ],
    stack: 'Python, Flask, dnspython, Canvas',
    links: [
      { label: 'Run a scan', href: 'https://netrecon.vercel.app' },
      { label: 'Source', href: 'https://github.com/JoeBuildsThings/NetRecon' },
    ],
    tone: 'yellow',
    visual: {
      kind: 'shot',
      desktop: '/work/netrecon.webp',
      phone: '/work/netrecon-phone.webp',
      alt: 'NetRecon workbench with a scan bar, a 3D globe of the hosting location and an empty findings panel',
    },
  },
  {
    slug: 'joebot',
    name: 'JOEBOT',
    status: 'AI agent, in development',
    pitch: 'A terminal AI agent that reads your code, runs commands and searches the web, and asks before it changes anything.',
    proof: [
      'Writes and shell commands wait on an approval card and a real keypress',
      'Falls back across Puter, Groq, OpenRouter and Gemini when one hits a limit',
      'File sandbox blocks .env, .ssh and .git',
    ],
    stack: 'Node.js, Ink',
    links: [{ label: 'Source', href: 'https://github.com/JoeBuildsThings/joebot' }],
    tone: 'blue',
    visual: {
      kind: 'svg',
      src: '/work/joebot-demo.svg',
      alt: 'Illustrated JOEBOT session listing files, then showing an approval card before a file is written',
    },
  },
  {
    slug: 'gamedeck',
    name: 'GameDeck',
    status: 'Android app',
    pitch: 'A performance HUD that sits on the edge of your screen over any game.',
    proof: [
      'Warns before the phone throttles, using Android’s own thermal forecast',
      'Shows what Android really exposes: refresh rate in Hz, never a fake FPS',
      'Release builds fail unless the signing key matches its pinned fingerprint',
    ],
    stack: 'Kotlin, Jetpack Compose',
    links: [
      { label: 'Download the APK', href: 'https://github.com/JoeBuildsThings/gamedeck/releases/latest' },
      { label: 'Source', href: 'https://github.com/JoeBuildsThings/gamedeck' },
    ],
    tone: 'pink',
    visual: { kind: 'readout', items: ['Refresh rate', 'Thermal headroom', 'CPU clock', 'Android 11+', 'No internet permission'] },
  },
  {
    slug: 'frost',
    name: 'Frost Music Player',
    status: 'Android app',
    pitch: 'An offline music player that starts fast and keeps playing in the background.',
    proof: [
      'About 2 MB release APK, runs on Android 6 to 15',
      'Equalizer, bass boost, sleep timer and two home screen widgets',
      'No accounts, no ads, no tracking',
    ],
    stack: 'Kotlin, Jetpack Compose, Media3',
    links: [
      { label: 'Download the APK', href: 'https://github.com/JoeBuildsThings/frost-music-player/releases/latest' },
      { label: 'Source', href: 'https://github.com/JoeBuildsThings/frost-music-player' },
    ],
    tone: 'green',
    visual: {
      kind: 'phones',
      shots: [
        { src: '/work/frost-player.webp', alt: 'Frost now playing screen with album art, a progress bar, playback controls, favorite, sleep timer and speed buttons' },
        { src: '/work/frost-library.webp', alt: 'Frost song library listing 252 songs on the phone, with a mini player and tabs for songs, albums, artists, folders and playlists' },
      ],
    },
  },
];

export const extras: { name: string; note: string; href: string }[] = [
  { name: 'CGPA Calculator', note: 'built around the UNIOSUN 5.0 grading scale', href: 'https://github.com/JoeBuildsThings/cgpa-calculator' },
  { name: 'Mono Tracker', note: 'offline habit tracker on SQLite', href: 'https://github.com/JoeBuildsThings/mono-tracker' },
  { name: 'Vibeo', note: 'feeds plus messaging, still cooking', href: 'https://github.com/JoeBuildsThings/Vibeo' },
];

export const skills = [
  { label: 'Web apps', tone: 'yellow' },
  { label: 'Security', tone: 'green' },
  { label: 'AI agents', tone: 'pink' },
  { label: 'Android', tone: 'blue' },
] as const;

export const focus = ['JOEBOT v2', 'Security+ prep', 'Local models on Ollama'];

export const faq = [
  {
    q: 'Who is Adebiyi Joseph Ayomide?',
    a: 'A software developer in Nigeria, known online as JoeBuildsThings. He builds web applications first, then the security and AI work around them, and studies at UNIOSUN while shipping.',
  },
  {
    q: 'What does JoeBuildsThings build?',
    a: 'Web applications for real clients, security tools like NetRecon, Android apps like GameDeck and Frost, and AI agents like JOEBOT that read files, run commands and search the live web.',
  },
  {
    q: 'Is Joe available for hire?',
    a: 'Yes. He is open to remote roles, freelance projects and collaborations on web apps, AI tools and developer products. Email adebiyijosephayomide@gmail.com.',
  },
];
