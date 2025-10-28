import React from 'react';

interface OnboardingModalProps {
  onClose: () => void;
}

const Feature: React.FC<{ icon: string, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start space-x-4">
      <div className="text-3xl pt-1">{icon}</div>
      <div>
        <h4 className="font-bold text-lg text-gray-800">{title}</h4>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
);


const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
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
        <div className="text-center">
            <h2 className="text-3xl font-bold text-google-blue mb-2">Welcome to IET ClubHouse!</h2>
            <p className="text-gray-600 mb-8">Here’s a quick guide to get you started.</p>
        </div>
        
        <div className="space-y-6">
            <Feature 
                icon="🏠"
                title="Home Feed"
                description="This is your main dashboard. Scroll through all upcoming events from every club."
            />
            <Feature 
                icon="🎉"
                title="Browse Clubs"
                description="Click on any club card to visit its dedicated page, learn more, and see its specific events."
            />
             <Feature 
                icon="✔️"
                title="RSVP for Events"
                description="See an event you like? Click 'RSVP (In-App)' to join. Your RSVP'd events will appear in your 'My Clubs' tab."
            />
            <Feature 
                icon="👑"
                title="Admin Role"
                description="If you're a club admin, you can log in to edit your club page and create new events."
            />
        </div>

        <div className="mt-8 text-center">
            <button
                onClick={onClose}
                className="w-full sm:w-auto bg-google-blue text-white font-semibold py-3 px-8 rounded-lg hover:bg-strong-blue transition duration-200"
                >
                Got It!
            </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;