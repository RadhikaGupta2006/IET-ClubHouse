import React, { useState, useCallback, useEffect } from 'react';
import { User, Club, Event, Role, Notification, NotificationType, ChatMessage, Review } from './types';
import { CLUBS as initialClubs, EVENTS as initialEvents, INITIAL_MESSAGES, INITIAL_REVIEWS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ClubPage from './pages/ClubPage';
import LoginModal from './components/LoginModal';
import EditClubModal from './components/EditClubModal';
import CreateEventModal from './components/CreateEventModal';
import OnboardingModal from './components/OnboardingModal';
import NotificationToastContainer from './components/NotificationToastContainer';
import NotificationCenter from './components/NotificationCenter';
import ShareModal from './components/ShareModal';
import CreateClubModal from './components/CreateClubModal';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('home'); // 'home' or a club id
  
  const [clubs, setClubs] = useState<Club[]>(initialClubs);
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);


  const [isLoginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [rsvpedEvents, setRsvpedEvents] = useState<Set<string>>(new Set());
  
  const [isEditClubModalOpen, setEditClubModalOpen] = useState<boolean>(false);
  const [isCreateEventModalOpen, setCreateEventModalOpen] = useState<boolean>(false);
  const [isCreateClubModalOpen, setCreateClubModalOpen] = useState<boolean>(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  
  const [isOnboardingModalOpen, setOnboardingModalOpen] = useState<boolean>(false);
  
  // Notification state
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isNotificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const [remindersSent, setRemindersSent] = useState<Set<string>>(new Set());

  // Share Modal state
  const [isShareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [shareContent, setShareContent] = useState<{ title: string; text: string }>({ title: '', text: '' });


  // Simulated RSVP counts for the admin dashboard
  const [rsvpCounts, setRsvpCounts] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    // Simulate initial RSVP counts for existing events
    const initialCounts = new Map<string, number>();
    initialEvents.forEach(event => {
      initialCounts.set(event.id, Math.floor(Math.random() * 150) + 10);
    });
    setRsvpCounts(initialCounts);
  }, []);

  const addNotification = (message: string, type: NotificationType, link?: string) => {
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      message,
      type,
      timestamp: new Date(),
      isRead: false,
      link,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Effect to check for event reminders
  useEffect(() => {
    const now = new Date();
    const oneDay = 24 * 60 * 60 * 1000;
    
    rsvpedEvents.forEach(eventId => {
      if (remindersSent.has(eventId)) return;

      const event = events.find(e => e.id === eventId);
      if (event) {
        const eventTime = event.date.getTime();
        if (eventTime > now.getTime() && eventTime - now.getTime() < oneDay) {
          addNotification(
            `Reminder: "${event.title}" starts tomorrow at ${event.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`,
            NotificationType.EVENT_REMINDER,
            event.clubId
          );
          setRemindersSent(prev => new Set(prev).add(eventId));
        }
      }
    });
  }, [rsvpedEvents, events, remindersSent]);


  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setLoginModalOpen(false);

    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (!hasSeenOnboarding) {
      setOnboardingModalOpen(true);
      localStorage.setItem('hasSeenOnboarding', 'true');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home'); // Go to home on logout
  };
  
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleRsvp = useCallback((event: Event) => {
    if (!currentUser) {
      setLoginModalOpen(true);
      return;
    }
    setRsvpedEvents(prev => new Set(prev).add(event.id));
    // Increment the simulated count for the admin dashboard
    setRsvpCounts(prev => new Map(prev).set(event.id, (prev.get(event.id) || 0) + 1));
    addNotification(`You are registered for "${event.title}"!`, NotificationType.RSVP_SUCCESS, event.clubId);
  }, [currentUser]);

  const handleOpenEditClub = (club: Club) => {
    setEditingClub(club);
    setEditClubModalOpen(true);
  };

  const handleUpdateClub = (updatedClub: Club) => {
    setClubs(prevClubs => prevClubs.map(c => c.id === updatedClub.id ? updatedClub : c));
    setEditClubModalOpen(false);
    setEditingClub(null);
  };

  const handleCreateEvent = (newEvent: Omit<Event, 'id'>) => {
    const clubName = clubs.find(c => c.id === newEvent.clubId)?.name || 'A club';
    const eventWithId = { ...newEvent, id: `evt${Date.now()}` };
    setEvents(prevEvents => [eventWithId, ...prevEvents].sort((a,b) => a.date.getTime() - b.date.getTime()));
    // Initialize its RSVP count
    setRsvpCounts(prev => new Map(prev).set(eventWithId.id, 0));
    setCreateEventModalOpen(false);
    addNotification(`New Event from ${clubName}: "${eventWithId.title}"`, NotificationType.NEW_ANNOUNCEMENT, newEvent.clubId);
  };

  const handleCreateClub = (newClubData: Omit<Club, 'id'>) => {
    const newClub: Club = {
      ...newClubData,
      id: `club-${Date.now()}`,
    };
    setClubs(prev => [newClub, ...prev]);
    setCreateClubModalOpen(false);
    addNotification(`New club "${newClub.name}" has been created!`, NotificationType.NEW_ANNOUNCEMENT);
  };

  const handleDeleteClub = (clubId: string) => {
    // Remove the club and all its associated data
    setClubs(prev => prev.filter(c => c.id !== clubId));
    setEvents(prev => prev.filter(e => e.clubId !== clubId));
    setChatMessages(prev => prev.filter(m => m.clubId !== clubId));
    // Note: In a real app, reviews and RSVP data would also be cleaned up from the backend.
    handleNavigate('home');
  };

  const handleMarkNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }

  const handleNotificationClick = (link: string) => {
    setNotificationCenterOpen(false);
    handleNavigate(link);
  };
  
  const handleShare = (title: string, text: string) => {
    setShareContent({ title, text });
    setShareModalOpen(true);
  };

  const handleSendMessage = (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const handleTogglePinMessage = (messageId: string) => {
    setChatMessages(prev =>
      prev.map(msg =>
        msg.id === messageId ? { ...msg, isPinned: !msg.isPinned } : msg
      )
    );
  };

  const handleAddReview = (eventId: string, rating: number, comment?: string) => {
    if (!currentUser) {
      setLoginModalOpen(true);
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      eventId,
      author: currentUser.email.split('@')[0],
      rating,
      comment,
      timestamp: new Date(),
    };

    setReviews(prev => [newReview, ...prev]);
  };

  const selectedClub = clubs.find(club => club.id === currentPage);
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Header 
        user={currentUser}
        onLoginClick={() => setLoginModalOpen(true)}
        onLogoutClick={handleLogout}
        onHomeClick={() => handleNavigate('home')}
        onOpenOnboardingClick={() => setOnboardingModalOpen(true)}
        onToggleNotifications={() => setNotificationCenterOpen(prev => !prev)}
        unreadNotificationCount={unreadNotifications}
      />
      <main className="flex-grow container mx-auto px-4 py-8">
        {currentPage === 'home' ? (
          <HomePage 
            clubs={clubs} 
            events={events}
            onClubClick={handleNavigate}
            onRsvp={handleRsvp}
            rsvpedEvents={rsvpedEvents}
            user={currentUser}
            rsvpCounts={rsvpCounts}
            reviews={reviews}
            onAddReview={handleAddReview}
            onShare={handleShare}
            onCreateClubClick={() => setCreateClubModalOpen(true)}
          />
        ) : selectedClub ? (
          <ClubPage 
            club={selectedClub}
            events={events.filter(e => e.clubId === selectedClub.id)}
            messages={chatMessages.filter(m => m.clubId === selectedClub.id)}
            user={currentUser}
            onRsvp={handleRsvp}
            rsvpedEvents={rsvpedEvents}
            onBackToHome={() => handleNavigate('home')}
            onEditClub={handleOpenEditClub}
            onCreateEvent={() => setCreateEventModalOpen(true)}
            onShare={handleShare}
            onSendMessage={handleSendMessage}
            onTogglePin={handleTogglePinMessage}
            reviews={reviews}
            onAddReview={handleAddReview}
            onDeleteClub={handleDeleteClub}
          />
        ) : (
           <HomePage 
            clubs={clubs} 
            events={events}
            onClubClick={handleNavigate}
            onRsvp={handleRsvp}
            rsvpedEvents={rsvpedEvents}
            user={currentUser}
            rsvpCounts={rsvpCounts}
            reviews={reviews}
            onAddReview={handleAddReview}
            onShare={handleShare}
            onCreateClubClick={() => setCreateClubModalOpen(true)}
          />
        )}
      </main>
      <Footer />
      
      <NotificationToastContainer notifications={notifications} />

      {isNotificationCenterOpen && (
        <NotificationCenter 
          notifications={notifications}
          onClose={() => setNotificationCenterOpen(false)}
          onMarkAllAsRead={handleMarkNotificationsAsRead}
          onClearAll={() => setNotifications([])}
          onNotificationClick={handleNotificationClick}
        />
      )}

      {isLoginModalOpen && (
        <LoginModal 
          onClose={() => setLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
      
      {isShareModalOpen && (
        <ShareModal
            onClose={() => setShareModalOpen(false)}
            shareTitle={shareContent.title}
            shareText={shareContent.text}
        />
      )}

      {isEditClubModalOpen && editingClub && (
        <EditClubModal
          club={editingClub}
          onClose={() => setEditClubModalOpen(false)}
          onUpdate={handleUpdateClub}
        />
      )}

      {isCreateEventModalOpen && selectedClub && (
        <CreateEventModal
          clubId={selectedClub.id}
          onClose={() => setCreateEventModalOpen(false)}
          onCreate={handleCreateEvent}
        />
      )}

      {isOnboardingModalOpen && (
        <OnboardingModal
          onClose={() => setOnboardingModalOpen(false)}
        />
      )}

      {isCreateClubModalOpen && (
        <CreateClubModal
          onClose={() => setCreateClubModalOpen(false)}
          onCreate={handleCreateClub}
        />
      )}
    </div>
  );
};

export default App;