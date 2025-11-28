export interface ImageHistoryItem {
  id: string;
  data: string; // base64
  prompt: string;
  timestamp: number;
}

export interface AppState {
  originalImage: string | null;
  currentImage: string | null;
  history: ImageHistoryItem[];
  historyIndex: number; // For undo/redo
  isProcessing: boolean;
  prompt: string;
  error: string | null;
}

export type ProcessingStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';
