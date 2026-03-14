"use client";

interface HeaderProps {
  hasHistory: boolean;
  onOpenHistory: () => void;
}

export default function Header({ hasHistory, onOpenHistory }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center">
              <img src="/logo.png" alt="" className="h-15 w-15 object-cover" />
            </div>
            <div>
              <h1 className="uppercase text-xl font-bold text-black"style={{ fontFamily: 'var(--font-poppins)' }}>AI Artwork Card Generator</h1>
            </div>
          </div>
          <button
            onClick={onOpenHistory}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-200 hover:text-black transition-all"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="hidden sm:inline">History</span>
            {hasHistory && <span className="w-2 h-2 bg-black rounded-full" />}
          </button>
        </div>
      </div>
    </header>
  );
}
