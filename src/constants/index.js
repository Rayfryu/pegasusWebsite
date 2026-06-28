import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  disc02,
  discord,
  discordBlack,
  facebook,
  figma,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  benefitIcon5,
  benefitIcon6,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  telegram,
  twitter,
  yourlogo,
} from "../assets";

export const navigation = [
  {
    id: "0",
    title: "Layanan",
    url: "#features",
  },
  {
    id: "1",
    title: "harga",
    url: "#pricing",
  },
  {
    id: "2",
    title: "keutamaan",
    url: "#how-to-use",
  },
  {
    id: "3",
    title: "Team",
    url: "#roadmap",
  },
  {
    id: "4",
    title: "New account",
    url: "#signup",
    onlyMobile: true,
  },
  {
    id: "5",
    title: "Sign in",
    url: "#login",
    onlyMobile: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const brainwaveServices = [
  "Designing solutions around real user needs.",
  "Building products based on user problems, not assumptions.",
  "Listening to users, iterating based on feedback.",
];

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "Voice recognition",
    text: "Enable the chatbot to understand and respond to voice commands, making it easier for users to interact with the app hands-free.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "Gamification",
    text: "Add game-like elements, such as badges or leaderboards, to incentivize users to engage with the chatbot more frequently.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "Chatbot customization",
    text: "Allow users to customize the chatbot's appearance and behavior, making it more engaging and fun to interact with.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "Integration with APIs",
    text: "Allow the chatbot to access external data sources, such as weather APIs or news APIs, to provide more relevant recommendations.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap4,
  },
];

export const collabText =
  "With smart automation and top-notch security, it's the perfect solution for teams looking to work smarter.";

export const collabContent = [
  {
    id: "0",
    title: "Seamless Integration",
    text: collabText,
  },
  {
    id: "1",
    title: "Smart Automation",
  },
  {
    id: "2",
    title: "Top-notch Security",
  },
];

export const collabApps = [
  {
    id: "0",
    title: "Figma",
    icon: figma,
    width: 26,
    height: 36,
  },
  {
    id: "1",
    title: "Notion",
    icon: notion,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "Discord",
    icon: discord,
    width: 36,
    height: 28,
  },
  {
    id: "3",
    title: "Slack",
    icon: slack,
    width: 34,
    height: 35,
  },
  {
    id: "4",
    title: "Photoshop",
    icon: photoshop,
    width: 34,
    height: 34,
  },
  {
    id: "5",
    title: "Protopie",
    icon: protopie,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "Framer",
    icon: framer,
    width: 35,
    height: 34,
  },
  {
    id: "7",
    title: "Raindrop",
    icon: raindrop,
    width: 38,
    height: 32,
  },
];

export const pricing = [
  {
    id: "0",
    title: "3d Modelling",
    description: "Providing services to create 3D-based models or content",
    price: "Click Button",
    features: [
      "File 3D final (.blend / .fbx / .glb / .obj)",
      "Preview render (PNG/JPG, resolusi jelas)",
      "Optimized mesh (low-poly / mid-poly as needed)",
    ],
  },
  {
    id: "1",
    title: "Website Development",
    description: "Providing web-based website and application development services tailored to user needs.",
    price: "Click Button",
    features: [
      "Website is ready to go online for users to use",
      "Responsive (HP, tablet, laptop)",
      "Basic SEO ready (title, meta, heading structure)",
    ],
  },
  {
    id: "2",
    title: "Ui Ux Design",
    description: "Providing website and application design services tailored to user needs.",
    price: "Click Button",
    features: [
      "Information architecture (page structure and content)",
      "Wireframes (low/mid fidelity)",
      "User flow",
    ],
  },
  
];

export const benefits = [
  {
    id: "0",
    title: "Website development",
    text: "Membangun website modern yang cepat, responsif, dan dirancang untuk kebutuhan bisnis Anda.",
    backgroundUrl: "./src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "Mobile app development",
    text: "Mengembangkan aplikasi mobile yang stabil, intuitif, dan siap digunakan di berbagai perangkat.",
    backgroundUrl: "./src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "3D modelling",
    text: "Menyediakan model 3D detail dan realistis untuk kebutuhan visualisasi, presentasi, atau produk digital.",
    backgroundUrl: "./src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "UI/UX design",
    text: "Merancang pengalaman pengguna yang nyaman, estetis, dan mudah digunakan untuk meningkatkan konversi.",
    backgroundUrl: "./src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "Photography and Videography",
    text: "Mendesain arsitektur sistem yang scalable, aman, dan efisien sesuai kebutuhan bisnis jangka panjang.",
    backgroundUrl: "./src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon5,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "IT consultation",
    text: "Memberikan konsultasi teknologi untuk memilih solusi terbaik dan strategi digital yang tepat.",
    backgroundUrl: "./src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon6,
    imageUrl: benefitImage2,
  },
];


export const socials = [
 
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "https://www.instagram.com/pegasushtml/?utm_source=ig_web_button_share_sheet",
  },
];
