import React, { useState } from 'react';
import { Club, Event, User, Role, ChatMessage, Review } from '../types';
import EventCard from '../components/EventCard';
import Discussion from '../components/Discussion';
import ImageCarousel from '../components/ImageCarousel';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import { MOCK_ANALYTICS_DATA } from '../constants';

interface ClubPageProps {
  club: Club;
  events: Event[];
  messages: ChatMessage[];
  user: User | null;
  onRsvp: (event: Event) => void;
  rsvpedEvents: Set<string>;
  onBackToHome: () => void;
  onEditClub: (club: Club) => void;
  onCreateEvent: () => void;
  onShare: (title: string, text: string) => void;
  onSendMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  onTogglePin: (messageId: string) => void;
  reviews: Review[];
  onAddReview: (eventId: string, rating: number, comment?: string) => void;
  onDeleteClub: (clubId: string) => void;
}

const ClubPage: React.FC<ClubPageProps> = ({ club, events, messages, user, onRsvp, rsvpedEvents, onBackToHome, onEditClub, onCreateEvent, onShare, onSendMessage, onTogglePin, reviews, onAddReview, onDeleteClub }) => {
  const isAdmin = user?.role === Role.ADMIN;
  const [adminTab, setAdminTab] = useState<'events' | 'discussion' | 'analytics'>('events');

  const now = new Date();
  const upcomingEvents = [...events].filter(e => e.date > now).sort((a,b) => a.date.getTime() - b.date.getTime());
  const pastEvents = [...events].filter(e => e.date <= now).sort((a,b) => b.date.getTime() - a.date.getTime());

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the "${club.name}" club? This will remove all associated events and data and cannot be undone.`)) {
      onDeleteClub(club.id);
    }
  };

  const renderEventLists = () => (
    <div className="space-y-12">
      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Upcoming Events</h2>
        </div>
        <div className="space-y-6">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map(event => {
              const eventReviews = reviews.filter(r => r.eventId === event.id);
              return (
                <EventCard
                  key={event.id}
                  event={event}
                  club={club}
                  onRsvp={onRsvp}
                  isRsvped={rsvpedEvents.has(event.id)}
                  user={user}
                  reviews={eventReviews}
                  onAddReview={onAddReview}
                  onShare={(eventToShare) => {
                      onShare(
                          `Check out this event: ${eventToShare.title}`,
                          `Check out "${eventToShare.title}" by ${club.name} at IET ClubHouse!`
                      );
                  }}
                />
              )
            })
          ) : (
            <div className="bg-very-light-gray text-gray-600 p-6 rounded-lg shadow-sm text-center">
              <p>No upcoming events scheduled for {club.name}.</p>
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Past Events & Feedback</h2>
        </div>
        <div className="space-y-6">
          {pastEvents.length > 0 ? (
            pastEvents.map(event => {
              const eventReviews = reviews.filter(r => r.eventId === event.id);
              return (
                <EventCard
                  key={event.id}
                  event={event}
                  club={club}
                  onRsvp={onRsvp}
                  isRsvped={rsvpedEvents.has(event.id)}
                  user={user}
                  reviews={eventReviews}
                  onAddReview={onAddReview}
                  onShare={(eventToShare) => {
                      onShare(
                          `Check out this event: ${eventToShare.title}`,
                          `Check out "${eventToShare.title}" by ${club.name} at IET ClubHouse!`
                      );
                  }}
                />
              )
            })
          ) : (
            <div className="bg-very-light-gray text-gray-600 p-6 rounded-lg shadow-sm text-center">
              <p>No past events found for {club.name}.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );

  const renderStudentView = () => (
    <>
      <Discussion
        clubId={club.id}
        user={user}
        messages={messages}
        onSendMessage={onSendMessage}
        onTogglePin={onTogglePin}
      />
      {renderEventLists()}
    </>
  );

  const renderAdminView = () => (
    <div className="bg-white p-2 sm:p-4 rounded-xl shadow-sm border border-gray-200">
      <div className="flex border-b border-gray-200 mb-6">
        <button onClick={() => setAdminTab('events')} className={`py-3 px-6 font-semibold transition-colors ${adminTab === 'events' ? 'border-b-2 border-google-blue text-google-blue' : 'text-gray-500 hover:text-google-blue'}`}>Events & Posts</button>
        <button onClick={() => setAdminTab('discussion')} className={`py-3 px-6 font-semibold transition-colors ${adminTab === 'discussion' ? 'border-b-2 border-google-blue text-google-blue' : 'text-gray-500 hover:text-google-blue'}`}>Discussion</button>
        <button onClick={() => setAdminTab('analytics')} className={`py-3 px-6 font-semibold transition-colors ${adminTab === 'analytics' ? 'border-b-2 border-google-blue text-google-blue' : 'text-gray-500 hover:text-google-blue'}`}>Analytics</button>
      </div>
      
      <div className="p-2 sm:p-4">
        {adminTab === 'events' && (
          <section>
            <div className="flex justify-end mb-6">
              <button
                onClick={onCreateEvent}
                className="bg-google-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-strong-blue transition duration-200 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Create Event/Post
              </button>
            </div>
            {renderEventLists()}
          </section>
        )}
        {adminTab === 'discussion' && (
           <Discussion
            clubId={club.id}
            user={user}
            messages={messages}
            onSendMessage={onSendMessage}
            onTogglePin={onTogglePin}
          />
        )}
        {adminTab === 'analytics' && MOCK_ANALYTICS_DATA[club.id] && (
          <AnalyticsDashboard analytics={MOCK_ANALYTICS_DATA[club.id]} />
        )}
      </div>
    </div>
  );


  return (
    <div className="space-y-8">
      <div>
        <button
          onClick={onBackToHome}
          className="inline-flex items-center text-strong-blue hover:underline font-semibold transition-colors duration-200 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </button>
      </div>

      {club.gallery && club.gallery.length > 0 && <ImageCarousel images={club.gallery} />}

      <section className="bg-very-light-gray p-8 rounded-xl shadow-sm text-center relative border border-gray-200">
        <div className="absolute top-4 right-4 flex items-center space-x-2">
            {isAdmin && (
              <>
                <button
                  onClick={() => onEditClub(club)}
                  className="bg-google-yellow text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-yellow-400 transition duration-200 text-sm"
                >
                  Edit Club
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-google-red text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-200 text-sm"
                >
                  Delete Club
                </button>
              </>
            )}
            <button
              onClick={() => onShare(
                  `Check out this club: ${club.name}`,
                  `Check out the ${club.name} on IET ClubHouse!`
              )}
              className="bg-google-yellow text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-yellow-400 transition duration-200 text-sm flex items-center justify-center space-x-2"
              aria-label="Share this club"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
              </svg>
              <span>Share</span>
            </button>
        </div>
        <div className="text-6xl mb-4">{club.icon}</div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">{club.name}</h1>
        <p className="mt-2 text-xl text-gray-600 italic">"{club.tagline}"</p>
      </section>

      <section className="bg-very-light-gray p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed">{club.description}</p>
      </section>

      {isAdmin ? renderAdminView() : renderStudentView()}
    </div>
  );
};

export default ClubPage;