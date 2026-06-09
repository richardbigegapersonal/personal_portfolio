import { personalInfo } from "../data/resumeFacts";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0F1923] py-6 px-6 text-center">
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 13,
          fontWeight: 300,
          color: "rgba(255,255,255,0.3)",
        }}
      >
        {personalInfo.name} — {personalInfo.title}
      </p>
    </footer>
  );
}
