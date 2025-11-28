import React, { useState, useCallback, useEffect } from 'react';
import { Toolbar } from './components/Toolbar';
import { StatusBar } from './components/StatusBar';
import { Editor } from './components/Editor';
import { PromptPanel } from './components/PromptPanel';
import { editImageWithGemini } from './services/geminiService';
import { AppState, ImageHistoryItem } from './types';

// Simple UUID generator fallback
const generateId = () => window.crypto?.randomUUID ? window.crypto.randomUUID() : Math.random().toString(36).substring(2);

const MAX_HISTORY = 10;

export default function App() {
  const [state, setState] = useState<AppState>({
    originalImage: null,
    currentImage: null,
    history: [],
    historyIndex: -1,
    isProcessing: false,
    prompt: '',
    error: null,
  });

  const [isDragging, setIsDragging] = useState(false);

  const loadBase64Image = useCallback((base64: string, name: string = 'Image') => {
    setState(prev => ({
      ...prev,
      originalImage: base64,
      currentImage: base64,
      history: [{
        id: generateId(),
        data: base64,
        prompt: `Loaded ${name}`,
        timestamp: Date.now()
      }],
      historyIndex: 0,
      error: null,
      prompt: ''
    }));
  }, []);

  const handleUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      loadBase64Image(base64, file.name);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }, [loadBase64Image]);

  const handleReset = useCallback(() => {
    if (!state.originalImage) return;
    
    const newItem: ImageHistoryItem = {
      id: generateId(),
      data: state.originalImage,
      prompt: 'Reset to Original',
      timestamp: Date.now()
    };

    setState(prev => {
        const newHistory = [...prev.history.slice(0, prev.historyIndex + 1), newItem].slice(-MAX_HISTORY);
        return {
            ...prev,
            currentImage: prev.originalImage,
            history: newHistory,
            historyIndex: newHistory.length - 1,
            error: null
        };
    });
  }, [state.originalImage, state.history, state.historyIndex]);

  const handleGenerate = useCallback(async () => {
    if (!state.currentImage || !state.prompt.trim() || state.isProcessing) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));

    try {
      const newImageBase64 = await editImageWithGemini(state.currentImage, state.prompt);

      setState(prev => {
        const newItem: ImageHistoryItem = {
          id: generateId(),
          data: newImageBase64,
          prompt: prev.prompt,
          timestamp: Date.now()
        };

        const newHistory = [...prev.history.slice(0, prev.historyIndex + 1), newItem].slice(-MAX_HISTORY);
        
        return {
          ...prev,
          currentImage: newImageBase64,
          history: newHistory,
          historyIndex: newHistory.length - 1,
          isProcessing: false,
          prompt: '', 
        };
      });

    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        error: err.message || "An unknown error occurred"
      }));
    }
  }, [state.currentImage, state.prompt, state.isProcessing]);

  const handleUndo = useCallback(() => {
    if (state.historyIndex > 0) {
      setState(prev => ({
        ...prev,
        historyIndex: prev.historyIndex - 1,
        currentImage: prev.history[prev.historyIndex - 1].data,
        error: null
      }));
    }
  }, [state.historyIndex]);

  const handleRedo = useCallback(() => {
    if (state.historyIndex < state.history.length - 1) {
      setState(prev => ({
        ...prev,
        historyIndex: prev.historyIndex + 1,
        currentImage: prev.history[prev.historyIndex + 1].data,
        error: null
      }));
    }
  }, [state.historyIndex, state.history.length]);

  const handleDownload = useCallback(() => {
    if (!state.currentImage) return;
    
    const link = document.createElement('a');
    link.href = state.currentImage;
    link.download = `nano-edit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [state.currentImage]);

  // Drag and drop handlers
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        loadBase64Image(base64, file.name);
      };
      reader.readAsDataURL(file);
    }
  }, [loadBase64Image]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        handleRedo();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleDownload();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo, handleDownload]);

  return (
    <div 
      className="h-screen w-screen flex flex-col bg-slate-900 text-slate-200 overflow-hidden font-sans"
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {/* Title Bar Mockup */}
      <div className="bg-slate-950 text-slate-400 text-xs py-1 px-4 flex justify-between items-center select-none border-b border-slate-800">
        <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="font-semibold opacity-80">NanoEdit - AI Image Studio</div>
        <div className="w-10"></div> 
      </div>

      <Toolbar 
        onUpload={handleUpload}
        onReset={handleReset}
        onDownload={handleDownload}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={state.historyIndex > 0}
        canRedo={state.historyIndex < state.history.length - 1}
        hasImage={!!state.currentImage}
      />

      <div className="flex-1 flex overflow-hidden relative">
        <Editor 
          image={state.currentImage} 
          originalImage={state.originalImage}
          isProcessing={state.isProcessing}
        />
        
        {/* Drag Overlay */}
        {isDragging && (
          <div className="absolute inset-0 z-50 bg-blue-500/20 backdrop-blur-sm border-4 border-blue-400 border-dashed m-4 rounded-xl flex items-center justify-center pointer-events-none">
            <div className="bg-slate-900/90 text-white px-6 py-4 rounded-xl shadow-xl">
              <p className="text-xl font-bold">Drop image here</p>
            </div>
          </div>
        )}
      </div>

      <PromptPanel 
        prompt={state.prompt}
        setPrompt={(val) => setState(prev => ({ ...prev, prompt: val }))}
        onSubmit={handleGenerate}
        isProcessing={state.isProcessing}
        disabled={!state.currentImage}
      />

      <StatusBar 
        isProcessing={state.isProcessing}
        error={state.error}
        message={state.currentImage && !state.isProcessing ? `Image ready (${Math.round(state.currentImage.length / 1024 * 0.75)} KB)` : undefined}
      />
    </div>
  );
}