"use client";

import ImageUpload from "./ImageUpload";

interface UploadSectionProps {
  selectedImage: string | null;
  onImageSelect: (imageData: string) => void;
}

export default function UploadSection({ selectedImage, onImageSelect }: UploadSectionProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
          1
        </span>
        Upload Artwork
      </h2>
      <ImageUpload onImageSelect={onImageSelect} selectedImage={selectedImage} />
    </div>
  );
}
