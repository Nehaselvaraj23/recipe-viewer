import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar'; // ← import your Navbar

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Recipe Viewer',
  description: 'Browse and save your favorite recipes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar /> {/* ← Add the Navbar here */}
        <main className="min-h-screen bg-gray-100 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
