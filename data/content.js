// ✏️ Saara content yahan se change hota hai — components ko touch karne ki zaroorat nahi.
export const profile = {
  name: "MUHAMMAD TAHA",
  short: "MT.",
  role: "Mechanical Engineer",
  sub: "& SolidWorks Designer",
  photo: "/profile.png",        // transparent PNG (background removed) — public/ folder me rakho
  photoAbout: "/profile.png",   // About section ki photo
  email: "tahamatloobmughal@gmail.com", // ✏️ confirm / change karo
  intro: [
    "Hi, I'm Muhammad Taha. A mechanical engineer who enjoys turning ideas into precise, buildable designs.",
    "I work with SolidWorks and am an active member of engineering societies including SPE and ASNT.",
  ],
  education: "Mechanical Engineering — add university and year here.",
  certifications: "SolidWorks CSWA preparation, SolidWorks Industrial Level, ASME EFx '24, SPE and ASNT memberships.",
};

export const nav = ["Home", "About", "Services", "Projects", "Certificates", "Experience", "Contact"];

export const skills = ["SolidWorks", "CSWA", "3D CAD Modeling", "Mechanical Design", "Engineering Drawings", "Assemblies", "Teamwork", "Volunteering"];

export const services = [
  "3D CAD Modeling",
  "Mechanical Part Design",
  "Assemblies & Drawings",
  "Design Documentation",
  "Prototyping Support",
  "Engineering Research",
];

// 🔧 Projects: sirf yeh list change karni hai. image: "/projects/name.jpg" (public/projects/ me rakho)
export const projects = [
  { tag: "Mechanical design", title: "GEARBOX ASSEMBLY", desc: "Dummy project. Two-stage gearbox modelled in SolidWorks with full assembly and technical drawings.", tech: ["SolidWorks", "Assembly", "Drawings"], link: "#", cta: "View project", repo: "", image: "" },
  { tag: "Academic project", title: "HEAT EXCHANGER STUDY", desc: "Dummy project. Thermal analysis and sizing of a shell-and-tube heat exchanger.", tech: ["Thermodynamics", "Excel", "Sizing"], link: "#", cta: "View project", repo: "", image: "" },
  { tag: "Prototype", title: "ROBOTIC ARM", desc: "Dummy project. A 3-axis robotic arm designed for pick-and-place tasks.", tech: ["SolidWorks", "3D Printing"], link: "#", cta: "View project", repo: "", image: "" },
];

// 🏅 Certificates: image public/certificates/ me hai. link ho to "Verify" button aata hai.
export const certificates = [
  { title: "Associate Member", issuer: "American Society for Nondestructive Testing (ASNT)", date: "2026 – 2028", category: "Memberships", badge: "ASNT" },
  { title: "Member", issuer: "Society of Petroleum Engineers (SPE)", date: "Joined 2026", category: "Memberships", image: "/certificates/spe-member.jpg" },
  { title: "SOLIDWORKS: Become a Certified Associate Today (CSWA)", issuer: "Udemy · Ahmed Metwalli", date: "Aug 5, 2024", category: "Courses", image: "/certificates/solidworks-cswa.jpg", link: "https://ude.my/UC-2f9aaa1c-19f0-42e9-9a3d-8f4f6fbd3ad0" },
  { title: "SolidWorks: Basic to Industrial Level Certification", issuer: "Udemy · Ganesh Kadam", date: "Jul 25, 2024", category: "Courses", image: "/certificates/solidworks-industrial.jpg", link: "https://ude.my/UC-b969fe11-207a-497c-bea9-cd807c993d4f" },
  { title: "ASME EFx '24 — Certificate of Appreciation", issuer: "ASME NUST CEME Student Section", date: "Apr 26–28, 2024", category: "Events", image: "/certificates/asme-efx24.jpg" },
  { title: "Certificate of Appreciation", issuer: "NUST Volunteers Club — Karma Wing", date: "", category: "Volunteering", image: "/certificates/nust-volunteers.jpg" },
  { title: "Certificate of Participation", issuer: "Alkhidmat Foundation — Agosh Home, Murree", date: "", category: "Volunteering", image: "/certificates/alkhidmat.jpg" },
];

export const experience = [
  { year: "2026", title: "Joined SPE and ASNT", desc: "Became a member of the Society of Petroleum Engineers and an Associate member of the American Society for Nondestructive Testing.", tags: ["SPE", "ASNT"] },
  { year: "2024", title: "Completed two SolidWorks certifications", desc: "Finished a CSWA preparation course and an industrial-level SolidWorks course, 5 hours each.", tags: ["SolidWorks", "CSWA"] },
  { year: "2024", title: "ASME EFx '24 at NUST CEME", desc: "Took part in the three-day ASME event held at NUST CEME, Rawalpindi.", tags: ["ASME", "NUST"] },
];

export const links = [
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "Email", href: "mailto:tahamatloobmughal@gmail.com" },
];
