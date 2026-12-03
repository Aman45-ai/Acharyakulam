
const achievementsData = {
  title: "Achievements",
  subtitle: "Academic Achievements at Acharyakulam",

  introduction: {
    heading: "Our Achievers",
    description:
      "Explore the academic achievements and examination results of Acharyakulam students."
  },

  achievers: {
    title: "Our Achievers X & XII",
    description:
      "TODO: Add verified student achievements, names, photographs and examination details.",
    classes: [
      {
        id: 1,
        title: "Class X Achievers",
        description:
          "TODO: Add verified Class X student achievement details.",
        students: []
      },
      {
        id: 2,
        title: "Class XII Achievers",
        description:
          "TODO: Add verified Class XII student achievement details.",
        students: []
      }
    ]
  },

  results: [
    {
      id: 1,
      title: "Class X Result 2025-26",
      class: "X",
      session: "2025-26",
      description:
        "View the Class X examination result document for the 2025-26 session.",
      file: "/documents/achievements/class-x-result-2025-26.pdf",
      available: false
    },
    {
      id: 2,
      title: "Class XII Result 2025-26",
      class: "XII",
      session: "2025-26",
      description:
        "View the Class XII examination result document for the 2025-26 session.",
      file: "/documents/achievements/class-xii-result-2025-26.pdf",
      available: false
    }
  ],

  emptyMessage:
    "Achievement details will be updated after verified information is provided."
};

export default achievementsData;

