import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { editImage } from './services/geminiService';
import { PROMPTS } from './constants';
import type { PromptStyle } from './types';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<{ file: File; previewUrl: string } | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeStyleId, setActiveStyleId] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedImage({ file, previewUrl: URL.createObjectURL(file) });
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleStyleSelect = useCallback(async (style: PromptStyle) => {
    if (!uploadedImage) {
      setError("請先上傳一張圖片。");
      return;
    }

    setIsLoading(true);
    setGeneratedImageUrl(null);
    setError(null);
    setActiveStyleId(style.id);

    try {
      const resultBase64 = await editImage(uploadedImage.file, style.prompt);
      if (resultBase64) {
        setGeneratedImageUrl(`data:image/jpeg;base64,${resultBase64}`);
      } else {
        setError("無法生成圖片，模型未返回有效的圖片數據。");
      }
    } catch (e) {
      console.error(e);
      setError("生成圖片時發生錯誤，請稍後再試。");
    } finally {
      setIsLoading(false);
      setActiveStyleId(null);
    }
  }, [uploadedImage]);

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] font-sans">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f]">
            照騙生成器
          </h1>
          <p className="text-[#1d1d1f] font-medium mt-3 text-xl tracking-wide">
            此生成器產出 必屬照騙
          </p>
          <p className="text-[#6e6e73] mt-2 text-lg max-w-2xl mx-auto">
            上傳您的照片，選擇一種藝術風格，讓 AI 為您打造一張完美的「照騙」。
          </p>
        </header>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg text-center max-w-2xl mx-auto" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-6">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            <ImageUploader onImageUpload={handleImageUpload} previewUrl={uploadedImage?.previewUrl ?? null} />
            <StyleSelector 
              onStyleSelect={handleStyleSelect} 
              isDisabled={isLoading || !uploadedImage}
              activeStyleId={activeStyleId} 
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col">
            <ResultDisplay
              isLoading={isLoading}
              imageUrl={generatedImageUrl}
              activeStyleLabel={PROMPTS.find(p => p.id === activeStyleId)?.label}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;