import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { Footer } from '../components/Footer';
import { supabase } from '../lib/supabase';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await supabase.from('contact_requests').insert([{ email: formData.email }]);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error saving contact request:', error);
    }
  };

  return (
    <>
      <div className="bg-gradient-to-br from-gray-50 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Ota yhteyttä</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Haluatko tietää lisää YardPilotista? Ota meihin yhteyttä, niin autamme sinua löytämään parhaan ratkaisun.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Lähetä viesti</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-700 font-medium">
                      Kiitos viestistäsi! Otamme sinuun yhteyttä pian.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nimi
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Matti Meikäläinen"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sähköposti
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="matti@esimerkki.fi"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Puhelinnumero
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+358 40 123 4567"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Viesti
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Kerro meille miten voimme auttaa..."
                      rows={6}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition flex items-center justify-center gap-2 text-lg"
                  >
                    <Send size={20} />
                    Lähetä viesti
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Yhteystiedot</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Sähköposti</h3>
                      <a href="mailto:info@yardpilot.fi" className="text-gray-600 hover:text-emerald-600 transition">
                        info@yardpilot.fi
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Puhelin</h3>
                      <a href="tel:+358401234567" className="text-gray-600 hover:text-emerald-600 transition">
                        +358 40 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-amber-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Osoite</h3>
                      <p className="text-gray-600">
                        YardPilot Oy<br />
                        Innovaatiokatu 5<br />
                        00100 Helsinki
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Aukioloajat</h3>
                <div className="space-y-3 text-emerald-50">
                  <div className="flex justify-between">
                    <span>Maanantai - Perjantai</span>
                    <span className="font-semibold text-white">9:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lauantai</span>
                    <span className="font-semibold text-white">10:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunnuntai</span>
                    <span className="font-semibold text-white">Suljettu</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-emerald-500">
                  <p className="text-emerald-50 text-sm">
                    Huom! Hätätilanteet: 24/7 asiakastuki saatavilla puhelimitse YardPilot Pro -asiakkaille.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
