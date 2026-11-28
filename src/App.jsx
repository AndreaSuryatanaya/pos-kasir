import React from 'react';
import POS from './pages/POS';

function App() {
  return (
    <div className='min-h-screen p-4 md:p-8'>
      <header className='bg-[#ff00ff] border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 mb-12 -rotate-1'>
        <h1 className='text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]'>
          POS KASIR BRUTAL
        </h1>
      </header>
      <main>
        <POS />
      </main>
    </div>
  );
}

export default App;
