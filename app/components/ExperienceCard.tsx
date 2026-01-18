type Props = {
  title: string;
  meta: string;
  points: string[];
};

export default function ExperienceCard({ title, meta, points }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-sm text-slate-400 mb-4">{meta}</p>

      <ul className="space-y-2 text-slate-300">
        {points.map((point, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-emerald-400">•</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
