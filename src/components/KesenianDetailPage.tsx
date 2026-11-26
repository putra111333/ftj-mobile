"use client";

import { useEffect } from "react";
import type { WonosoboItem } from "@/data/wonosobo";

interface KesenianDetailPageProps {
  item: WonosoboItem;
  isSelected: boolean;
  selectedIds: string[];
  relatedItems: WonosoboItem[];
  onClose: () => void;
  onToggleSelect: (id: string) => void;
  onOpenItem: (item: WonosoboItem) => void;
}

const FEATURED_EVENT = {
  title: "Tari Angguk Putri",
  badge: "Seni Pertunjukan",
  description:
    "Tarian rakyat khas Kulon Progo yang memadukan gerak prajurit kolonial dengan iringan terbang, kendang, dan syair selawat bernuansa religius.",
  time: "Sabtu, 28 Nov • 19.00 – 21.30 WIB",
  location: "Pendopo Alun-Alun Wates",
};

const RECOMMENDATION_TITLES: Record<string, string> = {
  "kesenian-2": "Ruwatan Gimbal",
};

export function KesenianDetailPage({
  item,
  isSelected,
  selectedIds,
  relatedItems,
  onClose,
  onToggleSelect,
  onOpenItem,
}: KesenianDetailPageProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const isFeaturedEvent = item.id === "kesenian-1";
  const title = isFeaturedEvent ? FEATURED_EVENT.title : item.title;
  const badge = isFeaturedEvent ? FEATURED_EVENT.badge : item.badge;
  const description = isFeaturedEvent
    ? FEATURED_EVENT.description
    : item.description;
  const eventTime = isFeaturedEvent ? FEATURED_EVENT.time : item.hours;
  const location = isFeaturedEvent ? FEATURED_EVENT.location : item.location;
  const videoUrl = `https://www.tiktok.com/search?q=${encodeURIComponent(title)}`;
  const calendarUrl = new URL("https://calendar.google.com/calendar/render");
  calendarUrl.searchParams.set("action", "TEMPLATE");
  calendarUrl.searchParams.set("text", title);
  calendarUrl.searchParams.set(
    "details",
    `Pertunjukan kesenian ${title} di Wonosobo.`
  );
  calendarUrl.searchParams.set("location", location);
  if (isFeaturedEvent) {
    calendarUrl.searchParams.set("dates", "20261128T190000/20261128T213000");
    calendarUrl.searchParams.set("ctz", "Asia/Jakarta");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kesenian-detail-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#f4f9f5] md:hidden"
    >
      <div className="mx-auto min-h-full w-full max-w-[390px] bg-[#f4f9f5] pb-8">
        <header className="flex h-[61px] items-center justify-between bg-white px-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dce9e1] bg-white text-[#163832]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <span className="rounded-full bg-[#235347] px-3 py-1.5 text-[10px] font-medium text-white">
            #{item.rank} Warisan Budaya
          </span>
        </header>

        <main>
          <div
            role="img"
            aria-label={`Ilustrasi ${badge}`}
            className="relative aspect-[16/9] overflow-hidden bg-gradient-to-b from-[#eaf6ed] via-[#eaf6ed] to-[#91a49a]"
          >
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-[#163832]">
              {badge}
            </span>
          </div>

          <section className="px-4 pt-5">
            <h1
              id="kesenian-detail-title"
              className="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#051f20]"
            >
              {title}
            </h1>
            <h2 className="mt-1 text-sm font-medium text-[#051f20]">
              Cerita Singkat Kesenian
            </h2>
            <p className="mt-1 text-[13px] leading-[1.5] text-[#3f5a53]">
              {description}
            </p>
          </section>

          <section aria-labelledby="kesenian-info-title" className="mx-4 mt-4">
            <div className="overflow-hidden rounded-[16px] border border-[#d5e6d9] bg-white px-4">
              <h2
                id="kesenian-info-title"
                className="border-b border-[#e5efe8] py-3 text-sm font-semibold text-[#051f20]"
              >
                Informasi Event
              </h2>
              <div className="flex items-center gap-3 border-b border-[#e5efe8] py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#235347]">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="6" width="18" height="15" rx="2" />
                    <path d="M16 3v6M8 3v6M3 11h18" />
                  </svg>
                </span>
                <p className="text-[11px] leading-snug text-[#051f20]">
                  {eventTime}
                </p>
              </div>
              <div className="flex items-center gap-3 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#235347]">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <p className="text-[11px] leading-snug text-[#051f20]">
                  {location}
                </p>
              </div>
            </div>
          </section>

          <section aria-label="Aksi kesenian" className="mt-3 grid gap-2 px-4">
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#235347] px-3 text-[10px] font-medium text-white"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m10 8 6 4-6 4z" />
              </svg>
              Lihat Video di TikTok / Reels
            </a>
            <a
              href={calendarUrl.toString()}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#daf1de] px-3 text-[10px] font-medium text-[#163832]"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18m-11 5 2 2 4-4" />
              </svg>
              Ingatkan Saya di Kalender
            </a>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggleSelect(item.id)}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#daf1de] px-3 text-[10px] font-medium text-[#163832]"
            >
              {isSelected ? "✓ Ditambahkan ke Jelajah" : "+ Tambah ke Jelajah"}
            </button>
          </section>

          {relatedItems.length > 0 && (
            <section
              aria-labelledby="related-kesenian-title"
              className="mt-5 border-t border-[#e5efe8] px-4 pt-4"
            >
              <h2
                id="related-kesenian-title"
                className="text-[13px] font-medium text-[#051f20]"
              >
                Rekomendasi Kesenian Lainnya
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {relatedItems.map((relatedItem) => (
                  <article
                    key={relatedItem.id}
                    className="overflow-hidden rounded-[14px] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenItem(relatedItem)}
                      aria-label={`Lihat detail ${RECOMMENDATION_TITLES[relatedItem.id] ?? relatedItem.title}`}
                      className="relative block h-[128px] w-full cursor-pointer bg-gradient-to-b from-[#eaf6ed] via-[#dce9e1] to-[#91a49a]"
                    >
                      <span className="absolute left-2 top-2 rounded-full bg-[#235347] px-2 py-1 text-[9px] font-medium text-white">
                        #{relatedItem.rank}
                      </span>
                      <span className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-[9px] font-medium text-[#163832]">
                        {relatedItem.badge}
                      </span>
                    </button>
                    <div className="flex min-h-[147px] flex-col p-2">
                      <button
                        type="button"
                        onClick={() => onOpenItem(relatedItem)}
                        className="block w-full cursor-pointer text-left text-[11px] font-medium leading-tight text-[#051f20]"
                      >
                        {RECOMMENDATION_TITLES[relatedItem.id] ??
                          relatedItem.title}
                      </button>
                      <p className="mt-1 text-[9px] text-[#3f5a53]">
                        {relatedItem.subtitle}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-1 border-t border-[#eaf0eb] pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenItem(relatedItem)}
                          className="cursor-pointer text-[9px] text-[#163832] underline underline-offset-2"
                        >
                          Lihat Detail →
                        </button>
                        <button
                          type="button"
                          aria-pressed={selectedIds.includes(relatedItem.id)}
                          onClick={() => onToggleSelect(relatedItem.id)}
                          className="cursor-pointer rounded-full bg-[#235347] px-2 py-1 text-[9px] font-medium text-white"
                        >
                          + Jelajah
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}