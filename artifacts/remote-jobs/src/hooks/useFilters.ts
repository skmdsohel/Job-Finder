import { useMemo } from "react";
import { Job, FilterState } from "../types";
import { parseSalaryNumbers } from "../lib/job-utils";

export function useFilters(jobs: Job[], filters: FilterState) {
  return useMemo(() => {
    const now = new Date().getTime();

    let filtered = jobs.filter(job => {
      // Time Filter
      if (filters.timeFilter !== "all") {
        const diffHours = (now - job.postedAt.getTime()) / (1000 * 60 * 60);
        if (filters.timeFilter === "24h" && diffHours > 24) return false;
        if (filters.timeFilter === "36h" && diffHours > 36) return false;
        if (filters.timeFilter === "48h" && diffHours > 48) return false;
        if (filters.timeFilter === "7d" && diffHours > 168) return false;
      }

      // Search
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const matchesSearch = 
          job.title.toLowerCase().includes(q) || 
          job.company.toLowerCase().includes(q) ||
          job.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesSearch) return false;
      }

      // Experience
      if (filters.experienceLevel !== "any" && job.experienceLevel !== filters.experienceLevel) {
        return false;
      }

      // Category
      if (filters.category !== "all" && job.category !== filters.category) {
        return false;
      }

      // Salary
      if (filters.salary !== "any") {
        if (!job.salary) return false;
        if (filters.salary === "listed") return true;

        const nums = parseSalaryNumbers(job.salary);
        if (nums.length === 0) return false;
        const maxSal = Math.max(...nums);

        if (filters.salary === "0-50k" && maxSal > 50000) return false;
        if (filters.salary === "50k-100k" && (maxSal < 50000 || maxSal > 100000)) return false;
        if (filters.salary === "100k+" && maxSal < 100000) return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      if (filters.sort === "oldest") return a.postedAt.getTime() - b.postedAt.getTime();
      
      if (filters.sort === "salary-high" || filters.sort === "salary-low") {
        const aNums = parseSalaryNumbers(a.salary);
        const bNums = parseSalaryNumbers(b.salary);
        const aMax = aNums.length ? Math.max(...aNums) : 0;
        const bMax = bNums.length ? Math.max(...bNums) : 0;
        
        if (aMax !== bMax) {
          return filters.sort === "salary-high" ? bMax - aMax : aMax - bMax;
        }
      }

      // default newest
      return b.postedAt.getTime() - a.postedAt.getTime();
    });

    return filtered;
  }, [jobs, filters]);
}
