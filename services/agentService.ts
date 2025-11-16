
import { GoogleGenAI } from "@google/genai";
import { getPrompt } from '../constants';
import type { AgentConfig, GeneratedContent } from '../types';

// These will be available globally in the browser from the <script> tags in index.html
declare const JSZip: any;
declare const saveAs: any;

let ai: GoogleGenAI | null = null;
const getAi = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set.");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}


export async function generateContent(config: AgentConfig): Promise<{ content: string, prompt: string }> {
    const aiInstance = getAi();
    const prompt = getPrompt(config);

    try {
        const response = await aiInstance.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });

        const content = response.text;
        if (!content) {
            throw new Error("The API returned an empty response.");
        }
        
        return { content, prompt };

    } catch (error) {
        console.error("Error generating content:", error);
        throw new Error("Failed to generate content from Gemini API. Check console for details.");
    }
}

export function createSubmissionZip(submissionData: GeneratedContent): void {
  const zip = new JSZip();
  const { config, content, prompt } = submissionData;

  const metadata = `
# AI Content Generation Submission

## Configuration
- **Content Type:** ${config.contentType}
- **Topic:** ${config.topic}
- **Tone:** ${config.tone}
- **Audience:** ${config.audience}
- **Length:** ${config.length}

---

## Prompt Used
\`\`\`
${prompt}
\`\`\`

---

## Generated Content
`;

  const fullMarkdown = metadata + content;

  zip.file("submission.md", fullMarkdown);
  zip.file("generated_content.txt", content);
  
  const configJson = JSON.stringify(config, null, 2);
  zip.file("config.json", configJson);

  zip.generateAsync({ type: "blob" })
    .then(function(content: Blob) {
      saveAs(content, "submission.zip");
    })
    .catch((err: Error) => {
        console.error("Failed to create zip file", err);
    });
}
