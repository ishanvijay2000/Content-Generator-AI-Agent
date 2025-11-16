
import React from 'react';
import type { GeneratedContent } from '../types';
import ReactMarkdown from 'https://esm.sh/react-markdown@9';
import remarkGfm from 'https://esm.sh/remark-gfm@4';
import { Download, BotMessageSquare, AlertTriangle } from 'lucide-react';

interface ContentDisplayProps {
  contentItem: GeneratedContent | null;
  isLoading: boolean;
  error: string | null;
  onDownload: () => void;
}

export const ContentDisplay: React.FC<ContentDisplayProps> = ({ contentItem, isLoading, error, onDownload }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full animate-pulse">
            <BotMessageSquare className="w-16 h-16 text-gray-600 mb-4" />
            <p className="text-gray-400">The AI agent is thinking...</p>
            <div className="w-full mt-8 space-y-4">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-400">
            <AlertTriangle className="w-16 h-16 mb-4" />
            <p className="text-xl font-semibold">An Error Occurred</p>
            <p className="mt-2 text-center text-red-300">{error}</p>
        </div>
      );
    }
    
    if (contentItem) {
        return (
            <article className="prose prose-invert prose-p:text-gray-300 prose-headings:text-on-surface prose-strong:text-white max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{contentItem.content}</ReactMarkdown>
            </article>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <BotMessageSquare className="w-24 h-24 mb-4" />
            <h3 className="text-2xl font-semibold text-gray-400">Content will appear here</h3>
            <p className="mt-2 text-center">Configure your agent on the left and click "Generate Content".</p>
        </div>
    );
  };

  return (
    <div className="bg-surface p-6 rounded-lg shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-700">
        <h2 className="text-2xl font-bold text-on-surface">Generated Content</h2>
        {contentItem && (
          <button
            onClick={onDownload}
            className="bg-secondary hover:bg-opacity-80 text-black font-bold py-2 px-4 rounded-lg flex items-center transition-colors duration-300"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Submission
          </button>
        )}
      </div>
      <div className="flex-grow overflow-y-auto pr-2">
        {renderContent()}
      </div>
    </div>
  );
};
