import { Globe, Megaphone, Bot, Video } from "lucide-react";

const CALENDLY = "https://calendly.com/subhan-akram2400/30min";

export const servicesData = {
  header: {
    badge: "Services",
    title: "What Devvore builds for you",
    description:
      "For Niagara-area home-service and local businesses: roofing, HVAC, plumbing, renovation, salons, barbers and clinics.",
    actionBtn: "Book a call",
    link: CALENDLY
  },
  services: [
  {
    icon: <Globe className="h-6 w-6 text-white" />,
    title: "Websites That Bring Customers",
    description: "Fast, clear websites that say what you do, where you work, and how to book or call — in seconds.",
    gradient: "linear-gradient(to bottom right, #a855f7, #ec4899)",
    actionBtn: "Book a call",
    link: CALENDLY,
  },
  {
    icon: <Bot className="h-6 w-6 text-white" />,
    title: "AI Booking Assistant",
    description: "Answers questions, books appointments and sends reminders 24/7 — so missed calls stop meaning missed jobs.",
    gradient: "linear-gradient(to bottom right, #22c55e, #3b82f6)",
    actionBtn: "Book a call",
    link: CALENDLY,
  },
  {
    icon: <Megaphone className="h-6 w-6 text-white" />,
    title: "Facebook & Instagram Marketing",
    description: "Posts, short videos and local marketing that turn nearby scrollers into messages and bookings.",
    gradient: "linear-gradient(to bottom right, #facc15, #f43f5e)",
    actionBtn: "Book a call",
    link: CALENDLY,
  },
  {
    icon: <Video className="h-6 w-6 text-white" />,
    title: "Video & Content",
    description: "Short marketing videos and content for your social pages, made to show your work and win trust.",
    gradient: "linear-gradient(to bottom right, #facc15, #f43f5e)",
    actionBtn: "Book a call",
    link: CALENDLY,
  },
]
};
