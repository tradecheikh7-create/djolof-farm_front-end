import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
// import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Djolof Farm - La ferme du futur',
  description: 'Produits bio et traçables du Sénégal',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <AuthProvider>
          <Chatbot />
          <CartProvider>
            {/* <TopBar /> ← AJOUTEZ LE TOPBAR ICI */}
            <Header />
            {/* AUGMENTEZ LE PT-20 À PT-24 POUR COMPENSER LE TOPBAR */}
            <main className="pt-24 min-h-screen bg-white">
              {/* CONTAINER PROFESSIONNEL */}
              <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                {children}
              </div>
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}