"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Props = {
  title: string;
  shortDesc: string;
  image: string;
  onClick: () => void;
};

export default function ProjectCard({
  title,
  shortDesc,
  image,
  onClick,
}: Props) {
  return (
    <motion.button
      layout
      layoutId={`project-${title}`}
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 text-left w-full sm:w-80"
      initial={{ width: "20rem" }}
      whileHover={{ width: "23rem" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-slate-400 mt-1">{shortDesc}</p>
      </div>
    </motion.button>
  );
}
