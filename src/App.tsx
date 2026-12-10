import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { CatalogView } from './views/CatalogView';

function StoreShell() {
  const { view } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header />
      {view === 'inicio' && <HomeView />}
      {view === 'productos' && <ProductsView />}
      {view === 'catalogo' && <CatalogView />}
      <Footer />
      <MobileMenuDrawer />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
}
