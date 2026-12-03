import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import homepageData from "../data/homePage";
import SectionTitle from "../components/SectionTitle";

const GalleryMasonry = () => {
  const { gallery } = homepageData;
  return (
    <section className="section-space bg-[#FFF0DF]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="mb-11 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow={gallery.eyebrow} title={gallery.title} description={gallery.description} />
          <Link to={gallery.action.path} className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#A83D06]">{gallery.action.label}<ArrowUpRight size={17} /></Link>
        </div>
        <div className="gallery-masonry">
          {gallery.images.map((item, index) => (
            <Link key={item.id} to={gallery.action.path} className={`gallery-item gallery-item-${index + 1} group relative block overflow-hidden rounded-[20px] border border-[#DFC3A6] bg-[#FFF0DF]`}>
              <img src={item.image} alt={item.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryMasonry;
