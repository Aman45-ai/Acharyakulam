
const studentLifeData = {
  title: "Students' Life",
  subtitle: "Life at Acharyakulam",

  introduction: {
    heading: "Beyond the Classroom",
    description:
      "Explore the different aspects of residential student life at Acharyakulam."
  },

  dincharya: {
    title: "Dincharya",
    description:
      "TODO: Add the officially approved daily routine of students.",
    schedule: [],
    note:
      "TODO: Add verified timings and activities."
  },

  studentCouncil: {
    title: "Student Council",
    description:
      "TODO: Add verified information about the Acharyakulam Student Council.",
    members: [],
    responsibilities: []
  },

  uniform: {
    title: "School Uniform",
    description:
      "TODO: Add the officially approved school uniform details.",
    categories: [],
    images: [
      {
        src: "/images/uniform.webp",
        alt: "TODO: Add a verified photograph of the Acharyakulam school uniform"
      }
    ]
  },

  houseSystem: {
    title: "House System",
    description:
      "TODO: Add verified information about the school's house system.",
    houses: []
  },

  yogaSports: {
    title: "Yoga & Sports",
    description:
      "Explore the sports activities available at Acharyakulam.",
    sports: [
      {
        id: 1,
        name: "Handball"
      },
      {
        id: 2,
        name: "Football"
      },
      {
        id: 3,
        name: "Basketball"
      },
      {
        id: 4,
        name: "Kabaddi"
      },
      {
        id: 5,
        name: "Badminton"
      },
      {
        id: 6,
        name: "Taekwondo"
      },
      {
        id: 7,
        name: "Skating"
      }
    ],
    yoga: {
      title: "Yoga",
      description:
        "TODO: Add verified information about yoga activities and their schedule."
    },
    image: "/images/yoga.webp",
    imageAlt: "TODO: Add a real photograph of yoga activities at Acharyakulam"
  },

  birthdays: {
    title: "Today's Birthdays",
    description:
      "TODO: Connect an authorized and privacy-compliant birthday data source.",
    students: [],
    emptyMessage:
      "No birthday information is currently available."
  }
};

export default studentLifeData;
