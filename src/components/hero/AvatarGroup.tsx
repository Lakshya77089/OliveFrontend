import Image from "next/image";
import { trustAvatars } from "@/lib/data";

export function AvatarGroup() {
  return (
    <div className="mb-2 flex flex-col sm:flex-row items-center justify-center gap-2">
      <div className="flex flex-row items-center justify-center">
        {trustAvatars.map((avatar) => (
          <div key={avatar.name} className="-mr-3">
            <div className="relative overflow-hidden rounded-full border-2 border-neutral-200 h-8 w-8">
              <Image
                src={avatar.src}
                alt={avatar.name}
                width={64}
                height={64}
                className="h-8 w-8 object-cover object-top"
                draggable={false}
              />
            </div>
          </div>
        ))}
        <div className="z-10 h-8 w-8 flex items-center justify-center rounded-full border-2 border-neutral-200 bg-[linear-gradient(135deg,_rgba(231,_230,_230,_0.5)_0%,_rgba(203,_203,_203,_0.5)_97%)]">
          <span className="text-xs font-medium text-black/40">3k+</span>
        </div>
      </div>
      <span className="text-xs text-neutral-600">
        Trusted by thousands of healthy families
      </span>
    </div>
  );
}
