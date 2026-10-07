import React, { useRef, useState, useEffect, Suspense } from 'react';
import AutoScrollToTop from '../common/AutoScrollToTop';
import { SEO } from '../common/SEO';
import { ScrollToTop } from '../common/ScrollToTop';
import { Footer } from './Footer';
import { Header } from './Header';

const TawkMessengerReact = React.lazy(() => import('@tawk.to/tawk-messenger-react'));

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const tawkMessengerRef = useRef<any>(null);
  const [loadTawk, setLoadTawk] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoadTawk(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SEO />
      {loadTawk && (
        <Suspense fallback={null}>
          <TawkMessengerReact propertyId="5b3f20734af8e57442dc630b" widgetId="1j9a2r1qe" ref={tawkMessengerRef} />
        </Suspense>
      )}

      {/* <TawkMessengerReact propertyId="66045430a0c6737bd1258124" widgetId="1hq0ehnqs" ref={tawkMessengerRef} onLoad={onLoad} /> */}

      <AutoScrollToTop />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />

      {/* <button
        type="button"
        onClick={() => {
          Tawk_API.toggle();
        }}
        className="flex max-w-40 transform items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm uppercase tracking-wider text-white transition-colors duration-300 hover:bg-blue-500 focus:bg-blue-500 focus:outline-none lg:w-auto"
      >
        button
      </button> */}
      <ScrollToTop />
    </div>
  );
};
