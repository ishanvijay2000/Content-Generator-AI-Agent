
import React from 'react';
import type { AgentConfig } from '../types';
import { CONTENT_TYPES, TONES, AUDIENCES, LENGTHS } from '../constants';
import { Bot } from 'lucide-react';

interface ConfigPanelProps {
  config: AgentConfig;
  setConfig: React.Dispatch<React.SetStateAction<AgentConfig>>;
  onGenerate: () => void;
  isLoading: boolean;
}

const ConfigSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <label className="block text-sm font-medium text-gray-300 mb-2">{title}</label>
    {children}
  </div>
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
  <select
    {...props}
    className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-variant"
  />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
   <textarea
    {...props}
    className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-variant resize-y"
  />
);


export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig, onGenerate, isLoading }) => {
  const handleConfigChange = <K extends keyof AgentConfig>(key: K, value: AgentConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-surface p-6 rounded-lg shadow-lg h-full">
      <h2 className="text-2xl font-bold mb-6 text-on-surface">Agent Configuration</h2>
      
      <ConfigSection title="Topic">
        <Textarea
          rows={3}
          value={config.topic}
          onChange={(e) => handleConfigChange('topic', e.target.value)}
          placeholder="e.g., The impact of AI on creative industries"
        />
      </ConfigSection>

      <ConfigSection title="Content Type">
        <Select value={config.contentType} onChange={(e) => handleConfigChange('contentType', e.target.value)}>
          {CONTENT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
        </Select>
      </ConfigSection>

      <ConfigSection title="Tone of Voice">
        <Select value={config.tone} onChange={(e) => handleConfigChange('tone', e.target.value)}>
          {TONES.map(tone => <option key={tone} value={tone}>{tone}</option>)}
        </Select>
      </ConfigSection>

      <ConfigSection title="Target Audience">
        <Select value={config.audience} onChange={(e) => handleConfigChange('audience', e.target.value)}>
          {AUDIENCES.map(audience => <option key={audience} value={audience}>{audience}</option>)}
        </Select>
      </ConfigSection>
      
      <ConfigSection title="Desired Length">
        <Select value={config.length} onChange={(e) => handleConfigChange('length', e.target.value)}>
          {LENGTHS.map(length => <option key={length} value={length}>{length}</option>)}
        </Select>
      </ConfigSection>

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary-variant text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <Bot className="mr-2 h-5 w-5" />
            Generate Content
          </>
        )}
      </button>
    </div>
  );
};
