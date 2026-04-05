import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-12">
      <div className="container mx-auto py-4 px-4 text-center text-slate-600">
        <p>&copy; {new Date().getFullYear()} TheChemHashira. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
