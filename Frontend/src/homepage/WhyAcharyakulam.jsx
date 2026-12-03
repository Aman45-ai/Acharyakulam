import { Activity, ArrowUpRight, BookOpen, HeartHandshake, House, Monitor, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";

const iconMap = { book: BookOpen, monitor: Monitor, heart: HeartHandshake, activity: Activity, shield: ShieldCheck, house: House };

const WhyAcharyakulam = () => {
  const { why } = homepageData;
  return (
    <section className="section-space bg-[#FFFAF2]">
      <div className="mx-auto max-w-330 px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <SectionTitle eyebrow={why.eyebrow} title={why.title} description={why.description} />
          <Link to={why.action.path} className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-extrabold text-[#A83D06] hover:text-[#572014]">{why.action.label} <ArrowUpRight size={17} /></Link>
        </div>
        <div className="why-grid">
          {why.tiles.map((tile) => {
            const Icon = iconMap[tile.icon];
            return (
              <article key={tile.id} className={`why-tile why-${tile.size} group relative overflow-hidden rounded-[20px] border border-[#DFC3A6] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(87,32,20,.09)] sm:p-8`}>
                {tile.image && <img src={tile.image} className="absolute inset-0 h-full w-full object-cover opacity-[.68] transition duration-500 group-hover:scale-105" />}
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0DF] text-[#C65312]"><Icon size={23} strokeWidth={1.75} /></span>
                    <span className="text-xs font-extrabold tracking-[.16em] text-[#D9A441]">{tile.number}</span>
                  </div>
                  <div className="mt-auto pt-10">
                    <h3 className="text-xl font-extrabold tracking-[-.03em] text-[#572014] sm:text-2xl">{tile.title}</h3>
                    <p className="mt-3 max-w-110 text-sm leading-7 text-[#46352B]">{tile.text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyAcharyakulam;
