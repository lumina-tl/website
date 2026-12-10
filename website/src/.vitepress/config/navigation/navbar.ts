import type { DefaultTheme } from "vitepress";

const nav: DefaultTheme.NavItem[] = [
  {
    text: "Download",
    link: "/downloads/",
    activeMatch: "/downloads/",
  },
  {
    text: "Showcase",
    link: "/showcase/",
    activeMatch: "/showcase/",
  },
  {
    text: "Docs",
    link: "/docs/",
    activeMatch: "/docs/",
  },
  {
    text: "Changelog",
    link: "/changelogs/",
    activeMatch: "/changelogs/",
  },
];

export default nav;
