import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'KOPI HITAM', price: 15000, tag: 'DRINK' },
  { id: 2, name: 'ROTI BAKAR', price: 20000, tag: 'FOOD' },
  { id: 3, name: 'NASI GORENG', price: 25000, tag: 'MEAL' },
  { id: 4, name: 'TEH MANIS', price: 5000, tag: 'DRINK' },
];

const POS = () => {
  const [cart, setCart] = useState([]);
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <div className='grid lg:grid-cols-12 gap-6 min-h-[80vh]'>
      <div className='lg:col-span-8 space-y-6'>
        <div className='grid sm:grid-cols-2 gap-6'>
          {PRODUCTS.map(p => (
            <div key={p.id} className='bg-white neo-brutal neo-brutal-hover p-6 flex flex-col justify-between group'>
              <div>
                <span className='bg-black text-white px-2 py-1 text-xs font-black mb-4 inline-block uppercase'>{p.tag}</span>
                <h3 className='text-3xl font-black leading-none mb-2 tracking-tighter'>{p.name}</h3>
                <p className='text-xl font-bold italic opacity-60'>IDR {p.price.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => setCart([...cart, { ...p, cartId: Date.now() }])}
                className='mt-8 w-full bg-black text-white font-black py-4 border-2 border-black hover:bg-white hover:text-black transition-colors uppercase italic'
              >
                Tambahkan Ke Order
              </button>
            </div>
          ))}
        </div>
      </div>

      <aside className='lg:col-span-4'>
        <div className='bg-[#00ff00] neo-brutal p-6 sticky top-8'>
          <h2 className='text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2 italic'>Order List</h2>
          <div className='space-y-3 mb-10 max-h-[400px] overflow-y-auto pr-2'>
            {cart.map(i => (
              <div key={i.cartId} className='flex justify-between items-end font-bold border-b-2 border-black border-dotted pb-2'>
                <span className='uppercase'>{i.name}</span>
                <div className='flex gap-4 items-center'>
                  <span>{i.price.toLocaleString()}</span>
                  <button onClick={() => setCart(cart.filter(c => c.cartId !== i.cartId))} className='text-xs bg-black text-white px-2'>RMV</button>
                </div>
              </div>
            ))}
          </div>
          <div className='border-t-4 border-black pt-6'>
            <div className='flex justify-between items-baseline mb-6'>
              <span className='text-lg font-black uppercase'>Grand Total</span>
              <span className='text-4xl font-black tracking-tighter underline'>IDR {total.toLocaleString()}</span>
            </div>
            <button className='w-full bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] py-5 text-2xl font-black uppercase italic active:translate-x-1 active:translate-y-1 active:shadow-none'>
              Finalize Payment
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default POS;
