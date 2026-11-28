import React from 'react';

export const Button = ({ children, onClick, variant = 'primary' }) => {
  const base = "border-3 border-black shadow-brutal px-4 py-2 font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all";
  const colors = {
    primary: "bg-yellow-400",
    danger: "bg-red-500",
    blue: "bg-blue-400"
  };
  
  return (
    <button onClick={onClick} className={`${base} ${colors[variant]}`}>
      {children}
    </button>
  );
};
