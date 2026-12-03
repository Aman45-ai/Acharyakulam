import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";

const RecentEvents = () => {
  const { events } = homepageData;
  return (
    <section className="section-space bg-[#FFFAF2]">
      <div className="mx-auto max-w-330 px-5 sm:px-8 lg:px-10">
        <div className="mb-11 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow={events.eyebrow} title={events.title} description={events.description} />
          <Link to={events.action.path} className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#A83D06]">{events.action.label}<ArrowUpRight size={17} /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {events.items.map((event) => (
            <article key={event.id} className="group overflow-hidden rounded-[20px] border border-[#DFC3A6] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(87,32,20,.09)]">
              <div className="relative h-51.25 overflow-hidden bg-[#FFF0DF]">
                <img src={event.image} alt="Illustrative event placeholder" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-lg border border-[#DFC3A6] bg-[#FFFAF2] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[.12em] text-[#A83D06]">{event.date}</span>
              </div>
              <div className="p-6">
                <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#A83D06]"><CalendarDays size={14} />{event.category}</p>
                <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-[-.03em] text-[#572014]">{event.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#46352B]">{event.text}</p>
                <Link to={event.path} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#A83D06]">{homepageData.ui.eventUpdates} <ArrowUpRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
