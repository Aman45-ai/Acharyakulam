import { ArrowRight, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";

const Facilities = () => {
  const { facilities } = homepageData;
  return (
    <section className="section-space overflow-hidden bg-[#FFFAF2]">
      <div className="mx-auto max-w-330 px-5 sm:px-8 lg:px-10">
        <div className="mb-11 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow={facilities.eyebrow} title={facilities.title} description={facilities.description} />
          <div className="hidden items-center gap-2 text-xs font-bold text-[#7A3A25] sm:flex"><span>{homepageData.ui.scrollToExplore}</span><MoveRight size={18} /></div>
        </div>
      </div>
      <div className="facility-track flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(calc((100vw-1240px)/2),40px)]">
        {facilities.items.map((item, index) => (
          <article key={item.id} className="facility-card group relative h-102.5 w-68.75 shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#DFC3A6] bg-[#FFF0DF] sm:h-115 sm:w-78.75">
            <img src={item.image} alt={item.alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-[#572014]/95 via-[#572014]/10 to-transparent" />
            <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/50 bg-[#FFFAF2]/90 text-xs font-extrabold text-[#A83D06]">0{index + 1}</div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-2xl font-extrabold tracking-[-.035em]">{item.title}</h3>
              <p className="facility-reveal mt-3 max-h-0 overflow-hidden text-sm leading-7 text-[#FFF0DF] opacity-0 transition-all duration-300 group-hover:max-h-32 group-hover:opacity-100 group-focus-within:max-h-32 group-focus-within:opacity-100">{item.text}</p>
              <Link to={homepageData.ui.facilitiesPath} className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-[#D9A441]">{homepageData.ui.exploreStudentLife} <ArrowRight size={15} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
