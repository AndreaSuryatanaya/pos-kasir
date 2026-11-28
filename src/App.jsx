import React from 'react';
import POS from './pages/POS';

function App() {
  return (
    <div className="min-h-screen bg-[#f0f0f0] font-sans selection:bg-pink-300">
      <nav className="bg-white border-b-3 border-black p-4 mb-8">
        <span className="text-2xl font-black uppercase tracking-tighter">POS KASIR BRUTAL v1.0</span>
      </nav>
      <main className="container mx-auto">
        <POS />
      </main>
    </div>
  );
}

export default App;
