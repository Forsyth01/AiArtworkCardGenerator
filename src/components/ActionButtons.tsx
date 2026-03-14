"use client";

interface ActionButtonsProps {
  isLoading: boolean;
  canGenerate: boolean;
  showReset: boolean;
  onGenerate: () => void;
  onReset: () => void;
}

export default function ActionButtons({
  isLoading,
  canGenerate,
  showReset,
  onGenerate,
  onReset,
}: ActionButtonsProps) {
  return (
    <div className="flex gap-3">
      <button
        onClick={onGenerate}
        disabled={isLoading || !canGenerate}
        className="flex-1 px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Analyzing...
          </>
        ) : (
          "Generate Card"
        )}
      </button>

      {showReset && (
        <button
          onClick={onReset}
          disabled={isLoading}
          className="px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      )}
    </div>
  );
}
