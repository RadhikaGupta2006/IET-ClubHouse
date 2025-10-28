import React, { useState } from 'react';
import { Event } from '../types';

interface CreateEventModalProps {
  clubId: string;
  onClose: () => void;
  onCreate: (event: Omit<Event, 'id'>) => void;
}

const CreateEventModal: React.FC<CreateEventModalProps> = ({ clubId, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [registrationLink, setRegistrationLink] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !description) {
      alert('Please fill out Title, Date, and Description.');
      return;
    }
    onCreate({
      clubId,
      title,
      date: new Date(date),
      description,
      registrationLink: registrationLink || undefined,
      photoUrl: photoUrl || undefined,
      pdfUrl: pdfUrl || undefined,
      linkUrl: linkUrl || undefined,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-lg relative max-h-screen overflow-y-auto border border-gray-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Event/Post</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Event Title*</label>
            <input
              type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date & Time*</label>
            <input
              type="datetime-local" id="date" value={date} onChange={(e) => setDate(e.target.value)} required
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

          <div>
            <label htmlFor="registrationLink" className="block text-sm font-medium text-gray-700">External Registration Link (Optional)</label>
            <input
              type="url" id="registrationLink" value={registrationLink} onChange={(e) => setRegistrationLink(e.target.value)} placeholder="https://forms.gle/your-link"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
            />
          </div>

          <fieldset className="border-t border-gray-200 pt-4">
            <legend className="text-base font-medium text-gray-800 mb-2">Other Attachments (Optional)</legend>
            <div className="space-y-2">
              <div>
                <label htmlFor="photoUrl" className="block text-sm font-medium text-gray-700">Photo URL</label>
                <input
                  type="url" id="photoUrl" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder="https://example.com/image.jpg"
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="pdfUrl" className="block text-sm font-medium text-gray-700">PDF URL</label>
                <input
                  type="url" id="pdfUrl" value={pdfUrl} onChange={(e) => setPdfUrl(e.target.value)} placeholder="https://example.com/document.pdf"
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="linkUrl" className="block text-sm font-medium text-gray-700">External Link</label>
                <input
                  type="url" id="linkUrl" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="https://example.com"
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
                />
              </div>
            </div>
          </fieldset>
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200">
              Cancel
            </button>
            <button type="submit" className="bg-google-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-strong-blue transition duration-200">
              Create Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;