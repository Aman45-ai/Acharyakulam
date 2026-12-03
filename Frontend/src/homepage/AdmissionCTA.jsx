import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";

const AdmissionCTA = () => {
  const { admission } = homepageData;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#B94308] to-[#A93605] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
      <div className="pointer-events-none absolute -right-16 -top-28 h-[440px] w-[360px] rounded-t-full border-[2px] border-[#D9A441]/50 sm:right-10 sm:top-[-190px] sm:h-[600px] sm:w-[490px]" />
      <div className="pointer-events-none absolute -right-4 -top-16 h-[360px] w-[280px] rounded-t-full border border-[#D9A441]/35 sm:right-24 sm:top-[-150px] sm:h-[520px] sm:w-[400px]" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col justify-between gap-9 lg:flex-row lg:items-center">
        <div className="max-w-[780px]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#D9A441]"><span className="h-[3px] w-8 rounded-full bg-[#D9A441]" />{admission.eyebrow}</p>
          <h2 className="text-balance text-3xl font-extrabold leading-[1.12] tracking-[-.045em] text-[#FFFAF2] sm:text-4xl lg:text-[50px]">{admission.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#FFF0DF]">{admission.text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D9A441]/50 bg-[#A93605]/30 text-[#D9A441]"><GraduationCap size={31} strokeWidth={1.6} /></div>
          <Link to={admission.action.path} className="inline-flex min-h-13 items-center gap-3 rounded-xl bg-[#FFFAF2] px-6 py-4 text-sm font-extrabold text-[#A83D06] shadow-lg transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#A93605]">{admission.action.label}<ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
};

export default AdmissionCTA;
