import Link from "next/link";
import {
  IconArrowRight,
  IconChevronDown,
  IconMenu2,
} from "@tabler/icons-react";
import { OliveLogo } from "./OliveLogo";
import { Button } from "@/components/ui/Button";
import { APP_STORE_URL, navItems } from "@/lib/data";

export function Navbar() {
  return (
    <div className="w-full relative z-50">
      <div className="hidden lg:flex mx-auto w-full flex-row items-center justify-between rounded-full">
        <div className="flex flex-1 flex-row items-center">
          <Link
            href="/"
            aria-label="Return to homepage"
            className="relative z-20 mr-4 flex items-center px-2 py-1 text-sm font-normal text-black"
          >
            <OliveLogo className="w-60 md:w-70 h-14" />
          </Link>
        </div>

        <nav className="absolute inset-x-0 flex justify-center gap-1 px-4 py-3 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative flex items-center gap-1 text-neutral-700 px-4 py-2 rounded-lg hover:bg-black/[0.04] transition-colors"
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <IconChevronDown className="h-4 w-4" stroke={2} />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 relative z-40">
          <Link
            href="/sign-in"
            className="text-primary cursor-pointer text-sm font-medium hover:opacity-80"
          >
            Sign in
          </Link>
          <Button href={APP_STORE_URL} external variant="primary">
            Get Olive
            <IconArrowRight className="h-4 w-4" stroke={2} />
          </Button>
        </div>
      </div>

      <div className="lg:hidden flex w-full flex-row items-center justify-between px-2 py-2">
        <Link
          href="/"
          aria-label="Return to homepage"
          className="relative z-20 flex items-center px-2 py-1"
        >
          <OliveLogo className="w-48 h-12" />
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          className="p-2 text-black"
        >
          <IconMenu2 className="h-6 w-6" stroke={2} />
        </button>
      </div>
    </div>
  );
}
