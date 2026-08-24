import { AlertCircle, RefreshCw } from 'lucide-react';

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-xl border border-red-100">
      <AlertCircle className="w-8 h-8 text-red-500 mb-3" />
      <p className="text-sm font-medium text-red-800 text-center">{message}</p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-white border border-red-200 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Retry
        </button>
      )}
    </div>
  );
}