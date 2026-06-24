import { FilterState, ExperienceLevel } from "../types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FiltersPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const CATEGORIES = [
  "Engineering", "Design", "Marketing", "Product", 
  "Data & ML", "Customer Support", "Writing & Content", "DevOps & Infra"
];

export function FiltersPanel({ filters, setFilters }: FiltersPanelProps) {
  
  const hasActiveFilters = 
    filters.search !== "" || 
    filters.experienceLevel !== "any" || 
    filters.salary !== "any" || 
    filters.category !== "all";

  const clearFilters = () => {
    setFilters(f => ({
      ...f,
      search: "",
      experienceLevel: "any",
      salary: "any",
      category: "all"
    }));
  };

  return (
    <div className="w-full sm:w-[260px] shrink-0 space-y-6">
      
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">Filters</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 text-xs text-muted-foreground hover:text-foreground">
            Clear all
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              id="search"
              type="search"
              placeholder="Title, company, tags..." 
              className="pl-9"
              value={filters.search}
              onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
              data-testid="filter-search"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <Label className="font-semibold">Category</Label>
          <Select 
            value={filters.category} 
            onValueChange={(v) => setFilters(f => ({ ...f, category: v }))}
          >
            <SelectTrigger data-testid="filter-category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3 pt-2">
          <Label className="font-semibold">Experience Level</Label>
          <RadioGroup 
            value={filters.experienceLevel} 
            onValueChange={(v) => setFilters(f => ({ ...f, experienceLevel: v as ExperienceLevel | "any" }))}
            className="gap-2.5"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="any" id="exp-any" />
              <Label htmlFor="exp-any" className="font-normal cursor-pointer">Any Experience</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="entry" id="exp-entry" />
              <Label htmlFor="exp-entry" className="font-normal cursor-pointer">Entry Level</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="mid" id="exp-mid" />
              <Label htmlFor="exp-mid" className="font-normal cursor-pointer">Mid Level</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="senior" id="exp-senior" />
              <Label htmlFor="exp-senior" className="font-normal cursor-pointer">Senior</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-3 pt-2">
          <Label className="font-semibold">Salary</Label>
          <RadioGroup 
            value={filters.salary} 
            onValueChange={(v) => setFilters(f => ({ ...f, salary: v as any }))}
            className="gap-2.5"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="any" id="sal-any" />
              <Label htmlFor="sal-any" className="font-normal cursor-pointer">Any Salary</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="listed" id="sal-listed" />
              <Label htmlFor="sal-listed" className="font-normal cursor-pointer">Has Salary Listed</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="0-50k" id="sal-1" />
              <Label htmlFor="sal-1" className="font-normal cursor-pointer">$0 - $50k</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="50k-100k" id="sal-2" />
              <Label htmlFor="sal-2" className="font-normal cursor-pointer">$50k - $100k</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="100k+" id="sal-3" />
              <Label htmlFor="sal-3" className="font-normal cursor-pointer">$100k+</Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
