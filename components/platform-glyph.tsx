import type { ReactElement } from "react";

import {
  FacebookIcon,
  InstagramIcon,
  KickIcon,
  LivestreamIcon,
  TiktokIcon,
  TwitchIcon,
  YoutubeIcon,
} from "@/components/icons";
import type { AppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type StreamPlatform =
  | "youtube"
  | "twitch"
  | "x"
  | "facebook"
  | "tiktok"
  | "instagram"
  | "kick"
  | "custom";

type TiledPlatform = Exclude<StreamPlatform, "youtube" | "x">;

const PLATFORM_ICON: Record<TiledPlatform, AppIcon> = {
  custom: LivestreamIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  kick: KickIcon,
  tiktok: TiktokIcon,
  twitch: TwitchIcon,
};

const PLATFORM_GLYPH_TINT: Record<TiledPlatform, string> = {
  custom: "bg-foreground/10 text-muted-foreground",
  facebook: "bg-platform-facebook/15 text-platform-facebook",
  instagram: "bg-platform-instagram/15 text-platform-instagram",
  kick: "bg-platform-kick text-platform-kick-ink",
  tiktok: "bg-foreground/10 text-foreground",
  twitch: "bg-platform-twitch/15 text-platform-twitch-ink",
};

const X_LOCKUP = {
  dark: "/brand/x/x-logo-lockup-white-on-black.svg",
  light: "/brand/x/x-logo-lockup-black-on-white.svg",
} as const;

/**
 * A platform's glyph for destination rows. Every platform sits in the same
 * 30×24 slot: YouTube's mark untiled; X as the theme lockup; every other
 * platform on a 24 px tinted tile. Twin of Electron `PlatformGlyph`.
 */
export function PlatformGlyph({
  platform,
  className,
}: {
  platform: StreamPlatform;
  className?: string;
}): ReactElement {
  if (platform === "youtube") {
    return (
      <span
        className={cn(
          "flex h-6 w-7.5 shrink-0 items-center justify-center",
          className
        )}
        data-platform-glyph="youtube"
      >
        <YoutubeIcon aria-label="YouTube" role="img" />
      </span>
    );
  }
  if (platform === "x") {
    return (
      <span
        className={cn(
          "flex h-6 w-7.5 shrink-0 items-center justify-center",
          className
        )}
        data-platform-glyph="x"
        role="img"
        aria-label="X"
      >
        <img
          alt=""
          className="size-6 dark:hidden"
          draggable={false}
          src={X_LOCKUP.light}
        />
        <img
          alt=""
          className="hidden size-6 dark:block"
          draggable={false}
          src={X_LOCKUP.dark}
        />
      </span>
    );
  }
  const AppMark = PLATFORM_ICON[platform];
  return (
    <span
      className={cn(
        "flex h-6 w-7.5 shrink-0 items-center justify-center",
        className
      )}
      data-platform-glyph={platform}
    >
      <span
        className={cn(
          "rounded-chip flex size-6 items-center justify-center",
          PLATFORM_GLYPH_TINT[platform]
        )}
      >
        <AppMark className="size-4" weight="fill" />
      </span>
    </span>
  );
}
