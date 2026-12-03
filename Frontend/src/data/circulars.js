
const circularsData = {
  title: "Downloads & Circulars",

  description:
    "Access official documents, academic resources and school circulars.",

  categories: [
    {
      id: 1,
      title: "Achievements & Results",
      documents: [
        {
          id: 1,
          title: "Class X Result 2025-26",
          file: "/documents/achievements/class-x-result-2025-26.pdf",
          icon: "file-pdf",
          available: false
        },
        {
          id: 2,
          title: "Class XII Result 2025-26",
          file: "/documents/achievements/class-xii-result-2025-26.pdf",
          icon: "file-pdf",
          available: false
        }
      ]
    },
    {
      id: 2,
      title: "Admissions",
      documents: [
        {
          id: 3,
          title: "List of Articles",
          file: "/documents/admissions/list-of-articles.pdf",
          icon: "file-pdf",
          available: false
        }
      ]
    },
    {
      id: 3,
      title: "Academics",
      documents: [
        {
          id: 4,
          title: "School Assembly 2026-27",
          file: "/documents/academics/school-assembly-2026-27.pdf",
          icon: "file-pdf",
          available: false
        },
        {
          id: 5,
          title: "School Calendar 2026-27",
          file: "/documents/academics/school-calendar-2026-27.pdf",
          icon: "file-pdf",
          available: false
        }
      ]
    },
    {
      id: 4,
      title: "Affiliation",
      documents: [
        {
          id: 6,
          title: "BSB Affiliation Certificate",
          file: "/documents/affiliation/bsb-affiliation-certificate.pdf",
          icon: "file-pdf",
          available: false
        }
      ]
    }
  ],

  emptyMessage:
    "No downloadable documents are currently available.",

  note:
    "Only verified official documents should be published."
};

export default circularsData;
