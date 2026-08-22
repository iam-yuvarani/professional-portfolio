import { useRef, useState } from "react";
import "./DeveloperShowcase.css";

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpeg";
import image3 from "../assets/image3.webp";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.webp";
import image6 from "../assets/image6.avif";
import image7 from "../assets/image7.webp";
import image8 from "../assets/image8.jpg";

const developerCards = [
 {
    title: "HTML",
    description:
      "Building the structure of modern webpages using semantic HTML elements, tags, forms, links, and clean document structure.",
    image: image1,
  },

  {
    title: "CSS",
    description:
      "Creating beautiful and responsive interfaces using layouts, animations, typography, colors, spacing, and modern CSS techniques.",
    image: image2,
  },

  {
    title: "JavaScript",
    description:
      "Adding interactivity and dynamic functionality through JavaScript, events, DOM manipulation, logic, and modern web features.",
    image: image3,
  },

  {
    title: "React",
    description:
      "Building interactive interfaces with reusable React components, JSX, props, state, hooks, and modern component architecture.",
    image: image4,
  },

  {
    title: "Java",
    description:
      "Developing programming solutions using Java concepts such as classes, objects, methods, inheritance, and object-oriented programming.",
    image: image5,
  },

  {
    title: "Python",
    description:
      "Writing clean Python programs for automation, data processing, problem solving, and building practical applications.",
    image: image6,
  },

  {
    title: "MySQL",
    description:
      "Working with relational databases using SQL queries, tables, relationships, data management, and database operations.",
    image: image7,
  },

  {
    title: "Git & GitHub",
    description:
      "Managing code with Git through commits, branches, merges, repositories, and collaborative development using GitHub.",
    image:image8,
  },
];

function DeveloperShowcase() {
  const sliderRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // 4 cards are visible on laptop
  // 8 total cards - 4 visible = 5 possible positions
  const totalDots = Math.max(
    developerCards.length - 4 + 1,
    1
  );

  const getCardWidth = () => {
    if (!sliderRef.current) return 0;

    const card =
      sliderRef.current.querySelector(
        ".developer-card"
      );

    if (!card) return 0;

    const gap = 28;

    return card.offsetWidth + gap;
  };

  const moveNext = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth = getCardWidth();

    if (!cardWidth) return;

    slider.scrollBy({
      left: cardWidth,
      behavior: "smooth",
    });
  };

  const movePrevious = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth = getCardWidth();

    if (!cardWidth) return;

    slider.scrollBy({
      left: -cardWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth = getCardWidth();

    if (!cardWidth) return;

    const index = Math.round(
      slider.scrollLeft / cardWidth
    );

    setActiveIndex(
      Math.min(
        Math.max(index, 0),
        totalDots - 1
      )
    );
  };

  const moveToDot = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth = getCardWidth();

    if (!cardWidth) return;

    slider.scrollTo({
      left: cardWidth * index,
      behavior: "smooth",
    });
  };

  return (
    <section id="skill" className="developer-showcase">

      {/* ================= HEADER ================= */}
<div className="web-showcase-header">

    <div className="web-showcase-heading">

        <h2>
            SKILL SET..!
        </h2>

        <p>
            I’m a curious developer who enjoys turning ideas into meaningful digital experiences. I’m constantly learning, experimenting with technology, and improving my skills through every project I build.
        </p><br></br>

    </div>

</div>

      {/* ================= CONTENT ================= */}

      <div className="showcase-content">

        {/* ================= IMAGE SLIDER ================= */}

        <div
          className="developer-slider"
          ref={sliderRef}
          onScroll={handleScroll}
        >

          {developerCards.map(
            (card, index) => (
              <article
                className="developer-card"
                key={index}
              >

                <div className="developer-image">

                  <img
                    src={card.image}
                    alt={card.title}
                  />

                  <div className="developer-image-overlay" />

                </div>

                <div className="developer-card-content">

                  <h3>
                    {card.title}
                  </h3>

                  <p>
                    {card.description}
                  </p>

                </div>

              </article>
            )
          )}

        </div>

        {/* ================= CONTROLS BELOW IMAGE ================= */}

        <div className="showcase-controls">

          {/* LEFT DOTS */}

          <div className="showcase-dots">

            {Array.from({
              length: totalDots,
            }).map((_, index) => (

              <button
                key={index}
                className={`dot ${
                  activeIndex === index
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  moveToDot(index)
                }
                aria-label={`Go to slide ${
                  index + 1
                }`}
              />

            ))}

          </div>

          {/* RIGHT ARROWS */}

          <div className="showcase-navi">

            <button
              className="showcase-arrow"
              onClick={movePrevious}
              disabled={activeIndex === 0}
              aria-label="Previous"
            >
              ‹
            </button>

            <button
              className="showcase-arrow"
              onClick={moveNext}
              disabled={
                activeIndex ===
                totalDots - 1
              }
              aria-label="Next"
            >
              ›
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DeveloperShowcase;