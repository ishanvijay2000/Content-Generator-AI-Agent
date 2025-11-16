
import React, { useState, useCallback } from 'react';
import { ConfigPanel } from './components/ConfigPanel';
import { ContentDisplay } from './components/ContentDisplay';
import { Header } from './components/Header';
import { generateContent, createSubmissionZip } from './services/agentService';
import type { AgentConfig, GeneratedContent } from './types';
import { CONTENT_TYPES, TONES, AUDIENCES, LENGTHS } from './constants';
import { Download, Bot } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<AgentConfig>({
    topic: 'The future of renewable energy',
    contentType: CONTENT_TYPES[0],
    tone: TONES[0],
    audience: AUDIENCES[0],
    length: LENGTHS[1],
  });
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    try {
      const { content, prompt } = await generateContent(config);
      setGeneratedContent({
        id: new Date().toISOString(),
        config: { ...config },
        content,
        prompt,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [config]);

  const handleDownload = useCallback(() => {
    if (generatedContent) {
      createSubmissionZip(generatedContent);
    }
  }, [generatedContent]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ConfigPanel
            config={config}
            setConfig={setConfig}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2">
          <ContentDisplay
            contentItem={generatedContent}
            isLoading={isLoading}
            error={error}
            onDownload={handleDownload}
          />
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Built with Gemini API & React</p>
      </footer>
    </div>
  );
};

export default App;
