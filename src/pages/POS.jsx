import React, { useState } from 'react';

const MOCK_PRODUCTS = [
  { id: 1, name: 'KOPI HITAM', price: 15000, color: 'bg-cyan-300' },
  { id: 2, name: 'ROTI BAKAR', price: 20000, color: 'bg-orange-400' },
  { id: 3, name: 'NASI GORENG', price: 25000, color: 'bg-green-400' },
  { id: 4, name: 'TEH MANIS', price: 5000, color: 'bg-pink-400' },
];

const POS = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (p) => setCart([...cart, { ...p, cartId: Date.now() }]);

  return (
    <div className='grid lg:grid-cols-12 gap-8 p-4'>
      <div className='lg:col-span-8 grid sm:grid-cols-2 gap-6'>
        {MOCK_PRODUCTS.map(p => (
            <div key={p.id} className={p.color + ' border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6'}>
              <h3 className='text-3xl font-black mb-2'>{p.name}</h3>
              <p className='text-xl font-bold mb-6'>RP {p.price.toLocaleString()}</p>
              <button onClick={() => addToCart(p)} className='w-full bg-black text-white font-black py-3 border-[4px] border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-1 active:translate-y-1 active:shadow-none'>TAMBAH +</button>
            </div>
        ))}
      </div>
      <div className='lg:col-span-4 bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 rotate-1'>
        <h2 className='text-4xl font-black uppercase mb-6 underline decoration-wavy'>STRUK</h2>
        {cart.map(i => <div key={i.cartId} className='flex justify-between font-bold border-b-2 border-black border-dashed pb-1 mb-2'>{i.name} <span>RP {i.price.toLocaleString()}</span></div>)}
        <div className='bg-black text-white p-4 my-6'>
          <p className='uppercase text-sm font-bold'>Total</p>
          <p className='text-4xl font-black'>RP {cart.reduce((s, i) => s + i.price, 0).toLocaleString()}</p>
        </div>
        <button onClick={() => alert('DIBAYAR!')} className='w-full bg-[#00ff00] border-[4px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] py-4 text-2xl font-black hover:bg-white active:shadow-none active:translate-x-1 active:translate-y-1'>BAYAR CASH</button>
      </div>
    </div>
  );
};

export default POS;
