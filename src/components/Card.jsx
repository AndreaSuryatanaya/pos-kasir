import React from 'react';

export const Card = ({ children, title }) => (
  <div className="border-3 border-black shadow-brutal bg-white p-4">
    {title && <h2 className="text-xl font-black mb-4 uppercase border-b-3 border-black pb-2">{title}</h2>}
    {children}
  </div>
);
