import { motion } from "framer-motion";

interface ShinyTextProps {
    text: string;
    className?: string;
}

export const ShinyText = ({ text, className = "" }: ShinyTextProps) => {
    return (
        <motion.span
            className={`relative inline-block overflow-hidden ${className}`}
            initial={{ backgroundPosition: "200% center" }}
            animate={{ backgroundPosition: "-200% center" }}
            transition={{
                repeat: Infinity,
                duration: 3,
                ease: "linear",
            }}
            style={{
                backgroundImage: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
            }}
        >
            {text}
        </motion.span>
    );
};
