import type { Dictionary } from "@/shared/i18n";
import type { IconName } from "@/shared/ui";

export const siteConfig = {
  // Set to the InfinityFree subdomain on deploy (TODO Iteration 2); used for canonical/hreflang URLs.
  url: "https://TODO_CONTENT.example.com",
};

/** Header order. */
export const navItems = ["home", "education", "experience", "projects", "beyond", "plans", "contact"] as const satisfies readonly (keyof Dictionary["nav"])[];

export const contacts = {
  email: "lnikbzr@gmail.com",
  telegram: "https://t.me/gimglnl",
  github: "https://github.com/bzrcerk",
};

/** Skill name + icon from the shared Icon map. */
export const skills: readonly { name: string; icon: IconName }[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "React", icon: "react" },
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
  { name: "OOP", icon: "oop" },
  { name: "SOLID", icon: "solid" },
  { name: "Design patterns", icon: "patterns" },
  { name: "JWT", icon: "jwt" },
  { name: "REST API", icon: "api" },
];
