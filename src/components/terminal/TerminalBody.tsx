
import React, { useRef, useEffect } from 'react';

interface TerminalBodyProps {
  history: string[];
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  terminalRef: React.RefObject<HTMLDivElement>;
  inputRef: React.RefObject<HTMLInputElement>;
}

const TerminalBody = ({ 
  history, 
  input, 
  setInput, 
  onSubmit,
  onKeyDown,
  terminalRef, 
  inputRef 
}: TerminalBodyProps) => {
  // Track the previous history length to only animate new lines
  const prevLengthRef = useRef(history.length);

  useEffect(() => {
    prevLengthRef.current = history.length;
  }, [history.length]);

  return (
    <div 
      ref={terminalRef}
      className="h-96 p-4 overflow-y-auto font-mono text-sm bg-black scrollbar-thin scrollbar-thumb-green-400 scrollbar-track-gray-800"
    >
      {history.map((line, index) => (
        <div
          key={index}
          className={`text-green-400 whitespace-pre-wrap ${
            index >= prevLengthRef.current ? 'animate-fade-in' : ''
          }`}
        >
          {line}
        </div>
      ))}
      
      {/* Current Input Line */}
      <form onSubmit={onSubmit} className="flex items-center">
        <span className="text-green-400 mr-2">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent text-green-400 outline-none caret-green-400"
          placeholder="Type a command..."
          autoComplete="off"
          aria-label="Terminal command input"
        />
      </form>
    </div>
  );
};

export default TerminalBody;
