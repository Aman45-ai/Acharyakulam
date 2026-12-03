import swamiji from "../assets/swami-ji.webp"
import achryji from "../assets/achryji.webp"
import acharyakulam from "../assets/acharyakulam-img.webp"
import cctv from "../assets/cctv.webp"
import hostel from "../assets/hostel.webp"
import itLab from "../assets/itLab.webp"
import classroom from "../assets/class.png"
import sports from "../assets/sports.webp"
import library from "../assets/library.webp"
import lab from "../assets/lab.webp"
import yoga from "../assets/yoga.webp"
import ceremony from "../assets/ceremony.webp"
const homepageData = {
  ui: {
    noticeBoard: "Notice board",
    viewAll: "View all",
    aboutSchool: "About the school",
    aboutPath: "/about/introduction",
    noticesPath: "/events",
    facilitiesPath: "/students-life",
    dincharyaPath: "/students-life/dincharya",
    scrollToExplore: "Scroll to explore",
    exploreStudentLife: "Explore student life",
    eventUpdates: "Event updates",
    demoImage: acharyakulam,
    exploreDincharya: "Explore Dincharya"
  },
  hero: {
    eyebrow: "RESIDENTIAL · CO-EDUCATIONAL SCHOOL",
    title: "Vedic knowledge and modern education, in one residential learning environment.",
    description: "A residential school for Classes V to XII, blending Vaidic knowledge with modern, IT-enabled education at the foothills of the Shivalik range in Haridwar.",
    primaryAction: { label: "Explore Admissions", path: "/admissions/2027-28" },
    secondaryAction: { label: "Discover Acharyakulam", path: "/about/introduction" },
    facts: ["Classes V to XII", "Residential", "Haridwar, Uttarakhand"],
    admissionLabel: "Admissions open",
    session: "2027–28"
  },
  notices: [
    { id: "admission", label: "Admissions", title: "Entrance examination registration is open for 2027–28", path: "/admissions/2027-28", action: "Apply now" },
    { id: "details", label: "Admissions", title: "Explore admission information and the admission process", path: "/admissions/details", action: "View details" },
    { id: "fees", label: "Downloads", title: "Fee structure information for 2026–27", path: "/admissions/fee-structure", action: "View details" }
  ],
  why: {
    action: { label: "About the school", path: "/about/introduction" },
    eyebrow: "01 · THE ACHARYAKULAM APPROACH",
    title: "An education shaped by knowledge, discipline and possibility.",
    description: "A learning environment that brings together Vaidic knowledge and modern, IT-enabled education.",
    tiles: [
      { id: "vedic", number: "01", title: "Vaidic learning", text: "An education approach that incorporates Vaidic knowledge.", icon: "book" , size: "large" ,image:classroom},
      { id: "modern", number: "02", title: "Modern academics", text: "Modern, IT-enabled education supports learning for today.", icon: "monitor", size: "small", image:itLab },
      { id: "character", number: "03", title: "Character building", text: "A residential learning environment for growth in knowledge and values.", icon: "heart", size: "small" },
      { id: "growth", number: "04", title: "Holistic growth", text: "Yoga, sports and co-curricular opportunities form part of student life.", icon: "activity", size: "small" },
      { id: "safety", number: "05", title: "Campus safety", text: "Campus security includes CCTV surveillance and security guards.", icon: "shield", size: "wide", image: cctv },
      { id: "boarding", number: "06", title: "Residential care", text: "AC boarding houses include common rooms and a medical room in each block.", icon: "house", size: "wide", image: hostel }
    ]
  },
  gurus: {
    eyebrow: "02 · GUIDANCE & INSPIRATION",
    title: "Guided by a vision rooted in Indian knowledge traditions.",
    description: "Acharyakulam was established with the blessings of Swami Ramdev Ji and Acharya Balkrishna Ji.",
    messages: [
      { id: "ramdev", name: "Param Pujya Yogrishi Swami Ramdev Ji Maharaj", role: "Message from Swami Ramdev Ji", image: swamiji , imageAlt: "Swami Ramdev Ji", text: "Our aim is to instil strong sanskaras and values in children, helping them remain rooted in their culture and conscious in their choices." },
      { id: "balkrishna", name: "Param Shraddhey Ayurved Shiromani Acharya Balkrishna Ji Maharaj", role: "Message from Acharya Balkrishna Ji", image: achryji, imageAlt: "Acharya Balkrishna Ji", text: "Acharyakulam nurtures students under the spiritual guidance of Swami Ramdev Ji and Acharya Balkrishna Ji, blending spiritual values with modern education." }
    ]
  },
  facilities: {
    eyebrow: "03 · CAMPUS & FACILITIES",
    title: "Spaces designed for learning and living.",
    description: "Explore the facilities available across the Acharyakulam campus.",
    items: [
      { id: "classrooms", title: "Classrooms", text: "Dedicated spaces for teaching and learning.", image: classroom, alt: "Students in an Acharyakulam classroom" },
      { id: "safety", title: "Campus safety", text: "400+ CCTV cameras and security guards.", image: cctv, alt: "Acharyakulam campus exterior" },
      { id: "sports", title: "Sports facilities", text: "Handball, football, basketball, kabaddi, badminton, taekwondo and skating.", image: sports, alt: "Students participating in a yoga session at Acharyakulam" },
      { id: "libraries", title: "Libraries", text: "Two separate libraries for boys and girls.", image: library, alt: "Students in the Acharyakulam library" },
      { id: "labs", title: "Laboratories", text: "Laboratory facilities for practical learning.", image: lab, alt: "Students working in the Acharyakulam physics laboratory" },
      { id: "boarding", title: "Boarding house", text: "AC boarding house, common room and a medical room in each block.", image: hostel, alt: "Acharyakulam girls hostel building" }
    ]
  },
  dincharya: {
    action: { label: "Explore Dincharya", path: "/students-life/dincharya" },
    eyebrow: "04 · STUDENT LIFE",
    title: "A day shaped by learning, movement and community.",
    description: "An illustrative overview of student life. Please replace these stage descriptions with the school's approved daily timetable before publication.",
    stages: [
      { id: "morning", label: "Morning", title: "A mindful start", text: "Morning routine and yoga practice." },
      { id: "learning", label: "During the day", title: "Learning and discovery", text: "Academic learning in classrooms and laboratories." },
      { id: "activities", label: "Beyond lessons", title: "Sports and activities", text: "Opportunities to take part in sports and co-curricular activities." },
      { id: "boarding", label: "Residential life", title: "Living and growing together", text: "Time in the boarding environment, including shared spaces and support facilities." }
    ]
  },
  events: {
    eyebrow: "05 · CAMPUS UPDATES",
    title: "What's happening at Acharyakulam.",
    description: "Recent event details will be published here when verified school updates are available.",
    items: [
      { id: "event-two", date: "DATE TO BE ADDED", category: "Student life", title: "Stories from student life", text: "Add details of a verified student activity or event here.", image: "/images/demo/gallery-yoga.svg", path: "/events" },
      { id: "event-three", date: "DATE TO BE ADDED", category: "Academics", title: "Updates from the academic year", text: "Add an approved academic update here.", image: "/images/demo/gallery-class.svg", path: "/events" }
    ],
    action: { label: "View all events", path: "/events" }
  },
  gallery: {
    eyebrow: "06 · A LOOK AROUND CAMPUS",
    title: "A glimpse of life at Acharyakulam.",
    description: "Illustrative mock visuals representing campus spaces and student activities.",
    images: [
      { id: "campus", image: acharyakulam, alt: "Acharyakulam campus building", className: "gallery-tall" },
      { id: "ceremony", image: ceremony, alt: "Ceremonial lamp lighting at an Acharyakulam event", className: "gallery-wide" },
      { id: "yoga", image: yoga, alt: "Students practising yoga at Acharyakulam", className: "gallery-standard" },
      { id: "library", image: library, alt: "Students in the Acharyakulam library", className: "gallery-standard" }
    ],
    action: { label: "Explore the gallery", path: "/gallery/photos" }
  },
  admission: {
    eyebrow: "ADMISSIONS · SESSION 2027–28",
    title: "Take the next step towards an Acharyakulam education.",
    text: "Entrance examination registration is open for the 2027–28 academic session.",
    action: { label: "Explore admission 2027–28", path: "/admissions/2027-28" }
  }
};

export default homepageData;
