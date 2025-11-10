import { useState, useEffect } from 'react';
import { AdminDashboard } from './AdminDashboard';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';
import { Navigation } from './components/Navigation';

type Page = 'home' | 'products' | 'news' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdminPage, setIsAdminPage] = useState(false);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin') {
      setIsAdminPage(true);
    }
  }, []);

  if (isAdminPage) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'news' && <NewsPage />}
      {currentPage === 'contact' && <ContactPage />}
    </div>
  );
}

export default App;
