import React from 'react';
import { Image as ImageIcon, MousePointerClick } from 'lucide-react';

interface EditorProps {
  image: string | null;
  originalImage: string | null;
  isProcessing: boolean;
}

export const Editor: React.FC<EditorProps> = ({ image, originalImage, isProcessing }) => {
  if (!image) {
    return (
      <div className="flex-1 bg-slate-900 flex flex-col items-center justify-center text-slate-600 p-8 border-2 border-dashed border-slate-700 m-4 rounded-lg select-none">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-500">
          <ImageIcon size={32} />
        </div>
        <p className="text-xl font-medium text-slate-300">No Image Loaded</p>
        <p className="text-sm mt-2 max-w-xs text-center">Drag and drop an image here, or click the "Open" button in the toolbar to start editing.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-900 overflow-auto p-4 flex items-center justify-center relative w-full h-full">
      {/* Checkerboard background for transparency */}
      <div 
        className="relative shadow-2xl rounded-sm overflow-hidden border border-slate-700 bg-[#0f172a]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #1e293b 25%, transparent 25%),
            linear-gradient(-45deg, #1e293b 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #1e293b 75%),
            linear-gradient(-45deg, transparent 75%, #1e293b 75%)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        }}
      >
        <img 
          src={image} 
          alt="Edited workspace" 
          className={`max-w-full max-h-[70vh] object-contain transition-all duration-300 ${isProcessing ? 'opacity-40 blur-sm scale-[0.99]' : 'opacity-100 scale-100'}`}
        />
        
        {isProcessing && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="bg-slate-900/80 text-white px-6 py-3 rounded-lg backdrop-blur-md flex flex-col items-center gap-3 border border-slate-600 shadow-2xl">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="font-medium animate-pulse">Gemini is thinking...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};