import path from 'path';
import { promises as fs } from 'fs';

export type Message = {
  id: string;
  message: string;
  author: string;
  datetime: string;
};

const filePath = path.join(process.cwd(), 'db.json');

const ensureFile = async () => {
  try {
    await fs.access(filePath);
  } catch (e) {
    await fs.writeFile(filePath, JSON.stringify([]), 'utf-8');
  }
};

export const readMessages = async () => {
  await ensureFile();
  const content = await fs.readFile(filePath, 'utf-8');
  const parsed = JSON.parse(content) as Message[];
  return parsed;
};

export const writeMessages = async (messages: Message[]) => {
  await fs.writeFile(filePath, JSON.stringify(messages, null, 2), 'utf-8');
};