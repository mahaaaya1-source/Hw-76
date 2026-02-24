export type ChatMessage = {
    id: string;
    message: string;
    author: string;
    datetime: string;
  };
  
  export type MessageMutation = {
    author: string;
    message: string;
  };