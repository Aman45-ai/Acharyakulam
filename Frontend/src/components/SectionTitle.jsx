const SectionTitle = ({ eyebrow, title, description, className = "", light = false }) => {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.2em] ${light ? "text-[#D9A441]" : "text-[#A83D06]"}`}>
          <span className="h-[3px] w-8 rounded-full bg-[#D9A441]" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-balance text-3xl font-extrabold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[46px] ${light ? "text-[#FFFAF2]" : "text-[#572014]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-2xl text-base leading-8 ${light ? "text-[#FFF0DF]" : "text-[#7A3A25]"}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
