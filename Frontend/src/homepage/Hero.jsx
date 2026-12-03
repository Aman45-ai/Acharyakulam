
import { ArrowUpRight, GraduationCap, Building2, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import img from "../assets/acharyakulam-img.webp";

const factIcons = [GraduationCap, Building2, MapPin];

const Hero = () => {
  const { hero } = homepageData;

  return (
    <section className="hero-section relative isolate overflow-hidden bg-[#FFFAF2]">


      <div className="absolute inset-0">
        <img
          src={img}
          alt={hero.imageAlt}
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,rgba(255,250,242,0.8)_0%,rgba(255,250,242,0.5)_28%,rgba(255,250,242,0.7)_43%,rgba(255,250,242,0.25)_65%,rgba(255,250,242,0.02)_100%)]" />


        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,242,0.97)_0%,rgba(255,250,242,0.92)_55%,rgba(255,250,242,0.72)_100%)] lg:hidden" />


        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(87,32,20,0.16)_0%,transparent_35%)]" />
      </div>

      <div className="relative mx-auto flex min-h-162.5 max-w-450 items-center px-5 pb-16 pt-14 sm:px-8 lg:min-h-175 lg:px-10 lg:py-24">

        <div className="relative z-10 max-w-165 lg:max-w-180">

          <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#7b2d07]">
            <span className="h-0.75 w-9 rounded-full bg-[#D9A441]" />
            {hero.eyebrow}
          </p>

          <h1 className="max-w-180 text-balance text-[42px] font-extrabold leading-[1.04] tracking-[-.055em] text-[#962810] sm:text-5xl lg:text-[64px]">
            {hero.title}
          </h1>


          <p className="mt-7 max-w-152.5 text-base font-bold leading-[1.85] text-[#601515] sm:text-[17px]">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to={hero.primaryAction.path}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#C94E08] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(169,61,6,.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#A83D06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572014] focus-visible:ring-offset-2"
            >
              {hero.primaryAction.label}
              <ArrowUpRight size={17} />
            </Link>

            <Link
              to={hero.secondaryAction.path}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#C94E08] bg-[#FFFAF2]/90 px-6 py-3 text-sm font-bold text-[#A83D06] backdrop-blur-sm transition hover:bg-[#FFF0DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572014] focus-visible:ring-offset-2"
            >
              {hero.secondaryAction.label}
            </Link>
          </div>
          <div className="mt-12 grid max-w-150 grid-cols-3 border-t border-[#DFC3A6] pt-6">
            {hero.facts.map((fact, index) => {
              const Icon = factIcons[index];

              return (
                <div
                  key={fact}
                  className={`pr-3 ${index > 0 ? "border-l border-[#DFC3A6] pl-4 sm:pl-6" : ""}`}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="mb-3 text-[#C65312]"
                  />

                  <p className="text-xs font-bold leading-5 text-[#572014] sm:text-sm">
                    {fact}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
