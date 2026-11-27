import { useEffect, useState } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Eyebrow } from "./Eyebrow";
import type { EmailVerification } from "../../lib/email-verification";

/**
 * Fallback for https://ewatheapp.com/app and /biz.
 *
 * On a phone with the app installed, those links open the app directly (universal
 * links / App Links, declared in src/well-known/). This page only loads when a link
 * opens in a browser anyway: pasted into the address bar, tapped on this site, or
 * inside an in-app browser. It then offers an Open button:
 *  - Android: an intent:// link, which opens the app or its Play Store listing.
 *  - iPhone: the same page on the other host (ewatheapp.com <-> www.ewatheapp.com).
 *    iOS only hands a tap to the app when it goes to a different host, which is why
 *    both hosts serve the association file.
 */

export type AppKind = "customer" | "pro";

const APPS: Record<
  AppKind,
  { name: string; androidPackage: string; tagline: string; variant: "landing" | "pros" }
> = {
  customer: {
    name: "Ewà",
    androidPackage: "com.ewa.ewaandroid",
    tagline: "Book beauty and grooming pros who come to you.",
    variant: "landing",
  },
  pro: {
    name: "Ewà Biz",
    androidPackage: "com.ewabiz.ewabizandroid",
    tagline: "Manage your bookings, clients and payouts.",
    variant: "pros",
  },
};

// The store listings aren't public yet; point both at the homepage until they are.
const APP_STORE_URL = "/";
const PLAY_STORE_URL = "/";

const APEX_HOST = "ewatheapp.com";
const WWW_HOST = "www.ewatheapp.com";

type Platform = "ios" | "android" | "other";

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac; touch support tells them apart.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  return "other";
}

function buildOpenUrl(platform: Platform, androidPackage: string): string | null {
  const { host, pathname, search } = window.location;
  if (platform === "android") {
    return `intent://${host}${pathname}${search}#Intent;scheme=https;package=${androidPackage};end`;
  }
  if (platform === "ios") {
    const otherHost = host === WWW_HOST ? APEX_HOST : WWW_HOST;
    return `https://${otherHost}${pathname}${search}`;
  }
  return null;
}

export function OpenAppPage({
  app,
  emailVerification,
}: {
  app: AppKind;
  emailVerification?: EmailVerification;
}) {
  const config = APPS[app];
  const dark = config.variant === "pros";
  const [openUrl, setOpenUrl] = useState<string | null>(null);

  useEffect(() => {
    setOpenUrl(buildOpenUrl(detectPlatform(), config.androidPackage));
  }, [config.androidPackage]);

  return (
    <div
      className={
        dark ? "min-h-screen bg-midnight text-creamy" : "min-h-screen bg-paper text-midnight"
      }
    >
      <Nav variant={config.variant} />
      <main className="mx-auto flex max-w-[560px] flex-col items-center px-6 py-20 text-center">
        {emailVerification && (
          <div
            role="status"
            className={
              "mb-10 w-full rounded-xl border-l-4 p-5 text-left text-[15px] leading-relaxed " +
              (emailVerification === "success"
                ? "border-orange bg-white text-midnight"
                : "border-red-500 bg-white text-midnight")
            }
          >
            {emailVerification === "success"
              ? `Your email is verified. Open ${config.name} to continue.`
              : `This verification link has expired or was already used. Request a new one from ${config.name}.`}
          </div>
        )}

        <Eyebrow>{config.name}</Eyebrow>
        <h1 className="mt-4 font-display text-[36px] font-medium leading-[1.12] tracking-[-.01em] min-[861px]:text-[46px]">
          Continue in the {config.name} app
        </h1>
        <p className={"mt-4 text-[17px] " + (dark ? "text-creamy/70" : "text-midnight/60")}>
          {config.tagline}
        </p>

        {openUrl && (
          <a
            href={openUrl}
            className="mt-10 inline-flex items-center justify-center rounded-full bg-orange px-9 py-4 text-[16px] font-semibold text-midnight transition hover:opacity-90"
          >
            Open {config.name}
          </a>
        )}

        <p className={"mt-10 text-[14px] " + (dark ? "text-creamy/60" : "text-midnight/50")}>
          Don't have the app yet?
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <a
            href={APP_STORE_URL}
            className={
              "rounded-full border px-6 py-3 text-[15px] font-medium transition " +
              (dark
                ? "border-creamy/25 hover:bg-creamy/10"
                : "border-midnight/15 hover:bg-midnight/5")
            }
          >
            App Store
          </a>
          <a
            href={PLAY_STORE_URL}
            className={
              "rounded-full border px-6 py-3 text-[15px] font-medium transition " +
              (dark
                ? "border-creamy/25 hover:bg-creamy/10"
                : "border-midnight/15 hover:bg-midnight/5")
            }
          >
            Google Play
          </a>
        </div>
      </main>
      <Footer variant={config.variant} />
    </div>
  );
}
