import { IconArrowRight, IconBrandApple } from "@tabler/icons-react";
import { AvatarGroup } from "./AvatarGroup";
import { Button } from "@/components/ui/Button";
import { APP_STORE_URL } from "@/lib/data";

export function HeroContent() {
  return (
    <div className="flex flex-col items-center px-4">
      <AvatarGroup />

      <h1 className="relative z-50 py-2 md:pt-8 pb-4 mx-auto mt-4 max-w-2xl text-primary text-center font-semibold tracking-tight text-4xl md:text-7xl text-balance">
        The Safest Way to Shop for Groceries
      </h1>

      <p className="mx-auto max-w-xl text-center text-[#1F1F1F99] text-base md:text-lg">
        Use the Olive Food Scanner App to Instantly Eliminate Harmful
        Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food
        Insights
      </p>

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
        <Button
          href={APP_STORE_URL}
          external
          variant="primary"
          className="px-5 py-2.5 text-sm gap-2 shadow-none"
        >
          <IconBrandApple className="h-4 w-4" stroke={1.8} fill="currentColor" />
          Download for iOS
        </Button>
      </div>
    </div>
  );
}
