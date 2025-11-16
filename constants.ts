
export const CONTENT_TYPES = ['Blog Post', 'Tweet Thread', 'YouTube Script', 'LinkedIn Article'];
export const TONES = ['Professional', 'Casual', 'Humorous', 'Inspirational', 'Technical'];
export const AUDIENCES = ['General Public', 'Industry Experts', 'Beginners', 'Students', 'Investors'];
export const LENGTHS = ['Short (~100 words)', 'Medium (~500 words)', 'Long (~1500 words)'];

const PROMPT_TEMPLATES: Record<string, (topic: string, tone: string, audience: string, length: string) => string> = {
  'Blog Post': (topic, tone, audience, length) => `
    You are an expert content creator specializing in writing engaging and informative blog posts.
    Your task is to write a blog post on the following topic.

    Topic: "${topic}"

    Instructions:
    - Tone: ${tone}
    - Target Audience: ${audience}
    - Desired Length: ${length}
    - Structure: Include a catchy title, an introduction, a main body with several subheadings, and a concluding summary.
    - Formatting: Use Markdown for formatting (e.g., # for Title, ## for Headings, * for italics, ** for bold, - for lists).
    - Goal: The blog post should be well-researched, easy to read, and provide real value to the ${audience}.

    Begin the blog post now.
  `,
  'Tweet Thread': (topic, tone, audience, length) => `
    You are a social media expert skilled at crafting viral tweet threads.
    Your task is to create a tweet thread on the following topic.

    Topic: "${topic}"

    Instructions:
    - Tone: ${tone}
    - Target Audience: ${audience}
    - Desired Length: A thread of 5-8 tweets.
    - Structure: 
      1. Start with a strong hook tweet to grab attention.
      2. Number each tweet in the format (X/Y).
      3. Use emojis and relevant hashtags where appropriate.
      4. End with a concluding tweet that summarizes the thread or poses a question.
    - Formatting: Each tweet must be under 280 characters. Separate each tweet with "---".

    Begin the tweet thread now.
  `,
  'YouTube Script': (topic, tone, audience, length) => `
    You are a professional scriptwriter for educational and entertaining YouTube channels.
    Your task is to write a video script on the following topic.

    Topic: "${topic}"

    Instructions:
    - Tone: ${tone}
    - Target Audience: ${audience}
    - Desired Length: A script for a video of approximately 5-10 minutes (${length}).
    - Structure: 
      1. HOOK: A captivating intro to grab the viewer's attention in the first 15 seconds.
      2. INTRO: Briefly introduce the topic and what the viewer will learn.
      3. MAIN CONTENT: Break down the topic into 3-5 key points. Include visual cues in brackets, like [Show B-roll of...].
      4. OUTRO: Summarize the main points and include a clear call to action (e.g., "Like and subscribe!").
    - Formatting: Use Markdown. Clearly label sections like [HOOK], [INTRO], etc.

    Begin the script now.
  `,
  'LinkedIn Article': (topic, tone, audience, length) => `
    You are a thought leader and content strategist on LinkedIn.
    Your task is to write a compelling LinkedIn article on the following topic.

    Topic: "${topic}"

    Instructions:
    - Tone: ${tone}
    - Target Audience: ${audience}
    - Desired Length: ${length}
    - Structure: 
      1. A strong, professional headline.
      2. An engaging opening paragraph that states the problem or key idea.
      3. A well-structured body with bullet points or numbered lists to improve readability.
      4. A concluding paragraph with a key takeaway or a question to encourage comments.
    - Formatting: Use Markdown. Include 3-5 relevant hashtags at the end.

    Begin the article now.
  `,
};

export function getPrompt(config: { contentType: string; topic: string; tone: string; audience: string; length: string }): string {
  const template = PROMPT_TEMPLATES[config.contentType];
  if (!template) {
    throw new Error(`No template found for content type: ${config.contentType}`);
  }
  return template(config.topic, config.tone, config.audience, config.length);
}
