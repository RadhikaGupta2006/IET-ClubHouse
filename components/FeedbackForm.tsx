import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface FeedbackFormProps {
  user: User | null;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ user }) => {
  const [type, setType] = useState<'suggestion' | 'feedback'>('suggestion');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user) {
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) {
      alert('Please enter your message.');
      return;
    }
    setSubmitted(true);
    // In a real app, you would send this data to a server.
    // Reset form after a delay for better UX
    setTimeout(() => {
        setSubmitted(false);
        setMessage('');
        if (!user) {
            setEmail('');
        }
    }, 5000);
  };

  if (submitted) {
    return (
      <div className="bg-google-green/10 border-l-4 border-google-green text-green-800 p-6 rounded-r-lg shadow-sm text-center">
        <h3 className="text-2xl font-bold">Thank You!</h3>
        <p className="mt-2">Your submission has been received. We appreciate you helping us improve!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as 'suggestion' | 'feedback')}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
        >
          <option value="suggestion">Suggestion</option>
          <option value="feedback">Feedback / Issue</option>
        </select>
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Your Email (Optional)
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="So we can follow up if needed"
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
          placeholder={`Share your ${type}...`}
          required
        />
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-google-blue hover:bg-strong-blue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-google-blue transition duration-200"
      >
        Submit
      </button>
    </form>
  );
};

export default FeedbackForm;