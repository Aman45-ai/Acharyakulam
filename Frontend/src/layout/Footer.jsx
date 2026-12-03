import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import schoolInfo from "../data/schoolInfo";
import navigation from "../data/navigation";
import siteUI from "../data/siteUI";

const Footer = () => {
  const sections = navigation.filter((item) => item.children?.length && item.title !== "More").slice(0, 3);
  const moreSection = navigation.find((item) => item.title === "More");
  const admissionsSection = navigation.find((item) => item.title === "Admissions");
  const achievementsSection = navigation.find((item) => item.title === "Achievements");
  const academicsSection = navigation.find((item) => item.title === "Academics");
  const usefulLinks = [
    admissionsSection?.children?.find((item) => item.path === "/admissions/2027-28"),
    achievementsSection,
    academicsSection?.children?.find((item) => item.path === "/academics/school-calendar"),
    moreSection?.children?.find((item) => item.path === "/careers"),
    moreSection?.children?.find((item) => item.path === "/privacy-policy")
  ].filter(Boolean);
  const galleryLink = navigation.find((item) => item.title === "Gallery")?.children?.[0];
  const eventsLink = moreSection?.children?.find((item) => item.path === "/events");
  const affiliationLink = moreSection?.children?.find((item) => item.path === "/affiliation");

  return (
    <footer className="site-footer relative overflow-hidden bg-gradient-to-br from-[#B94308] to-[#A93605] text-[#FFFAF2]">
      <div className="footer-arch-pattern pointer-events-none absolute inset-0 opacity-[.13]" />
      <div className="relative mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={schoolInfo.images.logo} alt={`${schoolInfo.name} logo`} className="h-14 w-14 object-contain" onError={(event) => { event.currentTarget.style.display = "none"; }} />
              <span className="text-xl font-extrabold tracking-[-.04em]">{schoolInfo.name.toUpperCase()}</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#FFF0DF]">{schoolInfo.education.approach}.</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[.15em] text-[#D9A441]">{schoolInfo.type} · {schoolInfo.classes}</p>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A441]">{siteUI.footer.explore}</h2>
            <ul className="space-y-3">
              {sections.map((item) => <li key={item.title}><Link to={item.children[0].path} className="text-sm text-[#FFF0DF] transition hover:text-white">{item.title}</Link></li>)}
              {galleryLink && <li><Link to={galleryLink.path} className="text-sm text-[#FFF0DF] hover:text-white">{navigation.find((item) => item.title === "Gallery").title}</Link></li>}
              {eventsLink && <li><Link to={eventsLink.path} className="text-sm text-[#FFF0DF] hover:text-white">{eventsLink.title}</Link></li>}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A441]">{siteUI.footer.usefulLinks}</h2>
            <ul className="space-y-3">{usefulLinks.map((item) => <li key={item.path}><Link to={item.path} className="text-sm text-[#FFF0DF] hover:text-white">{item.title}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A441]">{siteUI.footer.contact}</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><MapPin size={17} className="mt-1 shrink-0 text-[#D9A441]" /><span className="text-sm leading-6 text-[#FFF0DF]">{schoolInfo.location.address}</span></li>
              {schoolInfo.contact.phone.map((phone) => <li key={phone} className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-[#D9A441]" /><a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="text-sm text-[#FFF0DF] hover:text-white">{phone}</a></li>)}
              <li className="flex items-center gap-3"><Mail size={16} className="shrink-0 text-[#D9A441]" /><a href={`mailto:${schoolInfo.contact.email}`} className="break-all text-sm text-[#FFF0DF] hover:text-white">{schoolInfo.contact.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t border-[#DFC3A6]/35 pt-7 text-xs text-[#FFF0DF] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {schoolInfo.name}. {siteUI.footer.rights}.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><span>{schoolInfo.affiliation.board}</span><span>Affiliation No. {schoolInfo.affiliation.affiliationNumber}</span><Link to={affiliationLink?.path || "/affiliation"} className="inline-flex items-center gap-1 font-bold hover:text-white">{siteUI.footer.affiliationDetails} <ArrowUpRight size={13} /></Link></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
