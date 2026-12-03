import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import schoolInfo from "../data/schoolInfo";
import SectionTitle from "../components/SectionTitle";

const AboutPreview = () => (
  <section className="section-space bg-[#FFFAF2]">
    <div className="mx-auto grid max-w-310 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10">
      <div className="overflow-hidden rounded-[20px] border border-[#DFC3A6]"><img src="/images/demo/campus.svg" alt="Illustrative campus placeholder" className="h-85 w-full object-cover" /></div>
      <div><SectionTitle eyebrow="ABOUT ACHARYAKULAM" title="A residential school rooted in knowledge and values." description={`${schoolInfo.name} is a residential, co-educational school for ${schoolInfo.classes.toLowerCase()}, located at the foothills of the Shivalik range in ${schoolInfo.location.city}, ${schoolInfo.location.state}.`} /><Link to="/about/introduction" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#A83D06]">Discover our school <ArrowUpRight size={17} /></Link></div>
    </div>
  </section>
);

export default AboutPreview;
