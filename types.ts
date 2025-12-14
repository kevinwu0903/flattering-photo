
export interface PromptStyle {
  id: string;
  label: string;
  prompt: string;
  previewImageUrl: string;
  category: 'classic' | 'creative' | 'male' | 'female' | 'director' | 'sticker';
}
