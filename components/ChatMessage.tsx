import React from 'react';
import { ChatMessage, Role } from '../types';

const timeSince = (date: Date) => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return `${Math.floor(interval)}y ago`;
  interval = seconds / 2592000;
  if (interval > 1) return `${Math.floor(interval)}mo ago`;
  interval = seconds / 86400;
  if (interval > 1) return `${Math.floor(interval)}d ago`;
  interval = seconds / 3600;
  if (interval > 1) return `${Math.floor(interval)}h ago`;
  interval = seconds / 60;
  if (interval > 1) return `${Math.floor(interval)}m ago`;
  return "Just now";
};

const getInitials = (name: string) => {
    return name.substring(0, 2).toUpperCase();
}

interface ChatMessageProps {
  message: ChatMessage;
  isAdmin: boolean;
  onTogglePin: (messageId: string) => void;
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message, isAdmin, onTogglePin }) => {
  const isClubPost = message.authorRole === Role.ADMIN;

  return (
    <div
      className={`p-4 flex space-x-4 rounded-lg ${
        message.isPinned ? 'bg-google-yellow/20 border-l-4 border-google-yellow' : 'bg-white border border-gray-200'
      }`}
    >
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${isClubPost ? 'bg-google-blue text-white' : 'bg-gray-200 text-gray-700'}`}>
        {getInitials(message.author)}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-strong-blue">{message.author}</span>
            {isClubPost && (
              <span className="text-xs font-semibold text-white bg-google-blue px-2 py-0.5 rounded-full">Club Voice</span>
            )}
            {message.isPinned && (
                <span className="text-google-yellow" title="Pinned Post">📌</span>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs text-gray-500">{timeSince(message.timestamp)}</span>
            {isAdmin && (
              <button
                onClick={() => onTogglePin(message.id)}
                className="text-xs font-semibold text-gray-500 hover:text-google-blue hover:underline"
                title={message.isPinned ? 'Unpin message' : 'Pin message'}
              >
                {message.isPinned ? 'Unpin' : 'Pin'}
              </button>
            )}
          </div>
        </div>
        <p className="mt-1 text-gray-700">{message.message}</p>
      </div>
    </div>
  );
};

export default ChatMessageComponent;