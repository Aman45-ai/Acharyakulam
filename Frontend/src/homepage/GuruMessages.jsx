import { ArrowUpRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";


const GuruMessages = () => {
  const { gurus } = homepageData;
  return (
    <section className="section-space bg-[#FFF0DF]">
      <div className="mx-auto max-w-330 px-5 sm:px-8 lg:px-10">
        <div className="mb-12">
          <SectionTitle eyebrow={gurus.eyebrow} title={gurus.title} description={gurus.description} />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {gurus.messages.map((person) => (
            <article key={person.id} className="group grid overflow-hidden rounded-[20px] border border-[#DFC3A6] bg-[#FFFAF2] sm:grid-cols-[190px_1fr]">
              <div className="relative min-h-52.5 overflow-hidden bg-[#FFF0DF] sm:min-h-full">
                <img src={person.image} alt={person.imageAlt} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-8">
                <div>
                  <Quote size={25} className="text-[#C65312]" />
                  <p className="mt-5 text-base font-semibold leading-8 text-[#46352B]">{person.text}</p>
                </div>
                <div className="mt-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#A83D06]">{person.role}</p>
                    <h3 className="mt-2 text-lg font-extrabold text-[#572014]">{person.name}</h3>
                  </div>
                  <Link to={person.id === "ramdev" ? "/about/swami-ramdev-ji" : "/about/acharya-balkrishna-ji"} aria-label={`Read ${person.name} message`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0DF] text-[#C65312] transition hover:bg-[#C94E08] hover:text-white"><ArrowUpRight size={18} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuruMessages;
