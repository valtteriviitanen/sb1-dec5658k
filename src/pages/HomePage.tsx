import { ChevronRight, Zap, Shield, Leaf, Clock, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Footer } from '../components/Footer';

export function HomePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await supabase.from('contact_requests').insert([{ email }]);
        setSubmitted(true);
        setEmail('');
        setTimeout(() => setSubmitted(false), 3000);
      } catch (error) {
        console.error('Error saving contact request:', error);
      }
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white pt-20 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Nauti pihastasi, <span className="text-emerald-600">me hoidamme loput.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                YardPilot hoitaa nurmen leikkauksen, hiekotuksen, lumen auraamisen ja lehtien keräyksen automaattisesti, jotta sinulla on enemmän aikaa tärkeille asioille.
              </p>
              <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="anna@sahkoposti.fi"
                  className="flex-1 px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition flex items-center gap-2"
                >
                  Jätä yhteydenotto pyyntö <ChevronRight size={20} />
                </button>
              </form>
              {submitted && (
                <p className="text-emerald-600 font-medium">Kiitos! Otamme sinuun pian yhteyttä.</p>
              )}
            </div>
            <div>
              <img src="/ChatGPT Image 5. marrask. 2025 klo 14.38.51.png" alt="YardPilot" className="w-full rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mitä YardPilot tekee?</h2>
            <p className="text-xl text-gray-600">Täydellinen ratkaisu kaikille pihatöillesi ympäri vuoden</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl border border-emerald-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Nurmen leikkaus</h3>
              <p className="text-gray-600">Tehokas ja tasainen leikkaus ainakun haluat. Optimoitava kasvun mukaan automaattisesti.</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border border-blue-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Hiekotus</h3>
              <p className="text-gray-600">Tasainen hiekotus talveksi. Turvallinen ja tehokas liukkaille pihoille</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-xl border border-cyan-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lumen aumaaminen</h3>
              <p className="text-gray-600">Nopea ja tehokas lumenauraaja. Aina valmiina talvella auttamaan.</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-xl border border-amber-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lehtien keräys</h3>
              <p className="text-gray-600">Tehokas lehtien keräys. Pihasi pysyy siistinä ympäri vuoden.</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-xl border border-green-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Saatavilla kellonympäri</h3>
              <p className="text-gray-600">Robotti toimii, säästä ja kellonajasta huolimatta. Sinun ei koskaan tarvitse huolehtia pihastasi.</p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-xl border border-teal-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Älypuhelinohjainta</h3>
              <p className="text-gray-600">Hallitse robottiasi sovelluksen kautta. Saat ilmoitukset kun työt ovat valmiit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Miksi valita YardPilot?</h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Säästä aikaa</h3>
                    <p className="text-gray-600">Et enää käytä tunteja pihatöihin. Robotti hoitaa kaiken automaattisesti.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Säästä rahaa</h3>
                    <p className="text-gray-600">Halvempi kuin ammattilaisen palkkaaminen. Yksi kertaluonteinen investointi.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Ympäristöystävällinen</h3>
                    <p className="text-gray-600">Sähköllä toimiva, nolla päästöjä. Turvallinen perheellesi ja ympäristölle.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Luotettava ja turvallinen</h3>
                    <p className="text-gray-600">Älykäät tunnistimet estävät vahingot. Voit olla täysin huoleton.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-12 text-white shadow-xl">
              <h3 className="text-3xl font-bold mb-6">Ota yhteyttä nyt</h3>
              <p className="text-emerald-50 mb-8"> Hanki Prototyyppi nyt ja jätä pihatyöt robotille</p>
              <button className="w-full px-6 py-4 bg-white text-emerald-600 rounded-lg font-bold hover:bg-emerald-50 transition text-lg">
                Kokeilujakso ilmaiseksi
              </button>
              <p className="text-emerald-50 text-sm mt-4">Hanki heti</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
