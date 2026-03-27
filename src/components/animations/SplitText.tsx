import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

interface SplitTextProps {
    text: string;
    className?: string;
    delay?: number;
}

export const SplitText = ({ text, className = "", delay = 0 }: SplitTextProps) => {
    const characters = text.split("");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    return (
        <span ref={ref} className={`inline-block ${className}`}>
            {characters.map((char, index) => (
                <motion.span
                    key={index}
                    variants={{
                        hidden: { opacity: 0, y: 40 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1],
                                delay: delay + index * 0.04
                            }
                        }
                    }}
                    initial="hidden"
                    animate={controls}
                    className="inline-block whitespace-pre"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
};
