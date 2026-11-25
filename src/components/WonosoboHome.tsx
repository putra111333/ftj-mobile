"use client";

import { useMemo, useState } from "react";
import {
  SECTION_META,
  WONOSOBO_ITEMS,
  type CategorySection,
  type WonosoboItem,
} from "@/data/wonosobo";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { RankCard } from "./RankCard";
import { DetailModal } from "./DetailModal";
import { RouteDrawer } from "./RouteDrawer";

const SECTIONS: CategorySection[] = ["wisata", "kuliner", "kesenian"];

export function WonosoboHome() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeDetail, setActiveDetail] = useState<WonosoboItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);

  const selectedItems = useMemo(
    () => WONOSOBO_ITEMS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToExplore = () => {
    const el = document.getElementById("wisata");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar
        selectedCount={selectedIds.length}
        onOpenRoutePlanner={() => setIsDrawerOpen(true)}
        onExploreClick={scrollToExplore}
        onSelectSearchItem={(item) => setActiveDetail(item)}
        onOpenCredits={() => setIsCreditsOpen(true)}
      />

      <main className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
        <HeroSection
          onOpenRoutePlanner={() => setIsDrawerOpen(true)}
          onExploreClick={scrollToExplore}
          selectedCount={selectedIds.length}
        />

        {SECTIONS.map((sectionKey) => {
          const meta = SECTION_META[sectionKey];
          const items = WONOSOBO_ITEMS.filter(
            (item) => item.section === sectionKey
          );

          return (
            <section
              key={sectionKey}
              id={meta.anchor}
              aria-labelledby={`heading-${sectionKey}`}
              className="mt-12 scroll-mt-24"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2
                  id={`heading-${sectionKey}`}
                  className="text-[26px] font-medium leading-[1.1875] tracking-[-0.015em] text-[#051f20] sm:text-[32px]"
                >
                  {meta.title}
                </h2>

                <button
                  type="button"
                  onClick={() => setActiveDetail(items[0])}
                  className="inline-flex cursor-pointer items-center gap-1 py-2 text-sm font-medium tracking-[0.005em] text-[#235347] transition-colors hover:text-[#163832]"
                >
                  <span>Selengkapnya</span>
                  <span aria-hidden="true">&gt;</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {items.map((item) => (
                  <RankCard
                    key={item.id}
                    item={item}
                    isSelected={selectedIds.includes(item.id)}
                    onToggleSelect={toggleSelect}
                    onOpenDetail={setActiveDetail}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* Floating Route Indicator when user selects at least 1 item */}
        {selectedIds.length > 0 && (
          <div className="fixed right-6 bottom-6 z-40">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#163832] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_rgba(5,31,32,0.25)] transition-transform hover:scale-[1.02] hover:bg-[#235347]"
            >
              <span>Rute Jelajah</span>
              <span className="rounded-full bg-[#daf1de] px-2 py-0.5 text-xs font-medium text-[#163832]">
                {selectedIds.length}
              </span>
            </button>
          </div>
        )}

        <DetailModal
          item={activeDetail}
          isSelected={
            activeDetail ? selectedIds.includes(activeDetail.id) : false
          }
          onClose={() => setActiveDetail(null)}
          onToggleSelect={toggleSelect}
        />

        <RouteDrawer
          isOpen={isDrawerOpen}
          items={selectedItems}
          onClose={() => setIsDrawerOpen(false)}
          onRemoveItem={toggleSelect}
          onClearAll={() => setSelectedIds([])}
        />

        {isCreditsOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Referensi & Kredit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#051f20]/50 p-4 backdrop-blur-xs"
            onClick={() => setIsCreditsOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-[0_24px_64px_rgba(5,31,32,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#d5e6d9] pb-3">
                <h2 className="text-lg font-medium text-[#051f20]">
                  Referensi &amp; Kredit
                </h2>
                <button
                  type="button"
                  onClick={() => setIsCreditsOpen(false)}
                  aria-label="Tutup"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#eaf6ed] text-xs font-medium text-[#163832]"
                >
                  ✕
                </button>
              </div>
              <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3f5a53]">
                <p>
                  <strong className="font-medium text-[#051f20]">
                    Jelajah Wonosobo
                  </strong>{" "}
                  — Kurasi destinasi wisata alam, kuliner khas, dan seni budaya
                  Kabupaten Wonosobo, Jawa Tengah.
                </p>
                <p className="text-xs">
                  Panorama Utama: Telaga Warna &amp; Dataran Tinggi Dieng,
                  Wonosobo.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
