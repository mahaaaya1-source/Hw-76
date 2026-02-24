import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import { readMessages, writeMessages, type Message } from './fileDb';

const app = express();
const port = 8001; 

app.use(cors());
app.use(express.json());

type CreateMessageBody = {
  author?: string;
  message?: string;
};

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

app.post('/messages', async (req, res) => {
  const body = req.body as CreateMessageBody;

  if (!isNonEmptyString(body.author) || !isNonEmptyString(body.message)) {
    return res.status(400).send({ error: 'Author and message must be present in the request' });
  }

  const newMessage: Message = {
    id: crypto.randomUUID(),
    author: body.author.trim(),
    message: body.message.trim(),
    datetime: new Date().toISOString(),
  };

  const messages = await readMessages();
  const updated = [...messages, newMessage];

  // массив по возрастанию времени (старые -> новые)
  updated.sort((a, b) => a.datetime.localeCompare(b.datetime));

  await writeMessages(updated);

  return res.send(newMessage);
});

app.get('/messages', async (req, res) => {
  const queryDatetime = req.query.datetime as string | undefined;
  const messages = await readMessages();

  if (queryDatetime) {
    const date = new Date(queryDatetime);

    if (Number.isNaN(date.getTime())) {
      return res.status(400).send({ error: 'Invalid datetime' });
    }

    const result = messages.filter(m => m.datetime > queryDatetime);
    return res.send(result);
  }

  const last30 = messages.slice(-30);
  return res.send(last30);
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});