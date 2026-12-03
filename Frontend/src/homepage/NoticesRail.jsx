import { ArrowUpRight, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";

const NoticesRail = () => {
  return (
    <section className="border-y border-[#DFC3A6] bg-[#FFF0DF]">
      <div className="mx-auto flex max-w-330 flex-col gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:gap-7 lg:px-10">
        <div className="flex shrink-0 items-center gap-3 lg:w-37.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C94E08] text-white"><Bell size={17} /></span>
          <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#572014]">{homepageData.ui.noticeBoard}</span>
        </div>
        <div className="grid flex-1 gap-3 md:grid-cols-3">
          {homepageData.notices.map((notice, index) => (
            <Link key={notice.id} to={notice.path} className={`group flex min-w-0 items-start gap-3 rounded-xl border border-[#DFC3A6] bg-[#FFFAF2] px-4 py-3 transition hover:-translate-y-0.5 hover:border-[#C65312] ${index === 2 ? "md:border-r" : ""}`}>
              <span className="mt-1 shrink-0 text-[9px] font-extrabold uppercase tracking-[.12em] text-[#A83D06]">{notice.label}</span>
              <span className="min-w-0 flex-1 text-xs font-semibold leading-5 text-[#572014]">{notice.title}</span>
              <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-[#C65312] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
        <Link to={homepageData.ui.noticesPath} className="inline-flex shrink-0 items-center gap-2 text-xs font-extrabold text-[#A83D06] hover:text-[#572014]">{homepageData.ui.viewAll} <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
};

export default NoticesRail;
