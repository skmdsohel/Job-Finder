import { Job } from "../types";
import { JobCard } from "./JobCard";
import { Bookmark } from "lucide-react";

interface SavedJobsTabProps {
  jobs: Job[];
  savedJobIds: string[];
  onToggleSave: (id: string) => void;
}

export function SavedJobsTab({ jobs, savedJobIds, onToggleSave }: SavedJobsTabProps) {
  const savedJobs = jobs.filter(j => savedJobIds.includes(j.id));

  if (savedJobs.length === 0) {
    return (
      <div className="text-center py-20 flex flex-col items-center justify-center">
        <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mb-6">
          <Bookmark className="h-10 w-10 text-muted-foreground opacity-50" />
        </div>
        <h3 className="text-2xl font-bold mb-2">No saved jobs yet</h3>
        <p className="text-muted-foreground max-w-sm">
          Jobs you save will appear here. Build your list of opportunities before applying.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Saved Jobs</h2>
        <p className="text-muted-foreground">You have {savedJobs.length} saved opportunit{savedJobs.length === 1 ? 'y' : 'ies'}.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {savedJobs.map(job => (
          <JobCard 
            key={job.id} 
            job={job} 
            isSaved={true} 
            onToggleSave={onToggleSave}
            removeMode={true} 
          />
        ))}
      </div>
    </div>
  );
}
