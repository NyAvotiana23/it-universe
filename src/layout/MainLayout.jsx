import Header from '../components/Header';
import Footer from '../components/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#050818] text-white font-sans">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}