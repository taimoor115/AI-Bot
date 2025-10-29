import { Button } from './ui/button';
import { FaArrowUp } from 'react-icons/fa';
const ChatBot = () => {
  return (
    <div className="flex items-end flex-col gap-2 border-2 rounded-xl p-4 ">
      <textarea
        name=""
        id=""
        placeholder="Ask me anything..."
        maxLength={1000}
        className="w-full border-0 focus:outline-0 resize-none"
      ></textarea>
      <Button className="rounded-full w-9 h-9">
        <FaArrowUp />
      </Button>
    </div>
  );
};

export default ChatBot;
