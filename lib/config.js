// One place to read settings from the environment.
// Nothing here throws when a value is missing, so the app builds with zero keys.

export const config = {
  appName: "Small Steps",
  credit: "Created by The team of WebHub Apps",
  // True only when an OpenAI key has been added (Milestone 6).
  hasOpenAIKey: Boolean(process.env.OPENAI_API_KEY),
};
