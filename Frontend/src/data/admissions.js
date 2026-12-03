
const admissionsData = {
  title: "Admissions",
  subtitle: "Admission Information at Acharyakulam",

  session: {
    title: "Admission 2027-28",
    academicSession: "2027-28",
    registrationStatus: "Open",
    registrationMessage:
      "Entrance examination registration is open for the 2027-28 academic session.",
    classes: "V to XII",
    schoolType: "Residential, Co-educational",
    applicationLink: null,
    applicationNote:
      "TODO: Add the verified online application or registration URL."
  },

  samplePapers: {
    title: "Sample Papers",
    description:
      "Explore sample papers for entrance examination preparation.",
    items: [],
    emptyMessage:
      "TODO: Add verified entrance examination sample papers."
  },

  entranceResults: {
    title: "Entrance Results",
    description:
      "Find entrance examination result announcements.",
    items: [],
    emptyMessage:
      "No verified entrance examination results have been added yet."
  },

  rulesRegulations: {
    title: "Rules and Regulations",
    description:
      "TODO: Add the officially approved admission rules and school regulations.",
    sections: []
  },

  previousExams: {
    title: "Previous Entrance Exams",
    description:
      "Explore previous entrance examination papers and related resources.",
    items: [],
    emptyMessage:
      "TODO: Add verified previous entrance examination papers."
  },

  withdrawals: {
    title: "Withdrawals",
    description:
      "TODO: Add the officially approved student withdrawal procedure and applicable rules.",
    sections: []
  },

  admissionDetails: {
    title: "Admission Details",
    description:
      "Information about admission to Acharyakulam.",
    details: [
      {
        label: "School Type",
        value: "Residential, Co-educational"
      },
      {
        label: "Classes",
        value: "V to XII"
      },
      {
        label: "Academic Session",
        value: "2027-28"
      },
      {
        label: "Registration Status",
        value: "Entrance exam registration open"
      }
    ],
    process: [],
    note:
      "TODO: Add verified eligibility criteria, admission procedure, required documents and important dates."
  },

  feeStructure: {
    title: "Fee Structure",
    session: "2026-27",
    description:
      "Fee structure for the 2026-27 academic session.",
    columns: [
      "Fee Particulars",
      "Amount"
    ],
    rows: [],
    note:
      "TODO: Add the officially published fee amounts and payment details.",
    currency: "INR"
  },

  articles: {
    title: "List of Articles",
    description:
      "Download the admission-related list of articles.",
    documents: [
      {
        id: 1,
        title: "List of Articles",
        file: "/documents/admissions/list-of-articles.pdf",
        available: false
      }
    ]
  }
};

export default admissionsData;
