import { Job } from "../types";
import { JobCard } from "./JobCard";
import { SkeletonCard } from "./SkeletonCard";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface JobGridProps {
  jobs: Job[];
  loading: boolean;
  errors: { remoteok?: string; remotive?: string };
  savedJobIds: string[];
  onToggleSave: (id: string) => void;
  onRetry: () => void;
}

export function JobGrid({ jobs, loading, errors, savedJobIds, onToggleSave, onRetry }: JobGridProps) {
  const hasError = !!errors.remoteok || !!errors.remotive;
  const bothFailed = !!errors.remoteok && !!errors.remotive;

  if (bothFailed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl font-bold mb-2">Failed to load jobs</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          We couldn't reach the job APIs. This might be due to ad-blockers, network issues, or the APIs being temporarily down.
        </p>
        <Button onClick={onRetry} className="gap-2">
          <RefreshCw className="h-4 w-4" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      {hasError && !loading && (
        <Alert variant="destructive" className="mb-6 bg-destructive/10">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Partial Load</AlertTitle>
          <AlertDescription className="flex justify-between items-center">
            <span>
              Could not load jobs from: {[errors.remoteok ? 'RemoteOK' : '', errors.remotive ? 'Remotive' : ''].filter(Boolean).join(', ')}
            </span>
            <Button variant="outline" size="sm" onClick={onRetry} className="h-8 border-destructive/30 hover:bg-destructive/20">
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {loading && jobs.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No jobs found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your filters to see more results.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          {jobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              isSaved={savedJobIds.includes(job.id)} 
              onToggleSave={onToggleSave} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
