import { set, useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

type FormData = {
  prompt: string;
  conversationId?: string;
};

type ChatResponse = {
  message: string;
};

type Message = {
  type: 'user' | 'bot';
  content: string;
};
const ChatBot = () => {
  const conversationId = useRef(crypto.randomUUID());
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const { register, formState, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      prompt: '',
    },
  });

  useEffect(() => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  const onSubmit = async ({ prompt }: FormData) => {
    reset();
    setLoading(false);
    try {
      setMessages((prev) => [...prev, { type: 'user', content: prompt }]);

      const response = await axios.post<ChatResponse>('/api/chat', {
        prompt: prompt,
        conversationId: conversationId.current,
      });
      setMessages((prev) => [
        ...prev,
        { type: 'bot', content: response.data.message },
      ]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(true);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3">
        {messages.map((msg, index) => (
          <p
            onCopy={(e) => {
              e.stopPropagation();
              e.stopPropagation();
              e.clipboardData.setData('text/plain', msg.content.trim());
              e.preventDefault();
            }}
            key={index}
            className={`px-3 py-1 my-1 rounded-xl ${msg.type === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-200 self-start'}`}
          >
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </p>
        ))}
      </div>
      {!loading && (
        <div className="flex gap-x-1">
          <div className="w-2 h-2 animate-bounce  bg-black rounded-full"></div>
          <div className="w-2 h-2 animate-bounce  bg-black rounded-full"></div>
          <div className="w-2 h-2 animate-bounce  bg-black rounded-full"></div>
        </div>
      )}
      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
        className="flex items-end my-3 flex-col gap-2 border-2 rounded-xl p-4 "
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
