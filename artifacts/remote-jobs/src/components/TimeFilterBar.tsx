import { Job, FilterState, TimeFilter, SortOption } from "../types";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, ArrowUpDown } from "lucide-react";

interface TimeFilterBarProps {
  jobs: Job[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export function TimeFilterBar({ jobs, filters, setFilters }: TimeFilterBarProps) {
  const now = new Date().getTime();
  
  // Count jobs per time filter BEFORE other filters are applied (except time filter itself is a filter)
  // Actually, usually you show counts of how many jobs match that time frame regardless of other filters, 
  // or how many match current filters. Let's just show total available in those time frames.
  const counts = {
    "24h": 0,
    "36h": 0,
    "48h": 0,
    "7d": 0,
    "all": jobs.length
  };

  jobs.forEach(job => {
    const diffHours = (now - job.postedAt.getTime()) / (1000 * 60 * 60);
    if (diffHours <= 24) counts["24h"]++;
    if (diffHours <= 36) counts["36h"]++;
    if (diffHours <= 48) counts["48h"]++;
    if (diffHours <= 168) counts["7d"]++;
  });

  return (
    <div className="bg-card border-b">
      <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 max-w-full hide-scrollbar">
          <Clock className="h-4 w-4 text-muted-foreground mr-1 shrink-0" />
          <ToggleGroup 
            type="single" 
            value={filters.timeFilter} 
            onValueChange={(v) => v && setFilters(f => ({ ...f, timeFilter: v as TimeFilter }))}
            className="justify-start"
          >
            <ToggleGroupItem value="24h" className="rounded-full px-4 text-xs font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              24H <span className="ml-1.5 opacity-60">({counts["24h"]})</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="36h" className="rounded-full px-4 text-xs font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              36H <span className="ml-1.5 opacity-60">({counts["36h"]})</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="48h" className="rounded-full px-4 text-xs font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              48H <span className="ml-1.5 opacity-60">({counts["48h"]})</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="7d" className="rounded-full px-4 text-xs font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              7 Days <span className="ml-1.5 opacity-60">({counts["7d"]})</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="all" className="rounded-full px-4 text-xs font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              All <span className="ml-1.5 opacity-60">({counts["all"]})</span>
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
          <Select 
            value={filters.sort} 
            onValueChange={(v) => setFilters(f => ({ ...f, sort: v as SortOption }))}
          >
            <SelectTrigger className="w-[160px] h-9 text-xs font-medium" data-testid="sort-dropdown">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="salary-high">Salary: High to Low</SelectItem>
              <SelectItem value="salary-low">Salary: Low to High</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </div>
    </div>
  );
}
