
import React from 'react';
import { Event } from '../types';

interface CalendarProps {
  events: Event[];
}

const Calendar: React.FC<CalendarProps> = ({ events }) => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const eventDates = new Set(events.map(e => e.date.toDateString()));
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const blanks = Array(firstDayOfWeek).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const monthName = today.toLocaleString('default', { month: 'long' });

  return (
    <div className="bg-very-light-gray p-4 sm:p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-google-blue">{monthName} {year}</h3>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-gray-800">
        {weekdays.map(day => (
          <div key={day} className="font-semibold text-gray-500 text-sm">{day}</div>
        ))}
        {blanks.map((_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map(day => {
          const currentDate = new Date(year, month, day);
          const isToday = currentDate.toDateString() === today.toDateString();
          const hasEvent = eventDates.has(currentDate.toDateString());

          return (
            <div
              key={day}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm relative ${
                isToday ? 'bg-google-blue text-white font-bold' : ''
              } ${!isToday && hasEvent ? 'bg-google-yellow/50 font-semibold' : ''}`}
            >
              {hasEvent && !isToday && <div className="w-1.5 h-1.5 bg-google-red rounded-full absolute top-1.5 right-1.5"></div>}
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;