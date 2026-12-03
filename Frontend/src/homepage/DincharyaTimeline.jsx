import { Sunrise, BookOpen, Trophy, House } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";

const stageIcons = [Sunrise, BookOpen, Trophy, House];

const DincharyaTimeline = () => {
  const { dincharya } = homepageData;
  return (
    <section className="section-space bg-[#FFF0DF]">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionTitle eyebrow={dincharya.eyebrow} title={dincharya.title} description={dincharya.description} />
          <Link to={dincharya.action.path} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C94E08] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A83D06]">{dincharya.action.label} <ArrowUpRightIcon /></Link>
        </div>
        <div className="relative">
          <div className="absolute bottom-8 left-[23px] top-8 w-px bg-[#D9A441]" />
          <div className="space-y-5">
            {dincharya.stages.map((stage, index) => {
              const Icon = stageIcons[index];
              return (
                <article key={stage.id} className="relative grid grid-cols-[48px_1fr] gap-5">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DFC3A6] bg-[#FFFAF2] text-[#C65312] shadow-sm"><Icon size={21} strokeWidth={1.8} /></div>
                  <div className="rounded-[18px] border border-[#DFC3A6] bg-[#FFFAF2] p-6 sm:p-7">
                    <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#A83D06]">{stage.label}</p>
                    <h3 className="mt-2 text-xl font-extrabold tracking-[-.03em] text-[#572014]">{stage.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#46352B]">{stage.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const ArrowUpRightIcon = () => <span aria-hidden="true" className="text-lg">↗</span>;
export default DincharyaTimeline;
