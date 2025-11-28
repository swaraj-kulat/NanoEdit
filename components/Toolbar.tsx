import React from 'react';
import { Upload, RotateCcw, RotateCw, Download, Trash2, Undo2, Redo2 } from 'lucide-react';

interface ToolbarProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  onDownload: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  hasImage: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onUpload,
  onReset,
  onDownload,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  hasImage
}) => {
  return (
    <div className="bg-slate-800 border-b border-slate-700 p-2 flex items-center gap-2 shadow-sm">
      <div className="relative group">
        <label
          htmlFor="file-upload"
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-sm font-medium cursor-pointer transition-colors border border-slate-600"
          title="Open Image"
        >
          <Upload size={16} />
          <span>Open</span>
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={onUpload}
          className="hidden"
        />
      </div>

      <div className="w-px h-6 bg-slate-700 mx-2" />

      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Undo"
      >
        <Undo2 size={18} />
      </button>

      <button
        onClick={onRedo}
        disabled={!canRedo}
        className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Redo"
      >
        <Redo2 size={18} />
      </button>

      <div className="w-px h-6 bg-slate-700 mx-2" />

      <button
        onClick={onReset}
        disabled={!hasImage}
        className="p-1.5 text-slate-300 hover:text-red-400 hover:bg-slate-700 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        title="Reset to Original"
      >
        <RotateCcw size={18} />
      </button>

      <div className="flex-1" />

      <button
        onClick={onDownload}
        disabled={!hasImage}
        className="flex items-center gap-2 px-3 py-1.5 bg-blue-700 hover:bg-blue-600 text-white rounded text-sm font-medium cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        title="Download Image"
      >
        <Download size={16} />
        <span>Save</span>
      </button>
    </div>
  );
};
