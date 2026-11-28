import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Kopi Hitam', price: 15000 },
  { id: 2, name: 'Roti Bakar', price: 20000 },
  { id: 3, name: 'Nasi Goreng', price: 25000 },
  { id: 4, name: 'Teh Manis', price: 5000 },
];

const POS = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Product List */}
      <div className="md:col-span-2">
        <h1 className="text-4xl font-black mb-8 uppercase">Menu Item</h1>
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map(p => (
            <Card key={p.id}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-lg">{p.name}</p>
                  <p className="text-gray-600">Rp {p.price.toLocaleString()}</p>
                </div>
                <Button onClick={() => addToCart(p)} variant="blue">+</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div>
        <Card title="Keranjang">
          <div className="flex flex-col gap-4">
            {cart.length === 0 && <p className="text-gray-400 italic">Kosong...</p>}
            {cart.map(item => (
              <div key={item.cartId} className="flex justify-between items-center border-b-2 border-black pb-2 border-dashed">
                <span>{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold">Rp {item.price.toLocaleString()}</span>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-red-600 font-black">X</button>
                </div>
              </div>
            ))}
            
            <div className="mt-4 pt-4 border-t-3 border-black">
              <div className="flex justify-between text-xl font-black uppercase">
                <span>Total</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
              <Button variant="primary" onClick={() => alert('Bayar: Rp ' + total)} className="w-full mt-6">BAYAR SEKARANG</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default POS;
