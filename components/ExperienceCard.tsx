import Image from "next/image";
import type { Experience } from "@/types";

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  return (
    <div className="w-36 shrink-0">
      <div className="mb-2 h-36 w-full overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={experience.image}
          alt={experience.title}
          width={144}
          height={144}
          className="h-full w-full object-cover"
          loading="eager"
        />
      </div>
      <p className="text-sm font-medium text-gray-800">{experience.title}</p>
    </div>
  );
};

export default ExperienceCard;
