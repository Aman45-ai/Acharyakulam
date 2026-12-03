
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Card = ({
  image,
  imageAlt = "",
  title,
  description,
  to,
  children,
  className = "",
}) => {
  const content = (
    <>
      {image && (
        <div className="aspect-[16/10] overflow-hidden bg-[#F4EBDD]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5 sm:p-6">
        {title && (
          <h3 className="font-serif text-xl font-semibold text-[#38271D]">
            {title}
          </h3>
        )}

        {description && (
          <p className="mt-3 text-sm leading-7 text-[#746354]">
            {description}
          </p>
        )}

        {children}

        {to && (
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#A96D32]">
            Explore More
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>
    </>
  );

  const classes = `group block overflow-hidden rounded-2xl border border-[#E9DFD1] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <article className={classes}>
      {content}
    </article>
  );
};

export default Card;
