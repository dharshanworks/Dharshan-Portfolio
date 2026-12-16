import type { Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { Shell, CopyEmail } from "@/components/Nav";
import { Effects } from "@/components/Effects";
import { profile } from "@/config/portfolio";
import { meta } from "@/config/site";
import "./globals.css";
export const viewport: Viewport = {
  themeColor: "#fdfaf3",
};
export const metadata = meta(
  "/",
  "Dharshan R | Software, AI & Cloud Engineering Portfolio",
  profile.description,
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="solar"
      data-scroll-behavior="smooth"
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body id="top">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Shell>
          <main id="content">{children}</main>
          <Effects />
          <footer id="contact">
            <div className="wrap">
              <div className="label">Contact</div>
              <h2>
                Let’s connect<span>.</span>
              </h2>
              <div className="connect">
                <a href={profile.linkedin}>
                  LinkedIn <ArrowUpRight />
                </a>
                <a href={profile.github}>
                  GitHub <ArrowUpRight />
                </a>
                <a href={profile.leetcode}>
                  LeetCode <ArrowUpRight />
                </a>
                <Link href="/contact">
                  Contact page <ArrowUpRight />
                </Link>
                <Link href="/overview">
                  Dashboard <ArrowUpRight />
                </Link>
                {profile.email && (
                  <>
                    <a href={"mailto:" + profile.email}>{profile.email}</a>
                    <CopyEmail email={profile.email} />
                  </>
                )}
              </div>
              <div className="end">
                <span>
                  © {new Date().getFullYear()} {profile.name}
                </span>
                <span>
                  <MapPin />
                  {profile.location}
                </span>
                <a href="#top">
                  Back to top <ArrowUp />
                </a>
              </div>
            </div>
          </footer>
        </Shell>
      </body>
    </html>
  );
}
