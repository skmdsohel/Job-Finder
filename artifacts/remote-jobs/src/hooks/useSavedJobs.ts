import { useState, useEffect } from "react";

export function useSavedJobs() {
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("remotescope-saved-jobs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("remotescope-saved-jobs", JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  const toggleSave = (id: string) => {
    setSavedJobIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const removeSave = (id: string) => {
    setSavedJobIds(prev => prev.filter(x => x !== id));
  };

  return { savedJobIds, toggleSave, removeSave };
}
