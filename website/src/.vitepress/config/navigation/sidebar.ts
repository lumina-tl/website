import type { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarMulti = {
  "/downloads/": [],
  "/changelogs/": [],
  "/docs/": [
    {
      text: "Start here",
      items: [
        { text: "Documentation", link: "/docs/" },
        { text: "Getting started", link: "/docs/guides/getting-started" },
        { text: "Troubleshooting", link: "/docs/guides/troubleshooting" },
      ],
    },
    {
      text: "Using Lumina",
      collapsed: false,
      items: [
        {
          text: "Canvas",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/canvas/" },
            { text: "Navigation", link: "/docs/guides/canvas/navigation" },
            { text: "Working with pages", link: "/docs/guides/canvas/pages" },
          ],
        },
        {
          text: "Tools",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/tools/" },
            { text: "Selection", link: "/docs/guides/tools/selection" },
            { text: "Cleanup mask tools", link: "/docs/guides/tools/masks" },
            { text: "Text tool", link: "/docs/guides/tools/text" },
          ],
        },
        {
          text: "Sidebar",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/sidebar/" },
            { text: "Layers panel", link: "/docs/guides/sidebar/layers-panel" },
            { text: "Masks panel", link: "/docs/guides/sidebar/masks-panel" },
            {
              text: "Shape inspector",
              collapsed: true,
              items: [
                { text: "Overview", link: "/docs/guides/sidebar/shape/" },
                { text: "Fill and stroke", link: "/docs/guides/sidebar/shape/fill-and-stroke" },
              ],
            },
            {
              text: "Type inspector",
              collapsed: true,
              items: [
                { text: "Overview", link: "/docs/guides/sidebar/type/" },
                { text: "Color and effects", link: "/docs/guides/sidebar/type/color-and-effects" },
                { text: "Fonts", link: "/docs/guides/sidebar/type/fonts" },
                { text: "Sizing and alignment", link: "/docs/guides/sidebar/type/sizing-and-alignment" },
                { text: "Styling", link: "/docs/guides/sidebar/type/styling" },
              ],
            },
          ],
        },
        {
          text: "Layers",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/layers/" },
            { text: "Text layers", link: "/docs/guides/layers/text" },
            { text: "Masks", link: "/docs/guides/layers/masks" },
            { text: "Images", link: "/docs/guides/layers/images" },
            { text: "Shapes", link: "/docs/guides/layers/shapes" },
            { text: "Ordering and visibility", link: "/docs/guides/layers/ordering-and-visibility" },
          ],
        },
        {
          text: "Models",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/models/" },
            { text: "Choosing models", link: "/docs/guides/models/choosing-models" },
            { text: "Installation and management", link: "/docs/guides/models/installation" },
            { text: "Execution providers", link: "/docs/guides/models/execution-providers" },
            { text: "Memory management", link: "/docs/guides/models/memory" },
          ],
        },
        {
          text: "Translation",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/translation/" },
            { text: "Providers and setup", link: "/docs/guides/translation/providers" },
            { text: "Context and workflow", link: "/docs/guides/translation/context" },
          ],
        },
        {
          text: "Generative Fill",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/generative-fill/" },
            { text: "Setup", link: "/docs/guides/generative-fill/setup" },
            { text: "Prompts and results", link: "/docs/guides/generative-fill/prompts-and-results" },
            { text: "Workflow", link: "/docs/guides/generative-fill/workflow" },
          ],
        },
        {
          text: "Export",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/export/" },
            { text: "Formats", link: "/docs/guides/export/formats" },
          ],
        },
        {
          text: "Project files",
          collapsed: true,
          items: [
            { text: "Overview", link: "/docs/guides/project-files/" },
            { text: "Working with projects", link: "/docs/guides/project-files/working-with-projects" },
            { text: "The .lmi format", link: "/docs/guides/project-files/format" },
            { text: "Photoshop (PSD)", link: "/docs/guides/project-files/psd" },
          ],
        },
        { text: "Keyboard shortcuts", link: "/docs/guides/shortcuts/" },
      ],
    },
    {
      text: "Frequently Asked Questions",
      items: [
        { text: "General", link: "/docs/faq/general" },
        { text: "Installation", link: "/docs/faq/install" },
        { text: "Technical", link: "/docs/faq/technical" },
      ],
    },
  ],
};

export default sidebar;
