import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop
 * -------------------------------------------------------------------
 * Resets the window scroll position to the top whenever the route
 * (location.pathname) changes. Without this, navigating to a new page
 * from the sidebar would keep the previous page's scroll position,
 * making the new page open somewhere in the middle instead of the top.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default ScrollToTop;

