
import React, { useState, useMemo } from 'react';
import { PROMPTS } from '../constants';
import type { PromptStyle } from '../types';
import { LoadingSpinner } from './icons';

interface StyleSelectorProps {
  onStyleSelect: (style: PromptStyle) => void;
  isDisabled: boolean;
  activeStyleId: string | null;
}

const CATEGORIES = [
  { id: 'classic', label: '經典肖像' },
  { id: 'sticker', label: 'Line 貼圖' },
  { id: 'director', label: '大師風格' },
  { id: 'female', label: '女士專屬' },
  { id: 'male', label: '男士專屬' },
  { id: 'creative', label: '藝術創意' },
];

export const StyleSelector: React.FC<StyleSelectorProps> = ({ onStyleSelect, isDisabled, activeStyleId }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('classic');

  const filteredStyles = useMemo(() => {
    return PROMPTS.filter(style => style.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-white rounded-[18px] p-6 border border-[#d2d2d7]">
      <h2 className="text-xl font-semibold text-[#1d1d1f] mb-4">2. 選擇一種風格</h2>
      
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-[#f5f5f7] pb-2">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200
              ${selectedCategory === category.id 
                ? 'bg-[#1d1d1f] text-white' 
                : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5e5]'
              }
            `}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Style Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {filteredStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleSelect(style)}
            disabled={isDisabled}
            className={`
              flex flex-col items-center justify-center h-24
              rounded-xl p-2 text-center text-sm font-semibold
              transition-all duration-200 ease-in-out
              border relative overflow-hidden
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0071e3]
              ${isDisabled && style.id !== activeStyleId
                ? 'bg-[#f5f5f7] border-[#d2d2d7] text-gray-400 cursor-not-allowed'
                : activeStyleId === style.id
                ? 'bg-white border-[#0071e3] border-2 text-[#0071e3]'
                : 'bg-white border-[#d2d2d7] text-[#1d1d1f] hover:border-[#858585] hover:shadow-sm'
              }
            `}
            aria-live="polite"
            aria-pressed={activeStyleId === style.id}
          >
            {activeStyleId === style.id ? (
              <div className="flex flex-col items-center justify-center h-full">
                <LoadingSpinner className="w-6 h-6 text-[#0071e3] mb-1" />
                <span className="text-xs">處理中</span>
              </div>
            ) : (
              <span className="z-10">{style.label}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
