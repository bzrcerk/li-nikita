import type { Dictionary } from "@/shared/i18n";
import type { IconName } from "@/shared/ui";

export const siteConfig = {
  // InfinityFree free subdomain; used for canonical/hreflang URLs.
  url: "https://nikita-dev.page.gd",
};

/** Header order. */
export const navItems = ["home", "education", "experience", "projects", "beyond", "plans", "contact"] as const satisfies readonly (keyof Dictionary["nav"])[];

export const contacts = {
  email: "lnikbzr@gmail.com",
  telegram: "https://t.me/gimglnl",
  github: "https://github.com/bzrcerk",
  instagram: "https://www.instagram.com/bzrgimglnl/",
};

/** Skill name + icon from the shared Icon map. */
export const skills: readonly { name: string; icon: IconName }[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "React", icon: "react" },
  { name: "React Native", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Angular", icon: "angular" },
  { name: "HTML/CSS", icon: "html" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Python", icon: "python" },
  { name: "Django / DRF", icon: "django" },
  { name: "Java", icon: "java" },
  { name: "C++", icon: "cpp" },
  { name: "SQL", icon: "sql" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Git/GitHub", icon: "git" },
  { name: "GitLab CI/CD", icon: "gitlab" },
  { name: "Jira", icon: "jira" },
  { name: "Notion", icon: "notion" },
  { name: "OOP", icon: "oop" },
  { name: "SOLID", icon: "solid" },
  { name: "Design patterns", icon: "patterns" },
  { name: "JWT", icon: "jwt" },
  { name: "REST API", icon: "api" },
];
