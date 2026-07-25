import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-900/50 py-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-lg font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">TeluguBridge</h3>
          <p className="text-gray-400">Breaking Language Barriers for Telugu Speakers. An AI-powered solution for seamless communication.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4 text-white">Project Details</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Hackathon Project</li>
            <li>Built with React & FastAPI</li>
            <li>Powered by AI</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4 text-white">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>support@telugubridge.ai</li>
            <li>Hyderabad, India</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/10 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} TeluguBridge. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
