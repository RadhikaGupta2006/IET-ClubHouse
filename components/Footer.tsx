
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-very-light-gray text-gray-600 mt-auto">
      <div className="container mx-auto px-4 py-6 text-center">
        <p>© 2025 IET ClubHouse. A Demo Portal for IET DAVV.</p>
        <p className="text-sm text-gray-500">All data is simulated for demonstration purposes only.</p>
        
        <div className="mt-4 pt-4 border-t border-gray-300 text-sm">
            <p>This project is part of Google Developers Group (GDG) campus initiative.</p>
            <p>Made by Radhika Gupta.</p>
            <p>Connect with me on <a href="https://www.linkedin.com/in/radhika-gupta-533710246" target="_blank" rel="noopener noreferrer" className="font-semibold text-strong-blue hover:underline">LinkedIn</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;