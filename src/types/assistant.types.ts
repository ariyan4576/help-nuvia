export type AssistantIntent =
  | 'answer'
  | 'suggest'
  | 'fallback'
  | 'safety'
  | 'smalltalk'
  | 'loading';

export type AssistantErrorCode =
  | 'not_configured'
  | 'rate_limited'
  | 'unavailable'
  | 'timeout'
  | 'network';

export interface AssistantReply {
  reply: string;
  intent: AssistantIntent;
  confidence: number;
  handoff: boolean;
  suggestions: string[];
  bot_name: string;
}

export interface AssistantMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
  suggestions?: string[];
  handoff?: boolean;
  isError?: boolean;
  /** true only for fresh bot replies: types the text out letter by letter */
  animate?: boolean;
}
