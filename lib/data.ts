import type { IconType } from "react-icons";
import {
  SiDiscord,
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiSpotify,
  SiTelegram,
  SiTiktok,
  SiTwitch,
  SiX,
  SiYoutube
} from "react-icons/si";
import { FiCpu, FiGlobe, FiHeadphones, FiPlayCircle, FiScissors, FiUsers, FiVideo, FiZap } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Socials", href: "#socials" },
  { label: "Content", href: "#content" },
  { label: "Community", href: "#community" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" }
];

export type SocialLink = {
  name: string;
  description: string;
  url: string;
  icon: IconType;
  accent: string;
};

export const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    description: "Official creator updates, posts, reels, and community content.",
    url: "https://www.facebook.com/share/1AgBSXj18Y/",
    icon: SiFacebook,
    accent: "from-blue-500/25 to-cyan-400/10"
  },
  {
    name: "YouTube",
    description: "Videos, creator content, lifestyle uploads, and entertainment.",
    url: "https://youtube.com/@seanpisethofficial?si=ma9TOIwNl2bRVUr2",
    icon: SiYoutube,
    accent: "from-red-500/25 to-white/10"
  },
  {
    name: "TikTok",
    description: "Short-form videos, trends, gaming moments, and creator culture.",
    url: "https://www.tiktok.com/@seanpisethofficial?_r=1&_t=ZS-97VAKo50o8v",
    icon: SiTiktok,
    accent: "from-cyan-400/20 to-fuchsia-500/10"
  },
  {
    name: "Discord",
    description: "Community connection, creator updates, and live conversations.",
    url: "https://discord.gg/rMnpm7Mw",
    icon: SiDiscord,
    accent: "from-indigo-500/25 to-purple-500/10"
  },
  {
    name: "CapCut",
    description: "Editing templates, creator video tools, and visual content resources.",
    url: "https://mobile.capcutshare.com/sv2/ZSCYafqBt/",
    icon: FiScissors,
    accent: "from-white/20 to-cyan-300/10"
  },
  {
    name: "Instagram",
    description: "Photos, reels, creator identity, and lifestyle updates.",
    url: "https://www.instagram.com/seanpisethofficial?igsh=MWZoM3dpdDNwdDZudQ==",
    icon: SiInstagram,
    accent: "from-pink-500/20 to-purple-500/10"
  },
  {
    name: "Telegram",
    description: "Fast updates, announcements, and direct community connection.",
    url: "https://t.me/seanpisethofficial",
    icon: SiTelegram,
    accent: "from-sky-500/25 to-cyan-400/10"
  },
  {
    name: "GitHub",
    description: "Projects, digital tools, creator websites, and development work.",
    url: "https://github.com/seanpisethofficial",
    icon: SiGithub,
    accent: "from-white/20 to-slate-400/10"
  },
  {
    name: "X / Twitter",
    description: "Short updates, thoughts, creator news, and social posts.",
    url: "https://x.com/seanpisethx",
    icon: SiX,
    accent: "from-white/20 to-neutral-500/10"
  },
  {
    name: "Twitch",
    description: "Live streams, gaming sessions, and real-time community moments.",
    url: "https://m.twitch.tv/seanpisethofficial/home",
    icon: SiTwitch,
    accent: "from-purple-500/25 to-violet-400/10"
  },
  {
    name: "LinkedIn",
    description: "Professional creator profile, collaborations, and business presence.",
    url: "https://www.linkedin.com/in/sean-piseth-4a3868419?trk=contact-info",
    icon: FaLinkedin,
    accent: "from-blue-500/25 to-sky-400/10"
  },
  {
    name: "ALS Social",
    description: "Alternative social profile and official creator connection hub.",
    url: "https://als.social/seanpisethofficial",
    icon: FiGlobe,
    accent: "from-cyan-400/25 to-purple-400/10"
  },
  {
    name: "Spotify",
    description: "Music, audio identity, streaming presence, and creator taste.",
    url: "https://open.spotify.com/user/31hm2ef277qtrpdcoqrpgcbjymmi?si=sjvoNzmURx6ysOPwKqqWNA",
    icon: SiSpotify,
    accent: "from-green-500/25 to-emerald-300/10"
  }
];

export const contentCards = [
  {
    title: "Gaming Content",
    description: "Gameplay moments, gaming culture, streams, and creator-focused gaming posts.",
    icon: FiZap
  },
  {
    title: "Lifestyle Content",
    description: "Modern lifestyle posts, personal creator updates, and visual storytelling.",
    icon: FiVideo
  },
  {
    title: "Social Media Tips",
    description: "Clean creator growth ideas, platform tips, and practical online strategies.",
    icon: FiGlobe
  },
  {
    title: "Entertainment Videos",
    description: "Short videos, engaging posts, trends, and social-first entertainment content.",
    icon: FiPlayCircle
  },
  {
    title: "Creator Growth",
    description: "Brand-building content for creators who want to improve their online presence.",
    icon: FiUsers
  },
  {
    title: "AI / Digital Tools",
    description: "Modern digital tools, useful AI workflows, and creator productivity ideas.",
    icon: FiCpu
  },
  {
    title: "Music & Streaming",
    description: "Audio culture, streaming profile, and creative music-related updates.",
    icon: FiHeadphones
  },
  {
    title: "Community Updates",
    description: "Announcements, social links, channel updates, and direct community connection.",
    icon: FiUsers
  }
];

export const portfolioItems = [
  "Video Creator",
  "Gaming Creator",
  "Social Media Personality",
  "Digital Brand",
  "Online Community",
  "Creator Website"
];

export const contactItems = [
  {
    title: "Business / Collaboration",
    description: "For professional creator opportunities, digital work, and collaboration requests."
  },
  {
    title: "Social Media Contact",
    description: "Reach Sean Piseth Official through the connected official social platforms."
  },
  {
    title: "Community Support",
    description: "Join the community channels for updates, creator content, and support."
  },
  {
    title: "Creator Partnership",
    description: "For creator projects, digital brand work, content ideas, and online campaigns."
  }
];
