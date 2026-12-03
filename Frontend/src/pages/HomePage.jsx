import ScrollReveal from "../components/ScrollReveal";
import Hero from "../homepage/Hero";
import NoticesRail from "../homepage/NoticesRail";
import WhyAcharyakulam from "../homepage/WhyAcharyakulam";
import GuruMessages from "../homepage/GuruMessages";
import Facilities from "../homepage/Facilities";
import DincharyaTimeline from "../homepage/DincharyaTimeline";
import RecentEvents from "../homepage/RecentEvents";
import GalleryMasonry from "../homepage/GalleryMasonry";
import AdmissionCTA from "../homepage/AdmissionCTA";

const HomePage = () => {
  return (
    <main>
      <ScrollReveal><Hero /></ScrollReveal>
      <ScrollReveal><NoticesRail /></ScrollReveal>
      <ScrollReveal><WhyAcharyakulam /></ScrollReveal>
      <ScrollReveal><GuruMessages /></ScrollReveal>
      <ScrollReveal><Facilities /></ScrollReveal>
      <ScrollReveal><DincharyaTimeline /></ScrollReveal>
      <ScrollReveal><RecentEvents /></ScrollReveal>
      <ScrollReveal><GalleryMasonry /></ScrollReveal>
      <ScrollReveal><AdmissionCTA /></ScrollReveal>
    </main>
  );
};

export default HomePage;
