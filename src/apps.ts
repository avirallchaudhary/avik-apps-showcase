import { dhunloLogo, nxoffReady, tracciHome, tracciTree, ultronShot } from './assets';
import { LINKS } from './config';

export type AppLink = {
  label: string;
  href: string;
  primary?: boolean;
};

export type ShowcaseApp = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  status: string;
  accent: 'mint' | 'violet' | 'cyan' | 'amber' | 'rose';
  image?: string;
  imageAlt?: string;
  imageStyle?: 'phone' | 'wide' | 'logo';
  gallery?: { src: string; alt: string }[];
  highlights: { title: string; text: string }[];
  tech: string[];
  stats: { value: string; label: string }[];
  links: AppLink[];
  note?: string;
  featured?: boolean;
};

/*
  FUTURE APP ADD KARNE KE LIYE:
  1. Neeche apps array me ek naya object copy-paste karo.
  2. slug unique rakho, jaise slug: 'my-new-app'.
  3. Home card aur /apps/my-new-app page automatic ban jayega.
  4. NxOff aur Dhunlo ke special pages /nxoff aur /dhunlo par hain.
*/
export const apps: ShowcaseApp[] = [
  {
    slug: 'nxoff',
    name: 'NxOff',
    category: 'Offline AI · Android',
    tagline: 'AI that stays on your phone.',
    summary: 'Ask anything. Your chats and model stay on your device.',
    description:
      'NxOff is a privacy-first Android AI assistant powered by on-device llama.cpp inference, GGUF models and a custom Kotlin, JNI and C++ native bridge.',
    status: 'v1.0.0 released',
    accent: 'mint',
    image: nxoffReady,
    imageAlt: 'NxOff ready offline screen',
    imageStyle: 'phone',
    highlights: [
      { title: 'Runs on-device', text: 'Inference happens locally through llama.cpp instead of a cloud AI backend.' },
      { title: 'Works offline', text: 'After a model is downloaded and loaded, conversations can continue without internet.' },
      { title: 'Verified models', text: 'GGUF downloads are checked with SHA-256 and header validation before use.' },
      { title: 'Device-aware', text: 'Compatibility checks consider RAM, storage, architecture and thermal state.' },
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Kotlin', 'JNI + C++', 'llama.cpp'],
    stats: [
      { value: '100%', label: 'On-device chat' },
      { value: '19/19', label: 'Unit tests passing' },
      { value: '19.96 MB', label: 'Official APK size' },
    ],
    links: [
      { label: 'Download official APK', href: LINKS.nxoffDownload, primary: true },
      { label: 'View GitHub', href: LINKS.nxoffSource },
    ],
    featured: true,
  },
  {
    slug: 'dhunlo',
    name: 'DHUNLO',
    category: 'Music · Android',
    tagline: 'Pure Audio Experience.',
    summary: 'A Liquid Glass music player with background playback, playlists and lyrics.',
    description:
      'Dhunlo is an enhanced and rebranded open-source music app with its own identity and a Liquid Glass player redesign.',
    status: 'v1.0.2 released',
    accent: 'violet',
    image: dhunloLogo,
    imageAlt: 'Dhunlo app logo',
    imageStyle: 'logo',
    highlights: [
      { title: 'Liquid Glass player', text: 'Transparent, blurred surfaces and smooth motion give playback a fluid feel.' },
      { title: 'Background playback', text: 'Keep listening while the screen is off or while using other apps.' },
      { title: 'Playlists and lyrics', text: 'Organise favourite music and follow lyrics inside the player.' },
      { title: 'Open source', text: 'Distributed under GPL-3.0 with upstream Metrolist attribution preserved.' },
    ],
    tech: ['Android', 'Kotlin', 'Liquid Glass UI', 'GPL-3.0'],
    stats: [
      { value: 'v1.0.2', label: 'Current release' },
      { value: '15.08 MB', label: 'APK size' },
      { value: 'GPL-3.0', label: 'Open-source licence' },
    ],
    links: [
      { label: 'Download APK', href: LINKS.dhunloDownload, primary: true },
      { label: 'View GitHub', href: LINKS.dhunloRepo },
    ],
    note: 'Dhunlo is an enhanced/rebranded fork based on Metrolist, not an originally built player.',
    featured: true,
  },
  {
    slug: 'tracci',
    name: 'TRACCI',
    category: 'Goal execution',
    tagline: 'Focus. Execute.',
    summary: 'A Goal Tree system that unlocks the next step only when its prerequisites are complete.',
    description:
      'TRACCI turns a large goal into a visible tree of connected steps. Locked goals stay locked until the work before them is actually done.',
    status: 'Android v1.0.0',
    accent: 'cyan',
    image: tracciTree,
    imageAlt: 'TRACCI Goal Tree screen',
    imageStyle: 'phone',
    gallery: [
      { src: tracciTree, alt: 'TRACCI Goal Tree screen' },
      { src: tracciHome, alt: 'TRACCI home screen' },
    ],
    highlights: [
      { title: 'Goal Tree', text: 'See the full path, dependencies and progress in one connected structure.' },
      { title: 'Strict unlocking', text: 'A goal becomes available only after its prerequisites are completed.' },
      { title: 'Local-first core', text: 'Core goal data is designed to stay close to the user instead of depending on an account.' },
      { title: 'Approval workflow', text: 'Submitted, approved, rejected and completed states keep progress honest.' },
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Goal Engine', 'Local-first data'],
    stats: [
      { value: 'v1.0.0', label: 'Android release' },
      { value: '7', label: 'Goal statuses' },
      { value: 'Web', label: 'Guest version live' },
    ],
    links: [
      { label: 'Download TRACCI APK', href: 'https://github.com/avirallchaudhary/TRACCI/releases/download/v1.0.0/TRACCI-v1.0.0.apk', primary: true },
      { label: 'Open TRACCI web', href: 'https://tracci.vercel.app/' },
      { label: 'View GitHub', href: 'https://github.com/avirallchaudhary/TRACCI' },
    ],
  },
  {
    slug: 'ultron',
    name: 'ULTRON',
    category: 'AI interface · Web',
    tagline: 'Talk, gesture and command.',
    summary: 'A futuristic AI interface with voice, an animated orb and hand tracking.',
    description:
      'ULTRON combines a visual AI assistant interface with MediaPipe hand tracking and voice interaction. The live web version uses bring-your-own-key, so each user connects their own Gemini key.',
    status: 'Live on web · BYOK',
    accent: 'rose',
    image: ultronShot,
    imageAlt: 'ULTRON AI interface',
    imageStyle: 'wide',
    highlights: [
      { title: 'Hand tracking', text: 'MediaPipe gestures let the interface respond to hand movement.' },
      { title: 'Voice interaction', text: 'Voice input and spoken responses make the assistant feel present.' },
      { title: 'Animated orb', text: 'The central orb reacts to the assistant state instead of sitting as decoration.' },
      { title: 'Bring your own key', text: 'Users connect their own key; no shared server key is exposed.' },
    ],
    tech: ['Next.js', 'TypeScript', 'MediaPipe', 'Faster-Whisper', 'Gemini BYOK'],
    stats: [
      { value: 'Live', label: 'Web version' },
      { value: 'BYOK', label: 'User-owned key' },
      { value: 'Gesture', label: 'Hand tracking' },
    ],
    links: [
      { label: 'Open ULTRON', href: 'https://ultron-ai-assist.vercel.app/', primary: true },
      { label: 'View GitHub', href: 'https://github.com/avirallchaudhary/Ultron-ai-assist' },
    ],
  },
  {
    slug: 'twiggy-genie',
    name: 'Twiggy Genie',
    category: 'MCP AI product · Web',
    tagline: 'AI food ordering.',
    summary: 'An MCP food-ordering system with safety guardrails, Hinglish support and measured evals.',
    description:
      'Twiggy Genie was built for India AI Open Round 2. It exposes eight exact MCP tools and uses a shared core for the web Genie and external AI clients.',
    status: 'India AI Open Round 2 · Submitted',
    accent: 'amber',
    image: 'https://twiggy-genie-pink-three.vercel.app/branding/twiggy-genie-logo.gif',
    imageAlt: 'Original Twiggy Genie logo',
    imageStyle: 'logo',
    gallery: [
      { src: 'https://twiggy-genie-pink-three.vercel.app/branding/twiggy-genie-logo.gif', alt: 'Original Twiggy Genie logo' },
      { src: 'https://twiggy-genie-pink-three.vercel.app/_next/image?url=%2Fimages%2Ffood%2Fsouth-indian.jpg&w=1080&q=75', alt: 'South Indian food from Twiggy Genie' },
      { src: 'https://twiggy-genie-pink-three.vercel.app/_next/image?url=%2Fimages%2Ffood%2Fnorth-indian.jpg&w=1080&q=75', alt: 'North Indian food from Twiggy Genie' },
      { src: 'https://twiggy-genie-pink-three.vercel.app/_next/image?url=%2Fimages%2Ffood%2Fchinese.jpg&w=1080&q=75', alt: 'Chinese food from Twiggy Genie' },
    ],
    highlights: [
      { title: 'Eight MCP tools', text: 'Search, menu, cart, preview, order, tracking and cancellation follow one exact contract.' },
      { title: 'Safety in code', text: 'Allergen, diet, closed-restaurant and confirmation checks run before ordering.' },
      { title: 'Hinglish Genie', text: 'The assistant understands natural Hinglish food-ordering requests.' },
      { title: 'Measured quality', text: 'The project was evaluated instead of being judged only by how the demo looked.' },
    ],
    tech: ['Next.js', 'TypeScript', 'MCP', 'Supabase PostgreSQL', 'Gemini', 'Vercel'],
    stats: [
      { value: '54/55', label: 'Evals passed' },
      { value: '14/14', label: 'MCP checks passed' },
      { value: '8', label: 'Exact MCP tools' },
    ],
    links: [
      { label: 'Open Twiggy Genie', href: 'https://twiggy-genie-pink-three.vercel.app/', primary: true },
      { label: 'View GitHub', href: 'https://github.com/avirallchaudhary/Twiggy-Genie' },
    ],
    note: 'Twiggy Genie is a competition product, not a commercially launched food-delivery service.',
  },
];

export function appPath(app: ShowcaseApp) {
  return app.slug === 'nxoff' || app.slug === 'dhunlo' ? `/${app.slug}` : `/apps/${app.slug}`;
}

export function findApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
