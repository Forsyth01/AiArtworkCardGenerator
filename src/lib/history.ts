import { ArtworkAnalysis } from "@/app/api/analyze/route";

export interface HistoryItem {
  id: string;
  imageUrl: string;
  analysis: ArtworkAnalysis;
  createdAt: number;
}

const HISTORY_KEY = "artwork-card-history";
const MAX_HISTORY_ITEMS = 5; // Reduced to prevent localStorage quota issues with base64 images

export function getHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(HISTORY_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveToHistory(imageUrl: string, analysis: ArtworkAnalysis): HistoryItem | null {
  const history = getHistory();

  const newItem: HistoryItem = {
    id: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
    imageUrl,
    analysis,
    createdAt: Date.now(),
  };

  // Add to beginning of array
  let updatedHistory = [newItem, ...history].slice(0, MAX_HISTORY_ITEMS);

  // Try to save, progressively removing old items if quota exceeded
  for (let maxItems = MAX_HISTORY_ITEMS; maxItems >= 1; maxItems--) {
    try {
      const historyToSave = updatedHistory.slice(0, maxItems);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historyToSave));
      return newItem;
    } catch {
      // Quota exceeded, try with fewer items
      updatedHistory = updatedHistory.slice(0, maxItems - 1);
    }
  }

  // If even a single item doesn't fit, clear history and try once more
  try {
    localStorage.removeItem(HISTORY_KEY);
    localStorage.setItem(HISTORY_KEY, JSON.stringify([newItem]));
    return newItem;
  } catch {
    // Cannot save at all, return null but don't throw
    console.warn("Unable to save to history: localStorage quota exceeded");
    return null;
  }
}

export function deleteFromHistory(id: string): void {
  const history = getHistory();
  const updatedHistory = history.filter((item) => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
