import React from 'react';
import { Sparkles, SendHorizontal } from 'lucide-react';

interface PromptPanelProps {
  prompt: string;
  setPrompt: (value: string) => void;
  onSubmit: () => void;
  isProcessing: boolean;
  disabled: boolean;
}

export const PromptPanel: React.FC<PromptPanelProps> = ({ 
  prompt, 
  setPrompt, 
  onSubmit, 
  isProcessing,
  disabled 
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && prompt.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <div className="bg-slate-800 p-4 border-t border-slate-700 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
        <Sparkles size={16} className="text-yellow-500" />
        <span>AI Instructions</span>
      </div>
      
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? "Open an image to start editing..." : "Describe how to change the image (e.g., 'Make it look like a pencil sketch', 'Add a neon glow', 'Remove the background')..."}
            disabled={disabled || isProcessing}
            className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div className="absolute bottom-2 right-2 text-xs text-slate-600">
            Gemini 2.5 Flash
          </div>
        </div>
        
        <button
          onClick={onSubmit}
          disabled={disabled || isProcessing || !prompt.trim()}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 rounded-md flex flex-col items-center justify-center gap-1 min-w-[80px] disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-blue-700 shadow-sm"
        >
          <SendHorizontal size={20} />
          <span className="text-xs font-bold">RUN</span>
        </button>
      </div>
    </div>
  );
};
