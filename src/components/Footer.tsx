export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/ChatGPT Image 5. marrask. 2025 klo 15.16.32.png" alt="YardPilot" className="h-8" />
              <span className="text-lg font-bold text-white">YardPilot</span>
            </div>
            <p className="text-sm">Automaattinen pihatyö, jonka olet aina halunnut.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Tuotteet</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">YardPilot Pro</a></li>
              <li><a href="#" className="hover:text-white transition">YardPilot Lite</a></li>
              <li><a href="#" className="hover:text-white transition">Varaosat</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Yritys</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Tietoa meistä</a></li>
              <li><a href="#" className="hover:text-white transition">Blogi</a></li>
              <li><a href="#" className="hover:text-white transition">Yhteystiedot</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Oikeudellinen</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Yksityisyyskäytäntö</a></li>
              <li><a href="#" className="hover:text-white transition">Käyttöehdot</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2025 YardPilot. Kaikki oikeudet pidätetään.</p>
        </div>
      </div>
    </footer>
  );
}
