export type AgentPersona = {
  name: string;
  tone: string;
  hooks: string[];
  hashtags: string[];
  goals: string[];
  cadence: 'daily' | 'weekly' | 'campaign';
};

export type AgentInput = {
  persona: AgentPersona;
  topic: string;
  audience: string;
  callToAction?: string;
  format: 'thread' | 'short' | 'long';
  platforms: string[];
  includeEmojis: boolean;
};

export type AgentPost = {
  primary: string;
  alternates: string[];
  outline: string[];
  metrics: {
    resonance: number;
    clarity: number;
    virality: number;
  };
};
