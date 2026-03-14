"use client";

import { forwardRef } from "react";
import ArtworkCard from "./ArtworkCard";
import LoadingSpinner from "./LoadingSpinner";
import { ArtworkAnalysis } from "@/app/api/analyze/route";

interface CardPreviewProps {
  isLoading: boolean;
  isDownloading: boolean;
  analysis: ArtworkAnalysis | null;
  cardImageUrl: string | null;
  onDownload: () => void;
}

const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(
  ({ isLoading, isDownloading, analysis, cardImageUrl, onDownload }, ref) => {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 min-h-[400px] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-black flex items-center gap-2 ">
            <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
              3
            </span>
            Generated Card
          </h2>
          {analysis && (
            <button
              onClick={onDownload}
              disabled={isDownloading}
              className="px-4 py-2 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-all flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Downloading...
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span className="hidden sm:flex">Download PNG</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex-1 flex items-center justify-center">
          {isLoading ? (
            <LoadingSpinner />
          ) : analysis && cardImageUrl ? (
            <ArtworkCard ref={ref} analysis={analysis} imageUrl={cardImageUrl} isDownloading={isDownloading} />
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <p className="text-gray-600 mb-2">No card generated yet</p>
              <p className="text-gray-400 text-sm">
                Upload an artwork and enter the artist name to get started
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
);

CardPreview.displayName = "CardPreview";

export default CardPreview;
