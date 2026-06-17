import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Image() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [direction, setDirection] = useState(0);
    const intervalRef = useRef(null);

    // images
    const images = [
        {
            id: 1,
            src: "https://pngimg.com/uploads/headphones/headphones_PNG7641.png",
            title: "Premium Headphones",
            description:
                "Experience crystal clear sound with noise cancellation technology",
        },
        {
            id: 2,
            src: "https://pngimg.com/uploads/smartwatch/smartwatch_PNG36.png",
            title: "Smart Watch",
            description:
                "Track your fitness and stay connected with latest technology",
        },
        {
            id: 3,
            src: "https://pngimg.com/uploads/earphones/earphones_PNG6993.png",
            title: "Wireless Earbuds",
            description: "True wireless freedom with 24-hour battery life",
        },
        {
            id: 4,
            src: "https://pngimg.com/uploads/gaming_headset/gaming_headset_PNG81.png",
            title: "Gaming Headset",
            description: "7.1 surround sound for ultimate gaming experience",
        },
        {
            id: 5,
            src: "https://pngimg.com/uploads/headphones/headphones_PNG101928.png",
            title: "Studio Headphones",
            description: "Professional grade audio for music production",
        },
    ];


    // animat
    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const stopAutoSlide = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const startAutoSlide = () => {
        stopAutoSlide();
        intervalRef.current = setInterval(() => {
            nextSlide();
        }, 3000);
    };

    useEffect(() => {
        startAutoSlide();
        return () => stopAutoSlide();
    }, []);

    const handleMouseEnter = () => {
        setIsHovered(true);
        stopAutoSlide();
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        startAutoSlide();
    };

    const slideVariants = {
        enter: (direction) => ({
            x: direction === 1 ? 300 : -300,
            opacity: 0,
            scale: 0.5,
            rotateY: direction === 1 ? -90 : 90,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            rotateY: 0,
            transition: {
                duration: 0.6,
                type: "spring",
                stiffness: 200,
                damping: 25,
            },
        },
        exit: (direction) => ({
            x: direction === 1 ? -300 : 300,
            opacity: 0,
            scale: 0.5,
            rotateY: direction === 1 ? 90 : -90,
            transition: {
                duration: 0.5,
            },
        }),
    };
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] to-[#0d1425] font-sans">
            <section className="flex flex-col md:flex-row items-center justify-between px-5 md:px-[5%] py-16 md:py-24 gap-12">
                {/* left-text */}
                <motion.div
                    className="flex-1 min-w-[280px] md:text-left text-center"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >

                    <motion.h1
                        key={currentIndex}
                        className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                    >
                        {images[currentIndex].title}
                    </motion.h1>

                    <motion.p
                        key={`desc-${currentIndex}`}
                        className="text-[#a0a5b5] text-base md:text-lg leading-relaxed mb-8 max-w-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        {images[currentIndex].description}
                    </motion.p>

                    <div className="flex gap-4 justify-center md:justify-start mb-12 flex-wrap">
                        <motion.button
                            className="bg-gradient-to-r from-[#6c63ff] to-[#4a42d4] text-white px-8 py-3 rounded-xl font-medium hover:scale-105 transition-transform"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Shop Now
                        </motion.button>
                        <motion.button
                            className="border border-[#6c63ff] text-[#6c63ff] px-8 py-3 rounded-xl font-medium hover:bg-[#6c63ff]/10 transition"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Learn More
                        </motion.button>
                    </div>

                    <div className="flex gap-8 justify-center md:justify-start flex-wrap">
                        {[
                            { number: "10K+", label: "Happy Customers" },
                            { number: "500+", label: "Products" },
                            { number: "24/7", label: "Support" },
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + idx * 0.1 }}
                            >
                                <div className="text-2xl md:text-3xl font-bold text-white">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-[#6c63ff]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* right-slide */}
                <div
                    className="flex-1 min-w-[280px] flex flex-col items-center"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="relative w-full max-w-md flex justify-center items-center">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="w-full flex flex-col items-center"
                            >
                                <img
                                    src={images[currentIndex].src}
                                    alt={images[currentIndex].title}
                                    className="w-72 h-72 md:w-80 md:h-80 object-contain drop-shadow-2xl bg-transparent"
                                    style={{ background: "transparent" }}
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* back-btn*/}
                        <motion.button
                            onClick={prevSlide}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: isHovered ? 1 : 0,
                                scale: isHovered ? 1 : 0.8,
                            }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#6c63ff] text-white w-10 h-10 rounded-full flex items-center justify-center text-4xl pb-2 pr-1 transition-all duration-300 backdrop-blur-sm border border-white/20 z-10"
                        >
                            ‹  
                        </motion.button>

                        {/* next-btn */}
                        <motion.button
                            onClick={nextSlide}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: isHovered ? 1 : 0,
                                scale: isHovered ? 1 : 0.8,
                            }}
                            transition={{ duration: 0.2 }}
                            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#6c63ff] text-white w-10 h-10 rounded-full flex items-center justify-center text-4xl pb-2 pl-1 transition-all duration-300 backdrop-blur-sm border border-white/20 z-10"
                        >
                            ›
                        </motion.button>
                    </div>

                    {/* dot */}
                    <div className="flex gap-2 mt-8">
                        {images.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setDirection(idx > currentIndex ? 1 : -1);
                                    setCurrentIndex(idx);
                                }}
                                className={`transition-all duration-300 rounded-full ${currentIndex === idx
                                    ? "w-4 h-2 bg-[#6c63ff]"
                                    : "w-2 h-2 bg-white/30 hover:bg-white/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Image
