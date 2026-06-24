import { ThemeSwitcher } from "./ThemeSwitcher";
import { StatsBar } from "./StatsBar";
import { Job } from "../types";
import { Button } from "@/components/ui/button";
import { RefreshCw, Briefcase } from "lucide-react";
import { timeAgo } from "../lib/job-utils";

interface HeaderProps {
  jobs: Job[];
  lastUpdated: Date;
  onRefresh: () => void;
  loading: boolean;
}

export function Header({ jobs, lastUpdated, onRefresh, loading }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Briefcase className="w-5 h-5" />
          </div>
          RemoteScope
        </div>

        <div className="flex-1 flex justify-center">
          <StatsBar jobs={jobs} />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end text-xs text-muted-foreground">
            <span>Last updated</span>
            <span className="font-medium text-foreground">{timeAgo(lastUpdated)}</span>
          </div>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={onRefresh} 
            disabled={loading}
            className={loading ? "animate-spin" : ""}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
