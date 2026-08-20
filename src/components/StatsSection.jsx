import { useEffect, useState } from "react";
import "./StatsSection.css";

function Counter({ end, prefix = "", suffix = "" }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        const duration = 2000;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const currentValue = Math.floor(progress * end);

            setCount(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [end]);

    return (
        <span>
            {prefix}
            {count}
            {suffix}
        </span>
    );
}

function StatsSection() {
    return (
        <section className="stats-section">

            <h4>
                Building modern digital experiences with code.
            </h4>

            <div className="stats-container">

                <div className="stat-item">
                    <div className="stat-number">
                        <Counter end={15} suffix="+" />
                    </div>

                    <p>Projects</p>
                </div>


                <div className="stat-item">
                    <div className="stat-number">
                        <Counter end={8}  suffix="+" />
                    </div>

                    <p>Technologies</p>
                </div>


                <div className="stat-item">
                    <div className="stat-number">
                        <Counter end={10} suffix="+" />
                    </div>

                    <p>certifications</p>
                </div>

            </div>

        </section>
    );
}

export default StatsSection;