import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  previewUrl: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, previewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-[18px] p-6 border border-[#d2d2d7]">
      <h2 className="text-xl font-semibold text-[#1d1d1f] mb-4">1. 上傳您的照片</h2>
      <div
        className="w-full h-64 bg-[#f5f5f7] rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden group"
        onClick={handleAreaClick}
        role="button"
        aria-label="Upload image"
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
        />
        {previewUrl ? (
          <img src={previewUrl} alt="Uploaded preview" className="w-full h-full object-contain" />
        ) : (
          <div className="text-center text-[#6e6e73]">
            <UploadIcon className="mx-auto h-12 w-12 text-[#6e6e73]" />
            <p className="mt-2 font-medium text-[#0071e3]">選擇檔案</p>
            <p className="text-xs mt-1">支持 PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
};