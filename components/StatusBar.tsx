import React from 'react';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

interface StatusBarProps {
  isProcessing: boolean;
  error: string | null;
  message?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isProcessing, error, message }) => {
  return (
    <div className="bg-slate-800 border-t border-slate-700 h-8 flex items-center px-4 text-xs select-none">
      {isProcessing && (
        <div className="flex items-center gap-2 text-blue-400">
          <Loader2 size={12} className="animate-spin" />
          <span>Processing with Gemini Nano...</span>
        </div>
      )}
      
      {!isProcessing && error && (
        <div className="flex items-center gap-2 text-red-400">
          <AlertCircle size={12} />
          <span className="truncate max-w-[500px]" title={error}>{error}</span>
        </div>
      )}

      {!isProcessing && !error && message && (
        <div className="flex items-center gap-2 text-slate-400">
          <CheckCircle2 size={12} />
          <span>{message}</span>
        </div>
      )}

      {!isProcessing && !error && !message && (
        <span className="text-slate-500">Ready</span>
      )}

      <div className="flex-1" />
      <div className="text-slate-600">
        v1.0.0 | Nano Banana
      </div>
    </div>
  );
};
