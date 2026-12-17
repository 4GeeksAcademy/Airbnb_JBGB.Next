import Image from "next/image";
import type { Host } from "@/types";

interface HostInfoProps {
  host: Host;
}

const HostInfo = ({ host }: HostInfoProps) => {
  return (
    <div className="flex items-center gap-3 border-b border-t border-gray-200 px-4 py-4">
      <Image
        src={host.avatar}
        alt={host.name}
        width={48}
        height={48}
        className="h-12 w-12 rounded-full object-cover"
      />
      <div>
        <p className="text-sm font-semibold text-gray-900">Anfitrión: {host.name}</p>
        <p className="text-xs text-gray-500">
          {host.yearsAsHost} {host.yearsAsHost === 1 ? "año" : "años"} como anfitrión
        </p>
      </div>
    </div>
  );
};

export default HostInfo;
