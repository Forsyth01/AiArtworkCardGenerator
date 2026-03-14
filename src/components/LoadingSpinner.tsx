"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Animated spinner */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-gray-200" />
        <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-black animate-spin" />
      </div>

      {/* Loading text */}
      <div className="mt-6 text-center">
        <p className="text-lg font-medium text-black mb-1">Analyzing your artwork...</p>
        <p className="text-sm text-gray-500">examining the image</p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-1 mt-4">
        <div className="w-2 h-2 bg-black rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 bg-black rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 bg-black rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}
