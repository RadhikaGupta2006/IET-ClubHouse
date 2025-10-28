import React, { useState } from 'react';
import { Club, Event, User, Role, Review } from '../types';
import ClubCard from '../components/ClubCard';
import EventCard from '../components/EventCard';
import Calendar from '../components/Calendar';
import FeedbackForm from '../components/FeedbackForm';

interface HomePageProps {
  clubs: Club[];
  events: Event[];
  onClubClick: (clubId: string) => void;
  onRsvp: (event: Event) => void;
  rsvpedEvents: Set<string>;
  user: User | null;
  rsvpCounts: Map<string, number>;
  reviews: Review[];
  onAddReview: (eventId: string, rating: number, comment?: string) => void;
  onShare: (title: string, text: string) => void;
  onCreateClubClick: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ clubs, events, onClubClick, onRsvp, rsvpedEvents, user, rsvpCounts, reviews, onAddReview, onShare, onCreateClubClick }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'my' | 'admin'>('all');

  const sortedEvents = [...events].sort((a, b) => b.date.getTime() - a.date.getTime());
  const now = new Date();
  const upcomingEvents = sortedEvents.filter(e => e.date > now).sort((a, b) => a.date.getTime() - b.date.getTime());
  const pastEvents = sortedEvents.filter(e => e.date <= now);


  // Data for "My Clubs" tab
  const myRsvpedEvents = events.filter(event => rsvpedEvents.has(event.id));
  const myUpcomingRsvpedEvents = myRsvpedEvents.filter(e => e.date > now).sort((a,b) => a.date.getTime() - b.date.getTime());
  const myPastRsvpedEvents = myRsvpedEvents.filter(e => e.date <= now).sort((a,b) => b.date.getTime() - a.date.getTime());
  const myInterestedClubIds = new Set(myRsvpedEvents.map(event => event.clubId));
  const myInterestedClubs = clubs.filter(club => myInterestedClubIds.has(club.id));

  // Determine which tabs to show
  const showStudentTabs = user?.role === Role.STUDENT;
  const showAdminTabs = user?.role === Role.ADMIN;
  const showTabs = showStudentTabs || showAdminTabs;

  // Set default tab based on role
  React.useEffect(() => {
    if (showAdminTabs) {
      setActiveTab('admin');
    } else {
      setActiveTab('all');
    }
  }, [user]);


  const renderAllContent = () => (
    <>
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Official Clubs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clubs.map(club => (
            <ClubCard key={club.id} club={club} onClick={() => onClubClick(club.id)} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Upcoming Events</h2>
              <div className="space-y-6">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map(event => {
                    const club = clubs.find(c => c.id === event.clubId);
                    const eventReviews = reviews.filter(r => r.eventId === event.id);
                    return club ? (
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
                    ) : null;
                  })
                ) : (
                  <p className="bg-very-light-gray text-gray-600 p-6 rounded-xl shadow-sm">No upcoming events. Check back soon!</p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Past Events & Feedback</h2>
               <div className="space-y-6">
                {pastEvents.length > 0 ? (
                  pastEvents.map(event => {
                    const club = clubs.find(c => c.id === event.clubId);
                    const eventReviews = reviews.filter(r => r.eventId === event.id);
                    return club ? (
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
                    ) : null;
                  })
                ) : (
                   <p className="bg-very-light-gray text-gray-600 p-6 rounded-xl shadow-sm">No past events found.</p>
                )}
              </div>
            </div>
          </div>
          <div className="lg:w-1/3">
            <Calendar events={upcomingEvents} />
          </div>
        </div>
      </section>
    </>
  );

  const renderMyContent = () => (
    myRsvpedEvents.length > 0 ? (
      <div className="space-y-12">
        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">My Interested Clubs</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myInterestedClubs.map(club => (
              <ClubCard key={club.id} club={club} onClick={() => onClubClick(club.id)} />
            ))}
          </div>
        </section>

        {myUpcomingRsvpedEvents.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">My Upcoming RSVP'd Events</h2>
            <div className="space-y-6">
              {myUpcomingRsvpedEvents.map(event => {
                  const club = clubs.find(c => c.id === event.clubId);
                  const eventReviews = reviews.filter(r => r.eventId === event.id);
                  return club ? (
                    <EventCard 
                      key={event.id} 
                      event={event} 
                      club={club}
                      onRsvp={onRsvp}
                      isRsvped={true}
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
                  ) : null;
                })}
            </div>
          </section>
        )}

        {myPastRsvpedEvents.length > 0 && (
           <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">My Past Events & Reviews</h2>
            <div className="space-y-6">
              {myPastRsvpedEvents.map(event => {
                  const club = clubs.find(c => c.id === event.clubId);
                  const eventReviews = reviews.filter(r => r.eventId === event.id);
                  return club ? (
                    <EventCard 
                      key={event.id} 
                      event={event} 
                      club={club}
                      onRsvp={onRsvp}
                      isRsvped={true}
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
                  ) : null;
                })}
            </div>
          </section>
        )}
      </div>
    ) : (
      <div className="text-center bg-very-light-gray text-gray-700 p-8 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800">Your dashboard is empty!</h2>
        <p className="mt-4 text-lg">You haven't RSVP'd for any events yet. Explore events and RSVP to see them here.</p>
      </div>
    )
  );

  const renderAdminDashboard = () => {
    const sortedAllEvents = [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
    const mostEngagedEvent = sortedAllEvents.reduce((most, current) => {
      const mostCount = rsvpCounts.get(most?.id ?? '') ?? 0;
      const currentCount = rsvpCounts.get(current.id) ?? 0;
      return currentCount > mostCount ? current : most;
    }, sortedAllEvents[0] ?? null);
    
    const mostEngagedClub = clubs.find(c => c.id === mostEngagedEvent?.clubId);

    const upcomingAdminEvents = sortedAllEvents.filter(e => e.date > new Date());
    const pastAdminEvents = sortedAllEvents.filter(e => e.date <= new Date()).reverse();

    return (
      <div className="space-y-12">
        <section>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
            <button
                onClick={onCreateClubClick}
                className="bg-google-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-strong-blue transition duration-200 flex items-center justify-center mt-4 sm:mt-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Create New Club
              </button>
          </div>
          {mostEngagedEvent && mostEngagedClub && (
            <div className="bg-google-green/10 border-l-4 border-google-green text-google-green p-6 rounded-r-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold flex items-center">
                <span className="text-3xl mr-3">🏆</span> Most Engaged Event
              </h3>
              <div className="mt-4 bg-white p-4 rounded-lg">
                 <p className="text-xl font-semibold text-gray-800">{mostEngagedEvent.title}</p>
                 <p className="text-md text-gray-600">by {mostEngagedClub.name}</p>
                 <p className="text-2xl font-bold text-green-700 mt-2">{rsvpCounts.get(mostEngagedEvent.id) ?? 0} RSVPs</p>
              </div>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Event RSVP Overview</h2>
          <div className="bg-very-light-gray p-6 rounded-xl shadow-sm space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-google-blue mb-4">Upcoming Events</h3>
              <ul className="divide-y divide-gray-300">
                {upcomingAdminEvents.length > 0 ? upcomingAdminEvents.map(event => {
                  const club = clubs.find(c => c.id === event.clubId);
                  const count = rsvpCounts.get(event.id) ?? 0;
                  return (
                    <li key={event.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                        <div>
                          <p className="text-lg font-semibold text-gray-800">{event.title}</p>
                          <p className="text-sm text-gray-500">{club?.name} - {event.date.toLocaleDateString()}</p>
                        </div>
                        <p className="text-lg font-bold text-strong-blue mt-2 sm:mt-0">{count} RSVPs</p>
                    </li>
                  )
                }) : <p className="text-gray-500">No upcoming events.</p>}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-google-blue mb-4">Past Events</h3>
              <ul className="divide-y divide-gray-300">
                {pastAdminEvents.length > 0 ? pastAdminEvents.map(event => {
                  const club = clubs.find(c => c.id === event.clubId);
                  const count = rsvpCounts.get(event.id) ?? 0;
                  return (
                    <li key={event.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                        <div>
                          <p className="text-lg font-semibold text-gray-800">{event.title}</p>
                          <p className="text-sm text-gray-500">{club?.name} - {event.date.toLocaleDateString()}</p>
                        </div>
                        <p className="text-lg font-bold text-strong-blue mt-2 sm:mt-0">{count} RSVPs</p>
                    </li>
                  )
                }) : <p className="text-gray-500">No past events found.</p>}
              </ul>
            </div>
          </div>
        </section>
      </div>
    )
  };
  
  const renderContent = () => {
    switch(activeTab) {
      case 'my':
        return renderMyContent();
      case 'admin':
        return renderAdminDashboard();
      case 'all':
      default:
        return renderAllContent();
    }
  };


  return (
    <div className="space-y-12">
      <section className="text-center bg-google-blue p-8 rounded-xl shadow-md">
        <h1 className="text-4xl md:text-5xl font-bold text-white">Welcome to IET ClubHouse</h1>
        <p className="mt-4 text-lg text-blue-100">Your one-stop portal for all club activities and events at IET DAVV.</p>
      </section>

      {showTabs && (
        <div className="bg-very-light-gray p-2 rounded-xl shadow-sm flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
          {showAdminTabs && (
             <button
              onClick={() => setActiveTab('admin')}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-colors duration-200 ${
                activeTab === 'admin'
                  ? 'bg-google-blue text-white shadow'
                  : 'bg-transparent text-gray-600 hover:bg-gray-300'
              }`}
            >
              Admin Dashboard
            </button>
          )}
           <button
            onClick={() => setActiveTab('all')}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-colors duration-200 ${
              activeTab === 'all'
                ? 'bg-google-blue text-white shadow'
                : 'bg-transparent text-gray-600 hover:bg-gray-300'
            }`}
          >
            All Clubs & Events
          </button>
          {showStudentTabs && (
            <button
              onClick={() => setActiveTab('my')}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-colors duration-200 ${
                activeTab === 'my'
                  ? 'bg-google-blue text-white shadow'
                  : 'bg-transparent text-gray-600 hover:bg-gray-300'
              }`}
            >
              My Clubs of Interest
            </button>
          )}
        </div>
      )}

      {renderContent()}

      <section className="bg-very-light-gray p-8 rounded-xl shadow-sm">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Have Feedback or a Suggestion?</h2>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          We want to make this portal better for you! Let us know what's on your mind. All submissions are anonymous unless you provide your email.
        </p>
        <div className="max-w-2xl mx-auto">
          <FeedbackForm user={user} />
        </div>
      </section>
    </div>
  );
};

export default HomePage;