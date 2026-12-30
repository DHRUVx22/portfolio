export const profile = {
  name: "Dhruv Punj",
  domain: "https://dhruvpunj.vercel.app",
  email: "22dhruvpunj@gmail.com",
  github: "https://github.com/DHRUVx22",
  linkedin: "https://www.linkedin.com/in/dhruv-punj-0b6893249/",
  intro:
    "I’m a software developer studying for an MSc in Software Engineering at the University of Limerick.",
  about: [
    "I usually learn by trying to build something. I’ll read up on how it works, put together a small version and see where I get stuck. Getting that first version to work is still my favourite part.",
    "At the moment I’m building a bus tracker for three Irish cities. One thing I’m trying to figure out is how to tell a missed trip from a perfectly good bus with a patchy GPS signal.",
    "Outside of that, I lift and run. For all my interest in software, I still keep my training log in a spreadsheet.",
  ],
  description:
    "Dhruv Punj is a developer and MSc Software Engineering student in Limerick, Ireland. Explore his software projects, experience and life in powerlifting.",
};
export const sections = [
  { id: "intro", label: "Introduction" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Work experience" },
  { id: "projects", label: "Projects" },
  { id: "sport", label: "Beyond work" },
];
export const projects = [
  {
    title: "GitHub issue classification",
    points: [
      "I compared small models with LLMs for labelling GitHub issues.",
      "Maintainers have to sort incoming issues into bugs, feature requests and questions.",
      "A model that knew one repository’s vocabulary could struggle on another.",
      "I used 3,000 issues from five repositories to compare results on familiar and unseen projects.",
    ],
    tools: "Python, TF-IDF, DistilBERT",
    url: "https://github.com/import-yuefeng/issue-classifier",
  },
  {
    title: "Gym membership system",
    points: [
      "I built the membership feature for a gym management backend.",
      "Staff needed to manage trials, freezes and cancellations across four plans.",
      "I needed to separate memberships from the main application without breaking the existing API.",
      "I moved memberships into a separate Spring Boot service behind a shared API gateway.",
    ],
    tools: "Java, Spring Boot, Maven",
    url: "https://github.com/CS6451-Advanced-Software-Design/Gym-Membership",
  },
  {
    title: "Ophthalmic disease detection",
    points: [
      "I rebuilt my final-year project to classify retinal photographs.",
      "A prediction alone didn’t show which part of the image influenced the model.",
      "Photos from the same patient could appear in both training and testing, making results look better than they were.",
      "I grouped photos by patient before splitting the data and added a heatmap to each prediction.",
    ],
    tools: "Python, ResNet-18, Flask",
    url: "https://github.com/DHRUVx22/ophthalmic-disease-detection",
  },
  {
    title: "Pothole detection",
    points: [
      "I revisited a university project to spot potholes in dashcam footage.",
      "Reviewing long stretches of road by hand takes time.",
      "I found copies of training images in the test set, which inflated the original score.",
      "I kept entire drives out of training and tested the model on those unseen roads.",
    ],
    tools: "Python, ONNX, computer vision",
    url: "https://github.com/DHRUVx22/pothole-detection",
  },
  {
    title: "Ghost Bus Tracker",
    status: "In progress",
    points: [
      "I’m tracking Bus Éireann services in Limerick, Cork and Galway.",
      "I want to help passengers see how often scheduled buses actually turn up.",
      "A bus can disappear from the live feed even when it’s still running.",
      "I matched live buses to timetable trip IDs. Next, I’ll check for gaps in GPS coverage before flagging trips.",
    ],
    tools: "TypeScript, Node.js, GTFS Realtime",
  },
];
export const experience = [
  {
    role: "AI & Data Science Intern",
    company: "Admix Media",
    dates: "February – June 2025",
    description:
      "I helped add a recommendation engine and a virtual assistant to the company website. I also investigated API failures and documented the integration.",
  },
];
export const education = [
  {
    school: "University of Limerick",
    degree: "MSc in Software Engineering",
    dates: "September 2026 – August 2027 (expected)",
  },
  {
    school: "Manipal University Jaipur",
    degree: "B.Tech in Information Technology",
    dates: "2021 – 2025",
  },
];
export const sport = {
  heading: "In the gym and back on the track",
  story: [
    "I’d been going to the gym for about six weeks when lockdown started in 2020. When I got back to it, I spent a lot of time learning how to lift properly. A few years later, I was helping other people work on the same things.",
    "In 2023, I won silver in powerlifting at BITS Pilani’s BOSM. A year later, I went back as captain of Manipal Jaipur’s powerlifting team.",
    "Most of my time as captain went into planning training and working on technique with the guys.",
    "These days, I do a mix of weight training, running and swimming.",
  ],
  favourites: [
    { label: "Favourite film", title: "The Godfather", aside: "An offer I couldn’t refuse." },
    { label: "Favourite game", title: "Red Dead Redemption 2", aside: "Still not over it." },
  ],
  records: [
    { lift: "Squat", kg: 210 },
    { lift: "Bench", kg: 140 },
    { lift: "Deadlift", kg: 230 },
  ],
};
// Add only approved assets, with paths relative to assets/.
export const media: {
  cv?: string;
  photo?: { file: string; alt: string; width: number; height: number };
} = {};
