import { Job } from "../types";
import { parseSalaryNumbers } from "../lib/job-utils";

interface StatsBarProps {
  jobs: Job[];
}

export function StatsBar({ jobs }: StatsBarProps) {
  const now = new Date().getTime();
  
  let in24h = 0;
  let in48h = 0;
  let trulyRemote = 0;
  let locRestricted = 0;

  jobs.forEach(job => {
    const diffHours = (now - job.postedAt.getTime()) / (1000 * 60 * 60);
    if (diffHours <= 24) in24h++;
    if (diffHours <= 48) in48h++;
    
    if (job.locationRestricted) locRestricted++;
    else trulyRemote++;
  });

  return (
    <div className="hidden md:flex items-center gap-4 text-sm">
      <div className="flex items-center gap-1.5">
        <span className="font-semibold">{jobs.length}</span>
        <span className="text-muted-foreground">total</span>
      </div>
      <div className="w-px h-4 bg-border"></div>
      <div className="flex items-center gap-1.5">
        <span className="font-semibold text-primary">{in24h}</span>
        <span className="text-muted-foreground">new today</span>
      </div>
      <div className="w-px h-4 bg-border"></div>
      <div className="flex items-center gap-1.5">
        <span className="font-semibold text-green-600 dark:text-green-400">{trulyRemote}</span>
        <span className="text-muted-foreground">truly remote</span>
      </div>
    </div>
  );
}
