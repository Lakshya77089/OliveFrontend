"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IconBookmark, IconHeart, IconShare3 } from "@tabler/icons-react";
import { productCards, type ProductCard } from "@/lib/data";

const ratingDot: Record<string, string> = {
  Bad: "bg-red-500",
  Okay: "bg-amber-400",
  Good: "bg-green-500",
  None: "bg-neutral-300",
};

const toneScore = {
  bad: { text: "text-red-500", dot: "bg-red-500" },
  okay: { text: "text-amber-500", dot: "bg-amber-400" },
  good: { text: "text-green-500", dot: "bg-green-500" },
} as const;

const ROTATE_MS = 4000;

export function PhoneMockup() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % productCards.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const total = productCards.length;
  const current = productCards[index];
  const farLeft = productCards[(index - 2 + total * 2) % total];
  const nearLeft = productCards[(index - 1 + total) % total];
  const nearRight = productCards[(index + 1) % total];
  const farRight = productCards[(index + 2) % total];

  return (
    <div className="relative mx-auto mt-12 md:mt-16 w-full max-w-[1100px] px-4">
      <div className="relative flex items-start justify-center">
        <div className="hidden md:flex items-center gap-3 pt-20 lg:pt-24">
          <FloatingTile product={farLeft} side="far-left" />
          <FloatingTile product={nearLeft} side="near-left" />
        </div>

        <div className="relative mx-2 md:mx-6 lg:mx-10 w-[280px] md:w-[320px] shrink-0 z-20">
          <ActivePhone product={current} index={index} />
        </div>

        <div className="hidden md:flex items-center gap-3 pt-20 lg:pt-24">
          <FloatingTile product={nearRight} side="near-right" />
          <FloatingTile product={farRight} side="far-right" />
        </div>
      </div>
    </div>
  );
}

function ActivePhone({
  product,
  index,
}: {
  product: ProductCard;
  index: number;
}) {
  return (
    <div className="relative aspect-[9/19] rounded-[2.5rem] border-[8px] border-neutral-900 bg-neutral-50 shadow-2xl overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 w-24 h-5 bg-neutral-900 rounded-b-2xl flex items-center justify-end pr-2">
        <span className="block w-2 h-2 rounded-full bg-neutral-700" />
      </div>

      <div className="flex justify-between items-center px-5 pt-1.5 pb-1 text-[9px] font-medium text-neutral-700">
        <span>9:41</span>
        <span className="block w-3 h-1.5 rounded-sm border border-neutral-700" />
      </div>

      <div className="relative h-24 mt-1 flex items-center justify-center overflow-hidden">
        <div
          key={`hero-tile-${index}`}
          className="relative h-20 w-24 rounded-xl overflow-hidden ring-2 ring-neutral-200 animate-tile-in"
        >
          <Image
            src={product.thumbnails[0]}
            alt=""
            fill
            sizes="120px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="absolute inset-x-0 top-32 bottom-0 overflow-hidden">
        <div
          key={`details-${product.id}`}
          className="absolute inset-x-0 top-0 bottom-0 px-3 flex flex-col gap-2 animate-slide-up"
        >
          <ProductDetails product={product} />
        </div>
      </div>
    </div>
  );
}

function ProductDetails({ product }: { product: ProductCard }) {
  const tone = toneScore[product.scoreTone];

  return (
    <>
      <div className="flex items-start gap-2 pt-1">
        <div className="relative h-12 w-12 shrink-0 rounded-md overflow-hidden bg-white">
          <Image
            src={product.thumbnails[0]}
            alt=""
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[12px] font-bold text-neutral-900 leading-tight line-clamp-2">
            {product.name}
          </h3>
          <p className="text-[10px] text-neutral-500 mt-0.5">{product.brand}</p>
        </div>
        <div className="flex items-center gap-1.5 text-neutral-500 shrink-0">
          <IconHeart className="h-3.5 w-3.5" stroke={1.8} />
          <IconShare3 className="h-3.5 w-3.5" stroke={1.8} />
        </div>
      </div>

      <div className="flex items-center gap-1.5 pl-1">
        <span className={`block h-1.5 w-1.5 rounded-full ${tone.dot}`} />
        <p className={`text-[12px] font-bold ${tone.text} leading-none`}>
          {product.score}/100
        </p>
        <p className="text-[9px] text-neutral-500 leading-none ml-1">
          {product.rating}
        </p>
      </div>

      <div className="bg-white rounded-2xl p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-base">🌿</span>
          <p className="text-[11px] font-semibold text-neutral-900">
            Oliver Says:
          </p>
        </div>
        <p className="text-[10px] leading-snug text-neutral-700 line-clamp-6">
          &ldquo;{product.oliverSays}&rdquo;
        </p>
      </div>

      <div className="px-1">
        <p className="text-[12px] font-semibold text-neutral-900 mb-1.5">
          Breakdown
        </p>
        <ul className="flex flex-col gap-1">
          {product.breakdown.slice(0, 1).map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between bg-white rounded-lg px-2.5 py-1.5 shadow-sm"
            >
              <span className="flex items-center gap-1.5 text-[10px] text-neutral-700">
                <IconBookmark className="h-3 w-3" stroke={1.8} />
                {row.label}
              </span>
              <span className="flex items-center gap-1.5 text-[9px] text-neutral-500">
                <span className="bg-neutral-100 rounded px-1 py-0.5">
                  {row.rating}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${ratingDot[row.rating]}`}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

type Side = "far-left" | "near-left" | "near-right" | "far-right";

const sideClass: Record<Side, string> = {
  "far-left":
    "hidden lg:block w-20 h-20 mr-3 opacity-30 blur-[4px] scale-90",
  "near-left":
    "hidden md:block w-24 h-24 mr-6 md:mr-10 opacity-50 blur-[3px]",
  "near-right":
    "hidden md:block w-24 h-24 ml-6 md:ml-10 opacity-50 blur-[3px]",
  "far-right":
    "hidden lg:block w-20 h-20 ml-3 opacity-30 blur-[4px] scale-90",
};

function FloatingTile({
  product,
  side,
}: {
  product: ProductCard;
  side: Side;
}) {
  return (
    <div
      className={`relative shrink-0 z-10 transition-all duration-700 ${sideClass[side]}`}
    >
      <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white shadow-md">
        <Image
          src={product.thumbnails[0]}
          alt=""
          fill
          sizes="120px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
