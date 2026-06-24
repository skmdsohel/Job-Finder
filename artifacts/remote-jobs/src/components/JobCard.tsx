import { useState } from "react";
import { Job } from "../types";
import { timeAgo } from "../lib/job-utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, ExternalLink, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  removeMode?: boolean;
}

function stringToColor(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
  return '#' + '00000'.substring(0, 6 - c.length) + c;
}

export function JobCard({ job, isSaved, onToggleSave, removeMode = false }: JobCardProps) {
  const isNew = (new Date().getTime() - job.postedAt.getTime()) < 6 * 60 * 60 * 1000;
  const avatarColor = stringToColor(job.company);

  return (
    <Card className="w-full transition-all duration-200 hover:shadow-md hover:-translate-y-1 group" data-testid={`job-card-${job.id}`}>
      <CardContent className="p-5 flex flex-col gap-4">
        <div className="flex justify-between items-start gap-3">
          <div className="flex gap-4 items-start">
            <Avatar className="h-12 w-12 rounded-md border bg-white">
              {job.companyLogo ? (
                <AvatarImage src={job.companyLogo} alt={job.company} className="object-contain p-1" />
              ) : null}
              <AvatarFallback 
                className="rounded-md text-white font-semibold"
                style={{ backgroundColor: avatarColor }}
              >
                {job.company.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                {isNew && <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-[10px] px-1.5 py-0">NEW</Badge>}
              </div>
              <p className="text-muted-foreground text-sm font-medium mt-0.5">{job.company}</p>
            </div>
          </div>
          <div className="text-xs text-muted-foreground whitespace-nowrap text-right shrink-0">
            {timeAgo(job.postedAt)}
          </div>
        </div>

        <div className="text-sm font-medium">
          {job.salary ? (
            <span className="text-foreground">{job.salary}</span>
          ) : (
            <span className="text-muted-foreground italic">Salary not listed</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {job.tags.slice(0, 5).map((tag, i) => (
            <Badge key={i} variant="secondary" className="bg-secondary/50 font-normal text-xs">
              {tag}
            </Badge>
          ))}
          {job.tags.length > 5 && (
            <Badge variant="secondary" className="bg-secondary/50 font-normal text-xs">
              +{job.tags.length - 5} more
            </Badge>
          )}
        </div>

        <div className="flex justify-between items-center mt-2 pt-4 border-t border-border/50">
          <div className="flex flex-col sm:flex-row gap-2">
            {job.locationRestricted ? (
              <Badge variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20 font-medium flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Location Restricted
              </Badge>
            ) : (
              <Badge variant="default" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Truly Remote
              </Badge>
            )}
            <Badge variant="outline" className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">
              {job.source}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            {removeMode ? (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => onToggleSave(job.id)}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                Remove
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onToggleSave(job.id)}
                className={isSaved ? "text-primary hover:text-primary/80" : "text-muted-foreground"}
                data-testid={`bookmark-${job.id}`}
              >
                {isSaved ? <BookmarkCheck className="h-5 w-5 fill-current" /> : <Bookmark className="h-5 w-5" />}
              </Button>
            )}
            <Button asChild size="sm" className="gap-1.5" data-testid={`apply-${job.id}`}>
              <a href={job.url} target="_blank" rel="noopener noreferrer">
                Apply <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
