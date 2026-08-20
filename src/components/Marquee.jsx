import "./Marquee.css";

function Marquee() {
  const skills = [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "REST API",
    "Git",
    "GitHub",
  ];

  return (
    <section className="marquee-section">

      <div className="marquee">
        <div className="marquee-content">

          {skills.map((skill, index) => (
            <span key={index}>
              {skill} <b>✦</b>
            </span>
          ))}

          {skills.map((skill, index) => (
            <span key={`duplicate-${index}`}>
              {skill} <b>✦</b>
            </span>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Marquee;