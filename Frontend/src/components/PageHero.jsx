
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const PageHero = ({
  title,
  eyebrow,
  description,
  image,
  breadcrumbs = [],
}) => {
  return (
    <section className="relative overflow-hidden bg-[#38271D]">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-[#38271D] via-[#38271D]/95 to-[#38271D]/70" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {breadcrumbs.length > 0 && (
          <div className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#E9D8C2] sm:text-sm">
            {breadcrumbs.map((item, index) => (
              <div key={`${item.label}-${index}`} className="flex items-center gap-2">
                {item.path ? (
                  <Link
                    to={item.path}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-white">
                    {item.label}
                  </span>
                )}

                {index !== breadcrumbs.length - 1 && (
                  <ChevronRight size={14} />
                )}
              </div>
            ))}
          </div>
        )}

        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8BC78] sm:text-sm">
            {eyebrow}
          </p>
        )}

        <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#E9D8C2] sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
