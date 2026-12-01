import { useEffect, useState } from "react";
import PropTypes from "prop-types";

function HomeImageBanner({ label, photos }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (
      photos.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % photos.length);
    }, 5600);

    return () => window.clearInterval(intervalId);
  }, [photos.length]);

  return (
    <section aria-label={label} className="home-photo-banner">
      <div className="home-photo-window">
        <div
          className="home-photo-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {photos.map((photo) => (
            <figure className="home-photo-slide" key={photo.src}>
              <img
                alt={photo.alt}
                decoding="async"
                loading="lazy"
                src={photo.src}
              />
            </figure>
          ))}
        </div>
      </div>
      <div aria-label="Seleziona una foto" className="home-photo-indicators">
        {photos.map((photo, index) => (
          <button
            aria-label={`Mostra foto ${index + 1} di ${photos.length}`}
            aria-pressed={activeIndex === index}
            className={`home-photo-indicator ${
              activeIndex === index ? "is-active" : ""
            }`}
            key={photo.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}

HomeImageBanner.propTypes = {
  label: PropTypes.string.isRequired,
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      alt: PropTypes.string.isRequired,
      src: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default HomeImageBanner;
