import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { Footer } from '../components/Footer';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  features: string[];
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'YardPilot Pro',
    price: 2499,
    description: 'Täyden palvelun robotti kaikille pihatöille. Nurmenleikkaus, lumenauraus, hiekotus ja lehtien keräys. Suunnittele omasi!',
    features: [
      'Nurmenleikkaus',
      'Lumenauraus',
      'Hiekotus',
      'Lehtien keräys',
      'Älypuhelinsovellus',
      '24/7 asiakastuki',
      '5 vuoden takuu',
      'Räätälöitävä konfiguraatio'
    ],
    image: '/ChatGPT Image 5. marrask. 2025 klo 14.38.51.png'
  },
  {
    id: 3,
    name: 'YardPilot Winter',
    price: 1899,
    description: 'Erikoistunut talvikäyttöön. Lumenauraus ja hiekotus automaattisesti.',
    features: [
      'Lumenauraus',
      'Hiekotus',
      'Lämpötila-anturit',
      'Älypuhelinsovellus',
      '24/7 asiakastuki',
      '3 vuoden takuu'
    ],
    image: '/ChatGPT Image 5. marrask. 2025 klo 14.38.51.png'
  }
];

export function ProductsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    } else {
      setCart(cart.filter(item => item.id !== productId));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <>
      <div className="bg-gradient-to-br from-gray-50 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Tuotteet</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Valitse sinulle sopiva YardPilot-malli. Kaikki mallit sisältävät älypuhelinohjaimen ja huollon.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition">
                <div className="aspect-video bg-gradient-to-br from-emerald-50 to-white p-8 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-3xl font-bold text-emerald-600 mb-4">{product.price}€</p>
                  <p className="text-gray-600 mb-6">{product.description}</p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <Check size={18} className="text-emerald-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full px-6 py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={20} />
                    Lisää ostoskoriin
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <ShoppingCart className="text-emerald-600" size={28} />
                <h2 className="text-3xl font-bold text-gray-900">Ostoskori</h2>
              </div>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{item.name}</h3>
                      <p className="text-gray-600">{item.price}€ x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-emerald-600 text-lg">
                        {item.price * item.quantity}€
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        >
                          -
                        </button>
                        <button
                          onClick={() => addToCart(item)}
                          className="px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold text-gray-900">Yhteensä:</span>
                  <span className="text-3xl font-bold text-emerald-600">{getTotalPrice()}€</span>
                </div>
                <button className="w-full px-8 py-4 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition text-lg">
                  Siirry maksamaan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
