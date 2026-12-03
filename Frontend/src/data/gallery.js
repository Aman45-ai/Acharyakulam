
const galleryData = {
  title: "Gallery",
  subtitle: "Explore Acharyakulam",

  introduction: {
    heading: "Moments at Acharyakulam",
    description:
      "Explore photographs and videos showcasing the campus and activities at Acharyakulam."
  },

  photoGallery: {
    title: "Photo Gallery",
    description:
      "Explore photographs of Acharyakulam.",
    categories: [
      {
        id: 1,
        title: "Campus",
        images: [
          {
            id: 1,
            src: "/images/campus-1.webp",
            alt: "TODO: Add verified campus photograph",
            available: false
          },
          {
            id: 2,
            src: "/images/campus-2.webp",
            alt: "TODO: Add verified campus photograph",
            available: false
          }
        ]
      },
      {
        id: 2,
        title: "Classrooms",
        images: [
          {
            id: 1,
            src: "/images/classroom.webp",
            alt: "TODO: Add verified classroom photograph",
            available: false
          }
        ]
      },
      {
        id: 3,
        title: "Sports & Yoga",
        images: [
          {
            id: 1,
            src: "/images/yoga.webp",
            alt: "TODO: Add verified yoga or sports photograph",
            available: false
          }
        ]
      },
      {
        id: 4,
        title: "Boarding House",
        images: [
          {
            id: 1,
            src: "/images/hostel.webp",
            alt: "TODO: Add verified boarding house photograph",
            available: false
          }
        ]
      }
    ]
  },

  videoGallery: {
    title: "Video Gallery",
    description:
      "Explore videos related to Acharyakulam.",
    videos: [],
    emptyMessage:
      "TODO: Add verified school video links or uploaded video files."
  },

  note:
    "Replace all placeholder media with photographs and videos supplied or authorized by Acharyakulam."
};

export default galleryData;
