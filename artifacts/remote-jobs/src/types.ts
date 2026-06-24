export type Source = "remoteok" | "remotive";
export type ExperienceLevel = "entry" | "mid" | "senior";
export type Theme = "light" | "dark" | "midnight";
export type TimeFilter = "24h" | "36h" | "48h" | "7d" | "all";
export type SortOption = "newest" | "oldest" | "salary-high" | "salary-low";

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string | null;
  salary: string | null;
  tags: string[];
  url: string;
  postedAt: Date;
  description: string;
  source: Source;
  locationRestricted: boolean;
  experienceLevel: ExperienceLevel;
  category: string;
}

export interface FilterState {
  search: string;
  experienceLevel: ExperienceLevel | "any";
  salary: "any" | "0-50k" | "50k-100k" | "100k+" | "listed";
  category: string;
  timeFilter: TimeFilter;
  sort: SortOption;
}
