"use client";

import { useEffect } from "react";
import type { WonosoboItem } from "@/data/wonosobo";

interface DetailPageProps {
  item: WonosoboItem;
  isSelected: boolean;
  relatedItems: WonosoboItem[];
  onClose: () => void;
  onToggleSelect: (id: string) => void;
  onOpenItem: (item: WonosoboItem) => void;
}

export function DetailPage({
  item,
  isSelected,
  relatedItems,
  onClose,
  onToggleSelect,
  onOpenItem,
}: DetailPageProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const ticketPrice = new Intl.NumberFormat("id-ID").format(item.priceValue);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`;
  const videoSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${item.title} TikTok Reels`)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-page-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#f5faf6] md:hidden"
    >
      <div className="mx-auto min-h-full w-full max-w-[390px] bg-[#f5faf6] pb-6">
        <header className="flex items-center justify-between px-4 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium text-[#163832]"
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
            Kembali ke Beranda
          </button>
          <span className="rounded-full bg-[#235347] px-3 py-1.5 text-xs font-medium text-white">
            #{item.rank} Wisata Populer
          </span>
        </header>

        <main className="px-4 pb-8">
          <div
            className="relative -mx-4 aspect-[16/9] overflow-hidden bg-gradient-to-b from-[#eaf6ed] via-[#eaf6ed] to-[#91a49a]"
          >
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#163832]">
              {item.badge}
            </span>
          </div>

          <article className="pt-5">
            <h1
              id="detail-page-title"
              className="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#051f20]"
            >
              {item.title}
            </h1>
            <p className="mt-2 text-sm leading-[1.55] text-[#3f5a53]">
              {item.description}
            </p>
          </article>

          <section aria-labelledby="detail-info-title" className="mt-6">
            <h2
              id="detail-info-title"
              className="text-base font-semibold text-[#051f20]"
            >
              Informasi Wisata
            </h2>
            <div className="mt-3 overflow-hidden rounded-[16px] border border-[#d5e6d9] bg-white px-4">
              <div className="flex items-start gap-3 py-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#163832]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="6" width="18" height="13" rx="2" />
                    <path d="M7 6V4h10v2M3 11h18M10 15h4" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-[#3f5a53]">Harga Tiket</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#051f20]">
                    Rp {ticketPrice} / orang
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#d5e6d9]" />
              <div className="flex items-start gap-3 py-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#163832]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-[#3f5a53]">Jam Buka</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#051f20]">
                    {item.hours}
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#d5e6d9]" />
              <div className="flex items-start gap-3 py-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#163832]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-[#3f5a53]">Alamat Lengkap</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#051f20]">
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section aria-label="Aksi wisata" className="mt-5 grid gap-2">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#163832] px-4 text-sm font-medium text-white"
            >
              <svg
                className="h-[18px] w-[18px]"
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
              Buka di Google Maps
            </a>
            <a
              href={videoSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d5e6d9] bg-white px-4 text-sm font-medium text-[#163832]"
            >
              <svg
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m10 9 5 3-5 3z" />
              </svg>
              Lihat Video di TikTok / Reels
            </a>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggleSelect(item.id)}
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-medium ${
                isSelected
                  ? "bg-[#daf1de] text-[#163832]"
                  : "bg-[#eaf6ed] text-[#163832]"
              }`}
            >
              + Tambah ke Jelajah
            </button>
          </section>

          {relatedItems.length > 0 && (
            <section aria-labelledby="related-items-title" className="mt-6">
              <h2
                id="related-items-title"
                className="text-base font-semibold text-[#051f20]"
              >
                Rekomendasi Wisata Lainnya
              </h2>
              <div className="mt-3 grid gap-3">
                {relatedItems.map((relatedItem) => (
                  <button
                    key={relatedItem.id}
                    type="button"
                    onClick={() => onOpenItem(relatedItem)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-[16px] border border-[#d5e6d9] bg-white p-3 text-left"
                  >
                    <span
                      className="h-[68px] w-[84px] shrink-0 rounded-[12px] bg-gradient-to-br from-[#dce9e1] via-[#b8c6bd] to-[#647c70]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-xs text-[#3f5a53]">
                        {relatedItem.badge}
                      </span>
                      <span className="mt-1 block text-sm font-semibold leading-snug text-[#051f20]">
                        {relatedItem.title}
                      </span>
                      <span className="mt-1 block text-xs text-[#3f5a53]">
                        {relatedItem.subtitle}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
