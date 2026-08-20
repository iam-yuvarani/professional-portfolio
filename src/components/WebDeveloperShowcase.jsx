
import { useEffect, useState } from "react";
import "./WebDeveloperShowcase.css";

import web1 from "../assets/web1.jpeg";
import web2 from "../assets/web2.png";
import web3 from "../assets/web3.png";
import web4 from "../assets/web4.jpeg";
import web5 from "../assets/web5.png";
import web6 from "../assets/web6.png";

const skillflowItems = [
  {
    number: "01",
    title: "CREATING",
    description: "This can focus on your creative side rather than programming.",
    image: web1,
  },
  {
    number: "02",
    title: "RESPONSIVE",
    description: "Beautiful experiences on every screen.",
    image: web2,
  },
  {
    number: "03",
    title: "PERFORMANCE",
    description: "Fast and smooth websites that feel effortless.",
    image: web3,
  },
  {
    number: "04",
    title: "CHALLENGE",
    description: "Every problem is an opportunity to learn.N",
    image: web4,
  },
  {
    number: "05",
    title: "INTERACTION",
    description: "Thoughtful motion that brings interfaces to life.",
    image: web5,
  },
  {
    number: "06",
    title: "DEVELOPMENT",
    description: "Turning ideas into polished digital experiences.",
    image: web6,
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
    <section className="skillflow-area">

      {/* HEADER */}

      <div className="skillflow-header">

        <div className="skillflow-heading">
          <h2>
           Learning Today. Building Tomorrow.
          </h2>
        </div>

        <div className="skillflow-summary">

          <p>
           I’m focused on building modern, responsive experiences while continuously expanding my skills in technology and development.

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

              <div className="skillflow-overlay"></div>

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
