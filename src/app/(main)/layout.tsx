import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CtaBand } from '@/components/sections/CtaBand';
import { CartDrawer } from '@/components/cart/CartDrawer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <CtaBand />
      <Footer />
      <CartDrawer />
    </>
  );
}
