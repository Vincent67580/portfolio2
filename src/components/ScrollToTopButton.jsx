import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 700);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Remonter en haut de la page"
      title="Remonter en haut"
      className={`scroll-to-top-btn ${isVisible ? 'visible' : ''}`}
    >
      <Icon icon="mdi:arrow-up" width="24" />
    </button>
  );
}

export default ScrollToTopButton;
