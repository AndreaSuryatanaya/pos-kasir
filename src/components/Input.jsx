import React from 'react';

export const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    {label && <label className="font-bold uppercase text-sm">{label}</label>}
    <input 
      className="border-3 border-black p-2 outline-none focus:bg-yellow-100 transition-colors"
      {...props}
    />
  </div>
);
