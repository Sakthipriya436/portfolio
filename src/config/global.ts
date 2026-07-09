export const globalConfig = {
  site: {
    name: "SAKTHIPRIYA | Full Stack Developer",
    author: "SAKTHIPRIYA",
    description: "Full Stack Developer skilled in crafting seamless frontend and backend experiences.",
    url: "/"
  },
  navigation: {
    aria: "Main Navigation",
    items: [
      {
        title: "Home",
        href: "/"
      },
      {
        title: "Projects",
        href: "/projects"
      },
      {
        title: "About",
        href: "/about"
      },
      {
        title: "Contact",
        href: "/contact"
      }
    ]
  },
  footer: {
    aria: "Footer Navigation",
    copyright: "© 2025 SAKTHIPRIYA. All rights reserved",
    social: {
      twitter: "#",
      github: "#",
      email: "sakthipriyav436@gmail.com"
    }
  }
} as const;