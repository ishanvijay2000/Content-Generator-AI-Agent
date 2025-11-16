
export interface AgentConfig {
  topic: string;
  contentType: string;
  tone: string;
  audience: string;
  length: string;
}

export interface GeneratedContent {
  id: string;
  config: AgentConfig;
  prompt: string;
  content: string;
}
