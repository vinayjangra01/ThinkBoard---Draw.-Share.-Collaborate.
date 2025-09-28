export interface Config {
  name: string;
  tools: Tool[];
}

export type Tool = "pencil" | "eraser" | "line" | "rectangle";

// This is for when you import config.json
declare const config: Config;
export default config;