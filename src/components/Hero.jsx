import { motion } from "framer-motion";
import LightTunnel from "./LightTunnel";
import textImage from "../assets/text-image.png";

import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">

            {/* Animated Background */}
            <div className="light-tunnel-container">
                <LightTunnel
                    cableColor="#A855F7"
                    pulseColor="#A855F7"
                    tunnelColor="#5227FF"
                    tunnelOpacity={0}
                    speed={0.1}
                    flowDirection="outward"
                    pulseSpeed={2}
                    pulseLength={0.28}
                    pulseBlend={1}
                    pulseWidth={1}
                    cableCount={20}
                    thickness={0.35}
                    rimWidth={0.15}
                    waviness={0.3}
                    sway={0.5}
                    size={1}
                    centerX={0}
                    centerY={0}
                    glow={1}
                    fadeNear={0.5}
                    fadeFar={2}
                    brightness={1}
                    colorVariance
                    grain
                    grainIntensity={0.05}
                    opacity={1}
                    mouseInteraction
                    mouseStrength={0.1}
                />
            </div>

            {/* Hero Content */}
            <div className="hero-content">

                <motion.p
                    className="hero-small-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    I’M YUVARANI
                </motion.p>

                <div className="heading-mask">
                    <motion.h1
                        className="image-text"
                        style={{
                            backgroundImage: `url(${textImage})`,
                        }}
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{
                            duration: 1.2,
                            delay: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        FRONTEND DEVELOPER
                        
                        
                    </motion.h1>
                </div>
                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                  I’m a passionate developer who turns ideas into modern, interactive, and user-friendly web experiences.

                </motion.p>

                <motion.a
                    href="#work"
                    className="hero-button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    Explore My Work →
                </motion.a>

            </div>

        </section>
    );
}

export default Hero;