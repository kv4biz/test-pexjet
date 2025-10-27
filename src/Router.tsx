import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Fleet from './pages/Fleet';
import Services from './pages/Services';
import Membership from './pages/Membership';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import EmptyLegResults from './pages/EmptyLegResults';
import RequestQuote from './pages/RequestQuote';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function Router() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Handle popstate (back/forward buttons)
    window.addEventListener('popstate', handleLocationChange);

    // Intercept link clicks
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href) {
        const url = new URL(anchor.href);
        
        // Only handle same-origin links
        if (url.origin === window.location.origin) {
          // Don't intercept hash links on the same page
          if (url.pathname === window.location.pathname && url.hash) {
            return;
          }
          
          e.preventDefault();
          
          if (url.pathname !== window.location.pathname || url.hash) {
            window.history.pushState({}, '', url.pathname + url.hash);
            setCurrentPath(url.pathname);
            window.scrollTo(0, 0);
          }
        }
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Route matching
  if (currentPath === '/fleet') {
    return <Fleet />;
  }
  
  if (currentPath === '/services') {
    return <Services />;
  }

  if (currentPath === '/membership') {
    return <Membership />;
  }

  if (currentPath === '/about') {
    return <About />;
  }

  if (currentPath === '/blog') {
    return <Blog />;
  }

  if (currentPath.startsWith('/blog/')) {
    return <BlogPost />;
  }

  if (currentPath === '/contact') {
    return <Contact />;
  }

  if (currentPath === '/empty-leg-results') {
    return <EmptyLegResults />;
  }

  if (currentPath === '/quote') {
    return <RequestQuote />;
  }

  if (currentPath === '/admin') {
    return <AdminLogin />;
  }

  if (currentPath === '/admin/dashboard') {
    return <AdminDashboard />;
  }

  // Default to home page
  return <Home />;
}
