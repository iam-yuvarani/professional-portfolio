import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "What drives me?",
    answer:
      "I’m driven by curiosity and a passion for technology. I enjoy learning new concepts, solving problems, and turning ideas into practical digital experiences."
  },

  {
    question: "How do I build?",
    answer:
      "I focus on clean code, responsive design, simple interfaces, and smooth interactions while continuously improving through hands-on projects."
  },

  {
    question: "What am I working toward?",
    answer:
      "I’m building my skills as a developer, exploring new technologies, and preparing myself for opportunities where I can learn, contribute, and grow."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <section className="faq-section">

      <div className="faq-container">

        {faqData.map((item, index) => (
          <div
            className={`faq-item ${
              openIndex === index ? "faq-open" : ""
            }`}
            key={index}
          >

            <button
              className="faq-question"
              onClick={() => handleToggle(index)}
            >
              <span>{item.question}</span>

              <span className="faq-icon">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default FAQ;