import { useState, useEffect, useCallback } from "react";
import { Job } from "../types";
import { detectCategory, detectExperienceLevel, isLocationRestricted } from "../lib/job-utils";

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<{ remoteok?: string; remotive?: string }>({});
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setErrors({});
    
    let remoteOkJobs: Job[] = [];
    let remotiveJobs: Job[] = [];
    let remoteOkError: string | undefined;
    let remotiveError: string | undefined;

    try {
      const res = await fetch("https://remoteok.com/api");
      if (!res.ok) throw new Error("Failed to fetch RemoteOK");
      const data = await res.json();
      
      remoteOkJobs = data.slice(1).map((job: any): Job => {
        let postedAt = new Date();
        if (job.date) {
          postedAt = new Date(job.date);
          if (isNaN(postedAt.getTime()) && typeof job.date === 'string') {
             postedAt = new Date(parseInt(job.date) * 1000);
          }
        }
        
        return {
          id: `remoteok-${job.id}`,
          title: job.position,
          company: job.company,
          companyLogo: job.company_logo || null,
          salary: job.salary || null,
          tags: Array.isArray(job.tags) ? job.tags : [],
          url: job.url,
          postedAt,
          description: job.description || "",
          source: "remoteok",
          locationRestricted: isLocationRestricted(job.position, job.description || ""),
          experienceLevel: detectExperienceLevel(job.position, job.description || ""),
          category: detectCategory(job.position)
        };
      });
    } catch (e) {
      remoteOkError = (e as Error).message;
    }

    try {
      const res = await fetch("https://remotive.com/api/remote-jobs");
      if (!res.ok) throw new Error("Failed to fetch Remotive");
      const data = await res.json();
      
      remotiveJobs = (data.jobs || []).map((job: any): Job => {
        return {
          id: `remotive-${job.id}`,
          title: job.title,
          company: job.company_name,
          companyLogo: job.company_logo || null,
          salary: job.salary || null,
          tags: Array.isArray(job.tags) ? job.tags.map((t: any) => typeof t === 'object' ? t.name : t) : [],
          url: job.url,
          postedAt: new Date(job.publication_date),
          description: job.description || "",
          source: "remotive",
          locationRestricted: isLocationRestricted(job.title, job.description || ""),
          experienceLevel: detectExperienceLevel(job.title, job.description || ""),
          category: detectCategory(job.title)
        };
      });
    } catch (e) {
      remotiveError = (e as Error).message;
    }

    const merged = [...remoteOkJobs, ...remotiveJobs];
    const seen = new Set<string>();
    const deduped: Job[] = [];

    for (const job of merged) {
      const key = `${job.title.toLowerCase()}|${job.company.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        deduped.push(job);
      }
    }

    setJobs(deduped.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime()));
    setErrors({ remoteok: remoteOkError, remotive: remotiveError });
    setLastUpdated(new Date());
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchJobs]);

  return { jobs, loading, errors, lastUpdated, refresh: fetchJobs };
}
