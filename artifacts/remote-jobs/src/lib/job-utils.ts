export function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " mins ago";
  return Math.floor(seconds) + " secs ago";
}

export function isLocationRestricted(title: string, description: string): boolean {
  const text = (title + " " + description).toLowerCase();
  const restrictedKeywords = [
    "us only", "us-only", "united states only", "eu only", "uk only",
    "right to work", "must be in", "located in", "based in", "residents of"
  ];
  return restrictedKeywords.some(keyword => text.includes(keyword));
}

export function detectExperienceLevel(title: string, description: string): "entry" | "mid" | "senior" {
  const text = (title + " " + description).toLowerCase();
  
  const entryKeywords = ["junior", "entry", "entry-level", "fresher", "0-2 years", "graduate", "intern", "associate"];
  if (entryKeywords.some(k => text.includes(k))) return "entry";
  
  const seniorKeywords = ["senior", "sr.", "5+ years", "lead", "principal", "staff", "architect"];
  if (seniorKeywords.some(k => text.includes(k))) return "senior";

  return "mid";
}

export function detectCategory(title: string): string {
  const text = title.toLowerCase();
  
  if (/(designer|ux|ui|creative)/.test(text)) return "Design";
  if (/(marketing|growth|seo)/.test(text)) return "Marketing";
  if (/(product manager|pm|product owner)/.test(text)) return "Product";
  if (/(data|ml|machine learning|ai|analytics|scientist)/.test(text)) return "Data & ML";
  if (/(support|customer success|success manager)/.test(text)) return "Customer Support";
  if (/(writer|content|copywriter)/.test(text)) return "Writing & Content";
  if (/(devops|infrastructure|sre|cloud|platform|kubernetes|terraform)/.test(text)) return "DevOps & Infra";
  
  return "Engineering";
}

export function parseSalaryNumbers(salaryString: string | null): number[] {
  if (!salaryString) return [];
  const matches = salaryString.match(/\b\d+(?:,\d+)*(?:\.\d+)?k?\b/gi);
  if (!matches) return [];
  
  return matches.map(m => {
    let num = parseFloat(m.replace(/,/g, '').replace(/k/i, ''));
    if (m.toLowerCase().includes('k')) num *= 1000;
    else if (num < 1000 && num > 0) num *= 1000; // e.g. "80 - 100" meaning 80k - 100k
    return num;
  });
}
