import { capabilities } from "../data/resumeFacts";

export default function BadgeBar() {
  return (
    <div className="w-full bg-[#1C2541] py-5 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {capabilities.map((cap) => (
          <span key={cap} className="badge-item">
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}
