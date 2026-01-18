"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const IMAGES = [
    "/gallery/g1.png",
    "/gallery/g2.png",
    "/gallery/g3.png",
    "/gallery/g4.png",
    "/gallery/g5.png",
    "/gallery/g6.png",
    "/gallery/g7.png",
    "/gallery/g8.png",
    "/gallery/g9.png",
    "/gallery/g10.png",
    "/gallery/g11.png",
    "/gallery/g12.png",
    "/gallery/g13.png",
    "/gallery/g14.png",
    "/gallery/g15.png",
    "/gallery/g16.png",
    "/gallery/g17.png",
    "/gallery/g18.png",
];

const ROW_1 = [...IMAGES, ...IMAGES];
const ROW_2 = [...IMAGES.reverse(), ...IMAGES];

export default function Carousel() {
    return (
        <section className="relative w-full overflow-hidden bg-slate-950 py-20">
            <div className="flex flex-col gap-8">
                {/* Row 1 - Swipe Left */}
                <div className="flex overflow-hidden relative">
                    <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-slate-950 via-transparent to-slate-950" />
                    <motion.div
                        className="flex gap-4 min-w-max"
                        animate={{ x: "-50%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 50,
                        }}
                    >
                        {[...ROW_1, ...ROW_1].map((src, i) => (
                            <div
                                key={i}
                                className="relative h-32 w-56 shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
                            >
                                <Image
                                    src={src}
                                    alt="Gallery"
                                    fill
                                    className="object-cover opacity-60 hover:opacity-100 transition-opacity duration-300"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Row 2 - Swipe Right */}
                <div className="flex overflow-hidden relative">
                    <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-slate-950 via-transparent to-slate-950" />
                    <motion.div
                        className="flex gap-4 min-w-max"
                        animate={{ x: "0%" }}
                        initial={{ x: "-50%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 50,
                        }}
                    >
                        {[...ROW_2, ...ROW_2].map((src, i) => (
                            <div
                                key={i}
                                className="relative h-32 w-56 shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <Image
                                    src={src}
                                    alt="Gallery"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Radiant Fade at Bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-slate-950 from-10% via-slate-950/80 via-70% to-transparent z-20" />
        </section>
    );
}
