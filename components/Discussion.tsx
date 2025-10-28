import React, { useState } from 'react';
import { ChatMessage, User, Role } from '../types';
import ChatMessageComponent from './ChatMessage';

interface DiscussionProps {
  clubId: string;
  user: User | null;
  messages: ChatMessage[];
  onSendMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  onTogglePin: (messageId: string) => void;
}

const Discussion: React.FC<DiscussionProps> = ({ clubId, user, messages, onSendMessage, onTogglePin }) => {
  const [newMessage, setNewMessage] = useState('');
  const isAdmin = user?.role === Role.ADMIN;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) {
      return;
    }

    onSendMessage({
      clubId,
      message: newMessage,
      author: user.role === Role.ADMIN ? 'Club Admin' : user.email.split('@')[0],
      authorRole: user.role,
    });

    setNewMessage('');
  };

  const sortedMessages = [...messages].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  return (
    <section className="bg-very-light-gray p-6 sm:p-8 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Club Discussion</h2>
      
      {user ? (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-start gap-4 mb-6">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Ask a question or share an update..."
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm resize-none"
            rows={2}
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-google-blue text-white font-semibold py-2 px-6 rounded-lg hover:bg-strong-blue transition duration-200"
          >
            Post
          </button>
        </form>
      ) : (
        <div className="text-center bg-white border border-gray-200 p-4 rounded-lg mb-6">
            <p className="text-gray-600">Please <span className="font-bold">log in</span> to join the discussion.</p>
        </div>
      )}

      <div className="space-y-4">
        {sortedMessages.length > 0 ? (
          sortedMessages.map(msg => (
            <ChatMessageComponent
              key={msg.id}
              message={msg}
              isAdmin={isAdmin}
              onTogglePin={onTogglePin}
            />
          ))
        ) : (
          <div className="text-center p-6 text-gray-500">
            <p>No messages yet. Be the first to start the conversation!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Discussion;