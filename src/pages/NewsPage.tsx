import { Calendar, User, ChevronRight } from 'lucide-react';
import { Footer } from '../components/Footer';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
}

const news: NewsArticle[] = [
  {
    id: 1,
    title: 'YardPilot Pro julkaistu - Täydellinen ratkaisu kaikille pihatöille',
    excerpt: 'Olemme ylpeitä esitellessämme YardPilot Pro -mallin, joka yhdistää kaiken tarvitsemasi pihatöiden hoitoon yhteen laitteeseen. Nurmenleikkaus, lumenauraus, hiekotus ja lehtien keräys automaattisesti.',
    date: '12.11.2025',
    author: 'Matti Virtanen',
    image: '/ChatGPT Image 5. marrask. 2025 klo 14.38.51.png'
  },
  {
    id: 2,
    title: 'YardPilot laajentaa Pohjoismaihin',
    excerpt: 'YardPilot aloittaa myynnin Ruotsissa, Norjassa ja Tanskassa. Tavoitteenamme on tuoda automaattinen pihanhoito kaikkiin pohjoismaisiin koteihin. Ennakkotilaukset avataan ensi viikolla.',
    date: '25.11.2025',
    author: 'Mikko Saari',
    image: '/ChatGPT Image 5. marrask. 2025 klo 14.38.51.png'
  }
];

export function NewsPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-gray-50 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Uutiset</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pysy ajan tasalla YardPilotin uusimmista uutisista, päivityksistä ja tarinoista.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition group"
              >
                <div className="aspect-video bg-gradient-to-br from-emerald-50 to-white overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition">
                    {article.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>

                  <button className="flex items-center gap-2 text-emerald-600 font-medium hover:gap-3 transition-all">
                    Lue lisää <ChevronRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
