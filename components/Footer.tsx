import Link from "next/link";
import { Globe, Twitter, Linkedin, Github } from "lucide-react";
import { footerLinks,brand,socialLinks } from "@/website-data/footerData";
import { Facebook, Instagram } from "lucide-react";
import type { SiteContent } from "@/lib/sanity";

const Footer = ({ content }: { content?: SiteContent | null }) => {
  const brandName = content?.footerBrand || brand.name;
  const links =
    content?.footerLinks?.filter((l) => l?.label && l?.href) || [];
  const navItems = links.length ? links : footerLinks;
  const social =
    content?.socialLinks?.filter((l) => l?.label && l?.href) || [];
  const socialItems = social.length
    ? social.map((l) => ({
        label: l.label!,
        href: l.href!,
        icon:
          l.label!.toLowerCase() === "instagram" ? Instagram : Facebook,
      }))
    : socialLinks;
  return (
    <footer className="w-full bg-[#F8F6F1] dark:bg-black text-gray-900 dark:text-white py-10 border-t border-gray-200 dark:border-white/10">
      <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
        {/* Brand Logo */}
        <div className="flex items-center space-x-2">
          <Globe className="h-6 w-6 text-purple-400" />
          <span className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {brandName}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          {navItems.map((link) => (
            <Link key={link.href} href={link.href!} className="hover:text-gray-900 dark:hover:text-white transition">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {socialItems.map(({ icon: Icon, href, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-gray-500 dark:text-gray-400 hover:text-purple-700 dark:hover:text-purple-400 transition"
            >
              <Icon className="w-5 h-5" />
            </Link>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {brandName}. {content?.footerTagline || brand.tagline}
      </div>
    </footer>
  );
};

export default Footer;