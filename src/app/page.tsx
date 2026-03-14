"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { toPng } from "html-to-image";
import Header from "@/components/Header";
import UploadSection from "@/components/UploadSection";
import ArtistInput from "@/components/ArtistInput";
import ErrorMessage from "@/components/ErrorMessage";
import ActionButtons from "@/components/ActionButtons";
import CardPreview from "@/components/CardPreview";
import HistoryPanel from "@/components/HistoryPanel";
import { ArtworkAnalysis } from "@/app/api/analyze/route";
import { HistoryItem, getHistory, saveToHistory } from "@/lib/history";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [artistName, setArtistName] = useState("");
  const [analysis, setAnalysis] = useState<ArtworkAnalysis | null>(null);
  const [cardImageUrl, setCardImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => setHistory(getHistory()), []);

  const refreshHistory = useCallback(() => setHistory(getHistory()), []);

  const handleAnalyze = async () => {
    if (!selectedImage) return setError("Please upload an artwork image");
    if (!artistName.trim()) return setError("Please enter the artist's name");

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: selectedImage, artistName: artistName.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to analyze artwork");

      setAnalysis(data);
      setCardImageUrl(selectedImage);
      saveToHistory(selectedImage, data);
      refreshHistory();
      setSelectedImage(null);
      setArtistName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectFromHistory = (imageUrl: string, historyAnalysis: ArtworkAnalysis) => {
    setSelectedImage(imageUrl);
    setArtistName(historyAnalysis.artist);
    setAnalysis(historyAnalysis);
    setCardImageUrl(imageUrl);
    setError(null);
  };

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || !analysis) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, { quality: 1.0, pixelRatio: 2, backgroundColor: "#ffffff" });
      const link = document.createElement("a");
      link.download = `${analysis.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_card.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setError("Failed to download card. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }, [analysis]);

  const handleReset = () => {
    setSelectedImage(null);
    setArtistName("");
    setAnalysis(null);
    setCardImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header hasHistory={history.length > 0} onOpenHistory={() => setIsHistoryOpen(true)} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <UploadSection selectedImage={selectedImage} onImageSelect={setSelectedImage} />
            <ArtistInput value={artistName} onChange={setArtistName} />
            {error && <ErrorMessage message={error} />}
            <ActionButtons
              isLoading={isLoading}
              canGenerate={!!selectedImage && !!artistName.trim()}
              showReset={!!selectedImage || !!analysis}
              onGenerate={handleAnalyze}
              onReset={handleReset}
            />
          </div>

          <div className="space-y-6">
            <CardPreview
              ref={cardRef}
              isLoading={isLoading}
              isDownloading={isDownloading}
              analysis={analysis}
              cardImageUrl={cardImageUrl}
              onDownload={handleDownload}
            />
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">  © AI Artwork Card Generator. All rights reserved.</p>
        </footer>
      </main>

      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectItem={handleSelectFromHistory}
        onHistoryChange={refreshHistory}
      />
    </div>
  );
}
