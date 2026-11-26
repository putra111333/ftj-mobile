"use client";

import { useEffect } from "react";
import type { WonosoboItem } from "@/data/wonosobo";

interface KulinerDetailPageProps {
  item: WonosoboItem;
  isSelected: boolean;
  selectedIds: string[];
  relatedItems: WonosoboItem[];
  onClose: () => void;
  onToggleSelect: (id: string) => void;
  onOpenItem: (item: WonosoboItem) => void;
}

export function KulinerDetailPage({
  item,
  isSelected,
  selectedIds,
  relatedItems,
  onClose,
  onToggleSelect,
  onOpenItem,
}: KulinerDetailPageProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const averagePrice = new Intl.NumberFormat("id-ID").format(item.priceValue);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} Wonosobo`)}`;
  const videoUrl = `https://www.tiktok.com/search?q=${encodeURIComponent(item.title)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kuliner-detail-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#f4f9f5] md:hidden"
    >
      <div className="mx-auto min-h-full w-full max-w-[390px] bg-[#f4f9f5]">
        <header className="flex min-h-[61px] items-center justify-between px-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali ke Beranda"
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
          <span className="rounded-full bg-[#163832] px-3 py-1 text-[10px] font-medium text-white">
            #{item.rank} Kuliner Khas
          </span>
        </header>

        <main>
          <div
            className="relative aspect-[16/9] overflow-hidden bg-gradient-to-b from-[#f1f8f2] via-[#dce9e1] to-[#91a49a]"
            aria-label={`Foto ${item.title}`}
            role="img"
          >
            <span className="absolute bottom-2 left-2.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-[#163832]">
              {item.badge}
            </span>
          </div>

          <section
            aria-labelledby="kuliner-detail-title"
            className="mt-8 min-h-[190px] px-2.5 pt-4"
          >
            <h1
              id="kuliner-detail-title"
              className="max-w-[165px] text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#051f20]"
            >
              {item.title}
            </h1>
            <div className="mt-2">
              <h2 className="text-[16px] font-semibold text-[#051f20]">
                Deskripsi Kuliner
              </h2>
              <p className="mt-1 text-[13px] leading-[1.45] text-[#3f5a53]">
                {item.description}
              </p>
            </div>
          </section>

          <section
            aria-label="Harga rata-rata"
            className="mx-2.5 mt-8 flex min-h-[72px] items-center justify-between rounded-[15px] bg-white px-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#235347]">
                <svg
                  className="h-4 w-4"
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
              <p className="text-[10px] text-[#3f5a53]">Harga Rata-rata</p>
            </div>
            <p className="text-[12px] font-medium text-[#051f20]">
              Rp {averagePrice} / porsi
            </p>
          </section>

          <section aria-label="Aksi kuliner" className="mt-6 grid gap-2 px-2.5">
            <a
              href={mapsUrl}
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
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              Temukan di Resto Terdekat
            </a>
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#daf1de] px-3 text-[10px] font-medium text-[#163832]"
            >
              <svg
                className="h-3 w-3"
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
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggleSelect(item.id)}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#daf1de] px-3 text-[10px] font-medium text-[#163832]"
            >
              + Tambah ke Jelajah
            </button>
          </section>

          {relatedItems.length > 0 && (
            <section
              aria-labelledby="related-culiner-title"
              className="mt-12 px-2.5 pb-8"
            >
              <h2
                id="related-culiner-title"
                className="text-[13px] font-medium text-[#051f20]"
              >
                Rekomendasi Kuliner Lainnya
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {relatedItems.map((relatedItem) => (
                  <article
                    key={relatedItem.id}
                    className="overflow-hidden rounded-[14px] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenItem(relatedItem)}
                      aria-label={`Lihat detail ${relatedItem.title}`}
                      className="relative block h-[128px] w-full cursor-pointer bg-gradient-to-b from-[#f1f8f2] via-[#dce9e1] to-[#91a49a]"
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
                        {relatedItem.title}
                      </button>
                      <p className="mt-1 text-[9px] text-[#3f5a53]">
                        Rata-rata: Rp{" "}
                        {new Intl.NumberFormat("id-ID").format(
                          relatedItem.priceValue
                        )}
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
