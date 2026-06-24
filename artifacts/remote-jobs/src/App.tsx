import { useState } from "react";
import { FilterState } from "./types";
import { useJobs } from "./hooks/useJobs";
import { useSavedJobs } from "./hooks/useSavedJobs";
import { useFilters } from "./hooks/useFilters";
import { Header } from "./components/Header";
import { TimeFilterBar } from "./components/TimeFilterBar";
import { FiltersPanel } from "./components/FiltersPanel";
import { JobGrid } from "./components/JobGrid";
import { SavedJobsTab } from "./components/SavedJobsTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function RemoteScopeApp() {
  const { jobs, loading, errors, lastUpdated, refresh } = useJobs();
  const { savedJobIds, toggleSave } = useSavedJobs();
  
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    experienceLevel: "any",
    salary: "any",
    category: "all",
    timeFilter: "48h",
    sort: "newest"
  });

  const filteredJobs = useFilters(jobs, filters);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header 
        jobs={jobs} 
        lastUpdated={lastUpdated} 
        onRefresh={refresh} 
        loading={loading} 
      />

      <main className="flex-1 flex flex-col">
        <Tabs defaultValue="jobs" className="w-full flex-1 flex flex-col">
          <div className="bg-card border-b pt-4 px-4 sm:px-6">
            <div className="container mx-auto">
              <TabsList className="h-10 bg-transparent border-b-0 space-x-6 pb-0 rounded-none w-full justify-start overflow-x-auto overflow-y-hidden">
                <TabsTrigger 
                  value="jobs" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 pb-2 pt-0 h-10 font-semibold"
                >
                  Find Jobs
                </TabsTrigger>
                <TabsTrigger 
                  value="saved" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 pb-2 pt-0 h-10 font-semibold flex items-center gap-2"
                >
                  Saved <span className="bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full text-xs font-bold">{savedJobIds.length}</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <TabsContent value="jobs" className="flex-1 m-0 focus-visible:outline-none">
            <TimeFilterBar jobs={jobs} filters={filters} setFilters={setFilters} />
            
            <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row gap-8 items-start">
              <FiltersPanel filters={filters} setFilters={setFilters} />
              
              <div className="flex-1 w-full min-w-0">
                <JobGrid 
                  jobs={filteredJobs}
                  loading={loading}
                  errors={errors}
                  savedJobIds={savedJobIds}
                  onToggleSave={toggleSave}
                  onRetry={refresh}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="saved" className="flex-1 m-0 p-4 py-8 focus-visible:outline-none bg-muted/30">
            <SavedJobsTab 
              jobs={jobs} 
              savedJobIds={savedJobIds} 
              onToggleSave={toggleSave} 
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default RemoteScopeApp;
