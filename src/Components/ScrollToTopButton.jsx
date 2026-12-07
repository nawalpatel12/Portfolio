import { useEffect, useState } from 'react';

export default function ScrollToTopButton() {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBtn(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      id="scrollTopBtn"
      className={`floating-btn${showBtn ? ' show' : ''}`}
      aria-label="Scroll to top"
      onClick={goTop}
    >
      ↑
    </button>
  );
}