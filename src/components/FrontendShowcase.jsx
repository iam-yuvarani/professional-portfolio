import { useEffect, useRef, useState } from "react";
import "./FrontendShowcase.css";

import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpeg";
import pic3 from "../assets/pic3.jpeg";
import pic4 from "../assets/pic4.jpeg";
import pic5 from "../assets/pic5.jpeg";
import pic6 from "../assets/pic6.jpeg";

const showcaseData = [
  {
    number: "01",
    title: "SCHOOL",
    pic: pic1,
  },
  {
    number: "02",
    title: "LEARN",
    pic: pic2,
  },
  {
    number: "03",
    title: "COLLEGE",
    pic: pic3,
  },
  {
    number: "04",
    title: "BUILD",
    pic: pic4,
  },
  {
    number: "05",
    title: "GROW",
    pic: pic5,
  },
  {
    number: "06",
    title: "NOW",
    pic: pic6,
  },
];

/* Duplicate first 3 for smooth looping */
const carouselData = [
  ...showcaseData,
  showcaseData[0],
  showcaseData[1],
  showcaseData[2],
];

function FrontendShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [translateX, setTranslateX] = useState(0);

  const containerRef = useRef(null);
  const slideRef = useRef(null);

  /* =========================================
     CALCULATE CENTER POSITION
  ========================================= */

  const updatePosition = () => {
    if (!containerRef.current || !slideRef.current) return;

    const containerWidth =
      containerRef.current.offsetWidth;

    const slideWidth =
      slideRef.current.offsetWidth;

    const gap = window.innerWidth <= 425 ? 0 : 24;

    const position =
      containerWidth / 2 -
      (activeIndex * (slideWidth + gap)) -
      slideWidth / 2;

    setTranslateX(position);
  };


 

  useEffect(() => {
    updatePosition();

    window.addEventListener(
      "resize",
      updatePosition
    );

    return () => {
      window.removeEventListener(
        "resize",
        updatePosition
      );
    };
  }, [activeIndex]);


  /* =========================================
     AUTO SLIDE
  ========================================= */

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, []);
  


  /* =========================================
     LOOP RESET
  ========================================= */

  useEffect(() => {
    if (activeIndex === showcaseData.length) {

      const timeout = setTimeout(() => {

        setIsTransitioning(false);

        setActiveIndex(0);

      }, 1500);

      return () => clearTimeout(timeout);
    }


    if (
      activeIndex === 0 &&
      !isTransitioning
    ) {
      requestAnimationFrame(() => {

        requestAnimationFrame(() => {

          setIsTransitioning(true);

        });

      });
    }

  }, [activeIndex, isTransitioning]);


  /* =========================================
     BUTTON CLICK
  ========================================= */

  const handleClick = (index) => {

    setIsTransitioning(true);

    setActiveIndex(index);

  };


  return (
    <section id="about" className="frontend-showcase">

      {/* =========================
          HEADING
      ========================= */}

      <div className="showcase-heading">

        <h4>
          A LITTLE ABOUT ME..!
        </h4>

        <p>
          From learning the basics to building real-world experiences.
        </p>

      </div>


      {/* =========================
          NAVIGATION
      ========================= */}

      <div className="showcase-navigation">

        {showcaseData.map((item, index) => (

          <button
            key={item.number}
            className={`showcase-item ${activeIndex % showcaseData.length === index
                ? "active"
                : ""
              }`}
            onClick={() => handleClick(index)}
          >

            <span className="showcase-number">
              {item.number}
            </span>

            <span className="showcase-title">
              {item.title}
            </span>

          </button>

        ))}

      </div>


      {/* =========================
          CAROUSEL
      ========================= */}

      <div
        className="showcase-pic-container"
        ref={containerRef}
      >

        <div
          className={`showcase-pic-track ${isTransitioning ? "smooth" : ""
            }`}
          style={{
            transform: `translateX(${translateX}px)`,
          }}
        >

          {carouselData.map((item, index) => {

            const realIndex =
              index % showcaseData.length;

            return (

              <div
                key={`${item.number}-${index}`}
                ref={
                  index === 0
                    ? slideRef
                    : null
                }
                className={`showcase-pic-slide ${realIndex ===
                    activeIndex % showcaseData.length
                    ? "center-pic"
                    : ""
                  }`}
              >

                <img
                  src={item.pic}
                  alt={item.title}
                />

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}

export default FrontendShowcase;