
import React from 'react';
import { Club } from '../types';

interface ClubCardProps {
  club: Club;
  onClick: () => void;
}

const ClubCard: React.FC<ClubCardProps> = ({ club, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="text-5xl mb-4">{club.icon}</div>
      <h3 className="text-2xl font-bold text-gray-800">{club.name}</h3>
      <p className="text-gray-600 mt-2">{club.tagline}</p>
    </div>
  );
};

export default ClubCard;