import React, { useState } from 'react';
import { Club } from '../types';

interface CreateClubModalProps {
  onClose: () => void;
  onCreate: (club: Omit<Club, 'id'>) => void;
}

const CreateClubModal: React.FC<CreateClubModalProps> = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !icon || !tagline || !description) {
        alert('Please fill out all fields.');
        return;
    }
    onCreate({
      name,
      icon,
      tagline,
      description,
      gallery: [], // Initialize with an empty gallery
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-lg relative border border-gray-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Club</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Club Name*</label>
            <input
              type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
            />
          </div>
           <div>
            <label htmlFor="icon" className="block text-sm font-medium text-gray-700">Logo/Icon (Emoji)*</label>
            <input
              type="text" id="icon" value={icon} onChange={(e) => setIcon(e.target.value)} required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
              maxLength={2}
            />
          </div>
          <div>
            <label htmlFor="tagline" className="block text-sm font-medium text-gray-700">Tagline*</label>
            <input
              type="text" id="tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description*</label>
            <textarea
              id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={4}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
            />
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-google-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-strong-blue transition duration-200"
            >
              Create Club
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateClubModal;