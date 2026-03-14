"use client";

interface ArtistInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ArtistInput({ value, onChange }: ArtistInputProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
          2
        </span>
        Artist Information
      </h2>
      <div>
        <label htmlFor="artistName" className="block text-sm text-gray-600 mb-2">
          Artist Name
        </label>
        <input
          type="text"
          id="artistName"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter the artist's name"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black transition-all"
        />
      </div>
    </div>
  );
}
