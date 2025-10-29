import { set, useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';
import axios from 'axios';
import { useRef, useState } from 'react';

type FormData = {
  prompt: string;
  conversationId?: string;
};

type ChatResponse = {
  message: string;
};
const ChatBot = () => {
  const conversationId = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState<string[]>([]);
  const { register, formState, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      prompt: '',
    },
  });

  const onSubmit = async ({ prompt }: FormData) => {
    reset();

    setMessages((prev) => [...prev, prompt]);

    const response = await axios.post<ChatResponse>('/api/chat', {
      prompt: prompt,
      conversationId: conversationId.current,
    });
    setMessages((prev) => [...prev, response.data.message]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div>
        {messages.map((msg, index) => (
          <p
            key={index}
            className={`p-2 my-1 rounded ${index % 2 === 0 ? 'bg-blue-100 self-end' : 'bg-gray-200 self-start'}`}
          >
            {msg}
          </p>
        ))}
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
        className="flex items-end flex-col gap-2 border-2 rounded-xl p-4 "
      >
        <textarea
          {...register('prompt', {
            required: true,
            validate: (data) => data.trim().length > 0,
            maxLength: 1000,
          })}
          placeholder="Ask me anything..."
          maxLength={1000}
          className="w-full border-0 focus:outline-0 resize-none"
          aria-label="chat-prompt"
        />
        <Button
          disabled={!formState.isValid}
          type="submit"
          className="rounded-full w-9 h-9"
        >
          <FaArrowUp />
        </Button>
      </form>
    </div>
  );
};

export default ChatBot;
