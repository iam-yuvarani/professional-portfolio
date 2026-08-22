
import { useEffect, useState } from "react";
import "./WebDeveloperShowcase.css";

import web1 from "../assets/web1.png";
import web2 from "../assets/web2.png";
import web3 from "../assets/web3.png";
import web4 from "../assets/web4.png";
import web5 from "../assets/web5.jpeg";


const skillflowItems = [
  {
    number: "01",
    title: "E-COMMERCE WEBSITE",
    description: "A modern e-commerce website offering seamless product browsing, smart filtering, wishlist.",
    image: web1,
  },
  {
    number: "02",
    title: "PORTFOLIO",
    description: "Creating, learning, and building something better every day.",
    image: web2,
  },
  {
    number: "03",
    title: "BIRTHDAY WISHES",
    description: "Stay blessed always!",
    image: web3,
  },
  {
    number: "04",
    title: "REGISTRATION SYSTEM",
    description: "A smarter way to register and manage student records.",
    image: web4,
  },
  {
    number: "05",
    title: "EVENT WEBSITE",
    description: "Simple design, smart functionality, better experiences.",
    image: web5,
  },
  
];

const skillflowLoop = [
  ...skillflowItems,
  skillflowItems[0],
  skillflowItems[1],
  skillflowItems[2],
];

function WebDeveloperShowcase() {
  const [skillflowIndex, setSkillflowIndex] = useState(0);
  const [skillflowTransition, setSkillflowTransition] = useState(true);

  useEffect(() => {
    const skillflowTimer = setInterval(() => {
      setSkillflowIndex((current) => current + 1);
    }, 3000);

    return () => clearInterval(skillflowTimer);
  }, []);

  useEffect(() => {
    if (skillflowIndex === skillflowItems.length) {
      const skillflowReset = setTimeout(() => {
        setSkillflowTransition(false);
        setSkillflowIndex(0);
      }, 1500);

      return () => clearTimeout(skillflowReset);
    }

    if (skillflowIndex === 0 && !skillflowTransition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSkillflowTransition(true);
        });
      });
    }
  }, [skillflowIndex, skillflowTransition]);

  const changeSkillflow = (index) => {
    setSkillflowTransition(true);
    setSkillflowIndex(index);
  };

  return (
    <section id="projects" className="skillflow-area">

      {/* HEADER */}

      <div className="skillflow-header">

        <div className="skillflow-heading">
          <h2>
           PROJECTS..!
          </h2>
        </div>

        <div className="skillflow-summary">

          <p>
          Learning Today. Building Tomorrow.

          </p>

          <button
            className="skillflow-button"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
           Explore My Journey
            <span>↗</span>
          </button>

        </div>

      </div>

      {/* CAROUSEL */}

      <div className="skillflow-window">

        <div
          className={`skillflow-track ${
            skillflowTransition
              ? "skillflow-slide-motion"
              : ""
          }`}
          style={{
            transform: `translateX(-${skillflowIndex * 100}vw)`,
          }}
        >

          {skillflowLoop.map((item, index) => (

            <div
              className="skillflow-card"
              key={`${item.number}-${index}`}
            >

              <img
                src={item.image}
                alt={item.title}
                className="skillflow-image"
              />

              

              <div className="skillflow-details">

                <span className="skillflow-number">
                  {item.number}
                </span>

                <h3 className="skillflow-title">
                  {item.title}
                </h3>

                <p className="skillflow-description">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* DOTS */}

      <div className="skillflow-controls">

        <div className="skillflow-dots">

          {skillflowItems.map((item, index) => (

            <button
              key={item.number}
              className={`skillflow-dot ${
                skillflowIndex % skillflowItems.length === index
                  ? "skillflow-dot-current"
                  : ""
              }`}
              onClick={() => changeSkillflow(index)}
              aria-label={`Go to ${item.title}`}
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default WebDeveloperShowcase;
