import React from 'react';
import { LoadingSpinner, ImageIcon, DownloadIcon, ShareIcon } from './icons';

interface ResultDisplayProps {
  isLoading: boolean;
  imageUrl: string | null;
  activeStyleLabel?: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, imageUrl, activeStyleLabel }) => {
  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    const fileName = `ai-portrait-${activeStyleLabel?.replace(/\s+/g, '-').toLowerCase() || 'generated'}.jpg`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    // The image is a data URL, which cannot be directly shared via a URL parameter
    // with services like Facebook. For a full implementation, the image would need
    // to be uploaded to a server to generate a shareable link.
    // This opens the Facebook share dialog, prompting the user to share a link to this app.
    // The user should download the image first and then manually upload it in the share dialog.
    const appUrl = 'https://aistudio.google.com/'; // A placeholder URL for the app.
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(appUrl)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-[18px] border border-[#d2d2d7] flex-grow flex flex-col p-6">
      <h2 className="text-xl font-semibold text-[#1d1d1f] mb-4 text-center">您的作品</h2>
      <div className="flex-grow bg-[#f5f5f7] rounded-xl flex items-center justify-center relative min-h-[30rem] lg:min-h-0">
        {isLoading && (
          <div className="text-center text-[#6e6e73] p-4">
            <LoadingSpinner className="mx-auto h-10 w-10 text-[#0071e3]" />
            <p className="mt-4 text-lg font-semibold text-[#1d1d1f]">正在生成「{activeStyleLabel}」風格大片...</p>
            <p className="mt-2 text-sm">請稍候，這可能需要一點時間。</p>
          </div>
        )}
        {!isLoading && imageUrl && (
          <img src={imageUrl} alt="Generated result" className="w-full h-full object-contain rounded-lg transition-opacity duration-500 opacity-0 animate-fade-in" style={{ animationFillMode: 'forwards' }} />
        )}
        {!isLoading && !imageUrl && (
          <div className="text-center text-[#6e6e73] p-4">
            <ImageIcon className="mx-auto h-20 w-20" />
            <p className="mt-4 text-lg font-semibold text-[#1d1d1f]">您的時尚大片將會顯示在這裡</p>
            <p className="mt-1 text-sm">上傳照片並選擇風格即可開始。</p>
          </div>
        )}
      </div>
      
      {!isLoading && imageUrl && (
        <div className="mt-6 flex justify-center items-center flex-wrap gap-4">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold py-2 px-5 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-[#0071e3]"
          >
            <DownloadIcon className="w-5 h-5" />
            <span>下載</span>
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#f5f5f7] text-[#1d1d1f] border border-[#d2d2d7] font-semibold py-2 px-5 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-[#0071e3]"
            aria-label="Share generated image"
          >
            <ShareIcon className="w-5 h-5" />
            <span>分享</span>
          </button>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};