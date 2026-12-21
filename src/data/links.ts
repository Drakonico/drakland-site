/**
 * Centralized link configuration for Drakland.
 *
 * All professional and community links are live.
 * Phone number is intentionally omitted for privacy, and no CV PDF is hosted.
 */

export type LinkIconName =
  | "mail"
  | "linkedin"
  | "github"
  | "file-text"
  | "globe"
  | "message-circle"
  | "gamepad"
  | "glasses";

export interface LinkItem {
  id: string;
  label: string;
  handle: string;
  href?: string;
  icon: LinkIconName;
  external: boolean;
}

const LINKEDIN_URL = "https://linkedin.com/in/iv%C3%A1n-serrano-sagredo";

export const SITE_LINKS: {
  professional: LinkItem[];
  community: LinkItem[];
} = {
  professional: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/iván-serrano-sagredo",
      href: LINKEDIN_URL,
      icon: "linkedin",
      external: true,
    },
    {
      id: "cv",
      label: "CV on request",
      handle: "Available via LinkedIn",
      href: LINKEDIN_URL,
      icon: "file-text",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      handle: "ivan.serrano@drakland.com",
      href: "mailto:ivan.serrano@drakland.com",
      icon: "mail",
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@Drakonico",
      href: "https://github.com/Drakonico",
      icon: "github",
      external: true,
    },
  ],
  community: [
    {
      id: "communityEmail",
      label: "Email",
      handle: "dr4konico@drakland.com",
      href: "mailto:dr4konico@drakland.com",
      icon: "mail",
      external: false,
    },
    {
      id: "bluesky",
      label: "Bluesky",
      handle: "drakonico.bsky.social",
      href: "https://bsky.app/profile/drakonico.bsky.social",
      icon: "globe",
      external: true,
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "@Dr4konico",
      href: "https://t.me/Dr4konico",
      icon: "message-circle",
      external: true,
    },
    {
      id: "discord",
      label: "Discord",
      handle: "dr4konico",
      icon: "message-circle",
      external: false,
    },
    {
      id: "steam",
      label: "Steam",
      handle: "Dr4konico",
      href: "https://steamcommunity.com/id/Dr4konico",
      icon: "gamepad",
      external: true,
    },
    {
      id: "vrchat",
      label: "VRChat",
      handle: "Drakonico",
      href: "https://vrchat.com/home/user/usr_3c3bd8cc-401b-45ec-8eef-0b0362ae9576",
      icon: "glasses",
      external: true,
    },
  ],
};

export function getLinkById(
  group: "professional" | "community",
  id: string,
): LinkItem {
  const item = SITE_LINKS[group].find((entry) => entry.id === id);
  if (!item) {
    throw new Error(`Missing link "${id}" in group "${group}"`);
  }
  return item;
}
