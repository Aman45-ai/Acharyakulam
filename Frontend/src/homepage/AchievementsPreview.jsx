import { ArrowUpRight, Award } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";

const AchievementsPreview = () => (
  <section className="section-space bg-[#FFF0DF]">
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
      <SectionTitle eyebrow="ACHIEVEMENTS" title="Celebrating student effort and achievement." description="Explore the available examination results and student achiever information." />
      <div className="mt-9 grid gap-4 sm:grid-cols-2">
        {[{ title: "Class X Result 2025–26", path: "/achievements/class-x" }, { title: "Class XII Result 2025–26", path: "/achievements/class-xii" }].map((item) => <Link key={item.path} to={item.path} className="flex items-center justify-between rounded-[18px] border border-[#DFC3A6] bg-[#FFFAF2] p-6 transition hover:-translate-y-1 hover:shadow-md"><span className="flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0DF] text-[#C65312]"><Award size={22} /></span><span className="font-bold text-[#572014]">{item.title}</span></span><ArrowUpRight size={18} className="text-[#C65312]" /></Link>)}
      </div>
    </div>
  </section>
);

export default AchievementsPreview;
