import React, { useState } from 'react';
import { Event, Club, Review, User } from '../types';

interface EventCardProps {
  event: Event;
  club: Club;
  onRsvp: (event: Event) => void;
  isRsvped: boolean;
  onShare: (event: Event) => void;
  reviews: Review[];
  user: User | null;
  onAddReview: (eventId: string, rating: number, comment?: string) => void;
}

const StarRating: React.FC<{ rating: number; onRating?: (rating: number) => void }> = ({ rating, onRating }) => {
  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={onRating ? () => onRating(star) : undefined}
          className={`text-2xl transition-colors ${onRating ? 'cursor-pointer hover:text-yellow-500' : ''} ${
            star <= rating ? 'text-google-yellow' : 'text-gray-300'
          }`}
          disabled={!onRating}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};


const EventCard: React.FC<EventCardProps> = ({ event, club, onRsvp, isRsvped, onShare, reviews, user, onAddReview }) => {
  const formattedDate = event.date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = event.date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const [userRating, setUserRating] = useState(0);
  const [userComment, setUserComment] = useState('');
  
  const isPastEvent = new Date() > event.date;
  const userHasReviewed = user && reviews.some(r => r.author === user.email.split('@')[0]);
  const canShowReviewForm = isPastEvent && isRsvped && user && !userHasReviewed;
  
  const averageRating = reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : 0;
  const latestReview = reviews.length > 0 ? reviews.sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime())[0] : null;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userRating === 0) {
      alert('Please select a rating by clicking on a star.');
      return;
    }
    onAddReview(event.id, userRating, userComment);
    setUserRating(0);
    setUserComment('');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col transition-shadow hover:shadow-lg">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-1/3 bg-very-light-gray text-gray-800 p-6 flex flex-col justify-center items-center text-center">
          <div className="text-5xl mb-2">{club.icon}</div>
          <h4 className="font-bold text-lg">{club.name}</h4>
        </div>
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{event.title}</h3>
            <div className="text-sm text-gray-500 mt-2 flex items-center space-x-4 flex-wrap">
              <span>🗓️ {formattedDate}</span>
              <span>⏰ {formattedTime}</span>
            </div>
            <p className="mt-4 text-gray-700">{event.description}</p>

            {(event.photoUrl || event.pdfUrl || event.linkUrl) && (
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center space-x-4 flex-wrap">
                <span className="font-semibold text-sm text-gray-600 mr-2 mb-2">Attachments:</span>
                {event.photoUrl && (
                  <a href={event.photoUrl} target="_blank" rel="noopener noreferrer" className="text-strong-blue hover:underline flex items-center space-x-1 mb-2">
                    <span>🖼️ Photo</span>
                  </a>
                )}
                {event.pdfUrl && (
                  <a href={event.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-strong-blue hover:underline flex items-center space-x-1 mb-2">
                    <span>📄 PDF</span>
                  </a>
                )}
                {event.linkUrl && (
                  <a href={event.linkUrl} target="_blank" rel="noopener noreferrer" className="text-strong-blue hover:underline flex items-center space-x-1 mb-2">
                    <span>🔗 Link</span>
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row justify-end items-center gap-4">
            <button
              onClick={() => onShare(event)}
              className="font-bold py-2 px-6 rounded-lg transition duration-200 text-center w-full sm:w-auto bg-google-yellow text-gray-800 hover:bg-yellow-400 flex items-center justify-center space-x-2"
              aria-label="Share this event"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
                <span>Share</span>
            </button>
            {event.registrationLink && (
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold py-2 px-6 rounded-lg transition duration-200 text-center w-full sm:w-auto bg-google-yellow text-gray-800 hover:bg-yellow-400"
              >
                Register Now
              </a>
            )}
            {!isPastEvent && (
              <button
                onClick={() => onRsvp(event)}
                disabled={isRsvped}
                className={`font-bold py-2 px-6 rounded-lg transition duration-200 text-center w-full sm:w-auto ${
                  isRsvped
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-google-blue text-white hover:bg-strong-blue'
                }`}
              >
                {isRsvped ? "RSVP'd ✔️" : 'RSVP (In-App)'}
              </button>
            )}
          </div>
        </div>
      </div>
      
      {(isPastEvent && (reviews.length > 0 || canShowReviewForm)) && (
        <div className="bg-very-light-gray p-6 border-t border-gray-200">
          <h4 className="font-bold text-lg text-gray-800 mb-4">Feedback & Ratings</h4>

          {reviews.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-4">
                <StarRating rating={averageRating} />
                <span className="font-bold text-gray-800">{averageRating.toFixed(1)}</span>
                <span className="text-sm text-gray-500">({reviews.length} reviews)</span>
              </div>
              {latestReview && latestReview.comment && (
                <div className="bg-white p-3 rounded-md italic border-l-4 border-gray-300">
                  <p className="text-gray-700">"{latestReview.comment}"</p>
                  <p className="text-right text-sm font-semibold text-gray-500 mt-1">- {latestReview.author}</p>
                </div>
              )}
            </div>
          )}

          {canShowReviewForm && (
            <form onSubmit={handleReviewSubmit} className="space-y-3 bg-white p-4 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-800">Enjoyed the event? Leave a review!</p>
              <StarRating rating={userRating} onRating={setUserRating} />
              <textarea
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                placeholder="Share your thoughts... (optional)"
                rows={3}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 text-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-google-blue focus:border-google-blue sm:text-sm"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-google-green text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-200"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default EventCard;