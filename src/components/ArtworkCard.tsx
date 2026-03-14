"use client";

import { forwardRef, useState } from "react";
import { ArtworkAnalysis } from "@/app/api/analyze/route";

interface ArtworkCardProps {
  analysis: ArtworkAnalysis;
  imageUrl: string;
  isDownloading?: boolean;
}

const CopyButton = ({ text, isHidden }: { text: string; isHidden: boolean }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (isHidden) return null;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 ${
        copied
          ? "text-green-600 bg-green-50"
          : "text-gray-400 hover:text-gray-600 hover:bg-gray-200"
      }`}
      title="Copy to clipboard"
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-xs font-medium">Copied</span>
        </>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      )}
    </button>
  );
};

const ArtworkCard = forwardRef<HTMLDivElement, ArtworkCardProps>(
  ({ analysis, imageUrl, isDownloading = false }, ref) => {
    return (
      <div
        ref={ref}
        data-card="true"
        className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200"
      >
        {/* Image Section */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={imageUrl}
            alt={analysis.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Title & Artist */}
          <div>
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-2xl md:text-3xl font-bold text-black mb-1">
                {analysis.title}
              </h1>
              <CopyButton text={analysis.title} isHidden={isDownloading} />
            </div>
            <p className="text-gray-600 font-medium">
              by <span className="text-black font-semibold">{analysis.artist}</span>
            </p>
          </div>

          {/* Style & Price Row */}
          <div className="flex flex-wrap gap-4 justify-between items-start">
            <div>
              <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Artist Style Guess</h3>
              <span className="px-3 py-1 bg-gray-100 text-black rounded-full text-sm font-medium border border-gray-300">
                {analysis.style}
              </span>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Estimated Value</p>
              <p className="text-lg font-semibold text-black" style={{ fontFamily: 'var(--font-poppins)' }}>{analysis.priceRange}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs uppercase tracking-wider text-gray-500">Description</h3>
              <CopyButton text={analysis.description} isHidden={isDownloading} />
            </div>
            <p className="text-gray-700 leading-relaxed">{analysis.description}</p>
          </div>

          {/* Themes */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Themes</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.themes.map((theme, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm border border-gray-200 hover:bg-gray-200 transition-colors"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>

          {/* Instagram Caption */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span className="text-gray-600 font-medium text-sm">Instagram Caption</span>
              </div>
              <CopyButton text={analysis.instagramCaption} isHidden={isDownloading} />
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">{analysis.instagramCaption}</p>
          </div>

          {/* Alternate Titles */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Alternate Titles</h3>
            <div className="grid grid-cols-1 gap-2">
              {analysis.alternateTitles.map((title, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 text-sm font-mono">{index + 1}.</span>
                    <span className="text-gray-700 text-sm">{title}</span>
                  </div>
                  <CopyButton text={title} isHidden={isDownloading} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }
);

ArtworkCard.displayName = "ArtworkCard";

export default ArtworkCard;
