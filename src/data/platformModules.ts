export interface PlatformModule {
  num: string;
  title: string;
  description: string;
  image: string;
  glowClass: string;
  strokeColor: string;
  delay: string;
}

export const platformModules: PlatformModule[] = [
  {
    num: "01",
    title: "Admissions & Student Directory",
    description:
      "Capture enquiries, digitize student onboarding, manage class/course allocations, and keep complete records in one searchable directory.",
    image: "/images/Admissions%20%26%20Student%20Directory.png",
    glowClass:
      "from-[#0a1a3a] via-[#0b1326] to-[#080c17] hover:border-blue-400/40",
    strokeColor: "rgba(96, 165, 250, 0.35)",
    delay: "0s",
  },
  {
    num: "02",
    title: "Fee & Finance Management",
    description:
      "Automate fee structures, track expected vs. collected payments, send due reminders, and generate clear financial reports.",
    image: "/images/Fee%20%26%20Finance%20Management.png",
    glowClass:
      "from-[#261a08] via-[#171209] to-[#0c0d12] hover:border-amber-400/40",
    strokeColor: "rgba(251, 191, 36, 0.35)",
    delay: "0.7s",
  },
  {
    num: "03",
    title: "Attendance & Live Analytics",
    description:
      "Track student and staff attendance in real time while monitoring admissions trends, collections, and daily campus metrics.",
    image: "/images/Attendance%20%26%20Live%20Analytics.png",
    glowClass:
      "from-[#08241d] via-[#091715] to-[#090d11] hover:border-emerald-400/40",
    strokeColor: "rgba(52, 211, 153, 0.35)",
    delay: "1.4s",
  },
  {
    num: "04",
    title: "Academics, Homework & Timetable",
    description:
      "Coordinate schedules, daily homework, lesson plans, and parent-teacher meetings effortlessly across classrooms and departments.",
    image: "/images/Academics%2C%20Homework%20%26%20Timetable.png",
    glowClass:
      "from-[#1b1236] via-[#120e24] to-[#090b12] hover:border-violet-400/40",
    strokeColor: "rgba(167, 139, 250, 0.35)",
    delay: "0.2s",
  },
  {
    num: "05",
    title: "Digital Certificates & Student Notes",
    description:
      "Issue bonafide, offer, or leaving certificates faster and share academic, behavior, or health notes directly with parents.",
    image: "/images/Digital%20Certificates%20%26%20Student%20Notes.png",
    glowClass:
      "from-[#2a0f1b] via-[#190c14] to-[#0a0b10] hover:border-rose-400/40",
    strokeColor: "rgba(251, 113, 133, 0.35)",
    delay: "0.9s",
  },
  {
    num: "06",
    title: "Staff & Role-Based Portals",
    description:
      "Onboard teachers, faculty, and school administrators with tailored permissions and dedicated mobile portals for every role.",
    image: "/images/Staff%20%26%20Role-Based%20Portals.png",
    glowClass:
      "from-[#0a2235] via-[#0b1521] to-[#090b10] hover:border-sky-400/40",
    strokeColor: "rgba(56, 189, 248, 0.35)",
    delay: "1.5s",
  },
];
