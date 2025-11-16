
import React from 'react';
import { Bot } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-surface shadow-md">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center">
        <Bot className="h-8 w-8 text-primary" />
        <h1 className="ml-3 text-2xl font-bold text-on-surface">
          AI Content Creator Agent
        </h1>
        <span className="ml-4 bg-primary-variant text-primary text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
            Kaggle Capstone Starter
        </span>
      </div>
    </header>
  );
};
