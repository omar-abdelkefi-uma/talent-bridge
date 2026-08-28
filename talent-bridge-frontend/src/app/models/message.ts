export interface ChatMessage {
  text: string;
  fromMe: boolean;
  time?: string;
}

export interface Contact {
  id: number;
  name: string;
  title: string;
  avatar: string;
  color: string;
  unread: number;
  messages: ChatMessage[];
}
