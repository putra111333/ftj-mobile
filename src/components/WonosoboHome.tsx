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
import { ExplorationPage } from "./ExplorationPage";
import { RankCard } from "./RankCard";
import { DetailModal } from "./DetailModal";
import { DetailPage } from "./DetailPage";
import { KulinerDetailPage } from "./KulinerDetailPage";
import { KesenianDetailPage } from "./KesenianDetailPage";
import { RouteDrawer } from "./RouteDrawer";
import { ReferenceCreditsPage } from "./ReferenceCreditsPage";

const SECTIONS: CategorySection[] = ["wisata", "kuliner", "kesenian"];
type ActivePage = "home" | "explore" | "credits";

export function WonosoboHome() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeDetail, setActiveDetail] = useState<WonosoboItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activePage, setActivePage] = useState<ActivePage>("home");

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

  const showExplorePage = () => {
    setActivePage("explore");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showHomePage = () => {
    setActivePage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showCreditsPage = () => {
    setActiveDetail(null);
    setActivePage("credits");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar
        selectedCount={selectedIds.length}
        activePage={activePage}
        onOpenRoutePlanner={() => setIsDrawerOpen(true)}
        onExploreClick={showExplorePage}
        onHomeClick={showHomePage}
        onSelectSearchItem={(item) => setActiveDetail(item)}
        onOpenCredits={showCreditsPage}
      />

      <main
        id="top"
        className="mx-auto max-w-[1440px] px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-20 lg:px-8"
      >
        {activePage === "credits" ? (
          <ReferenceCreditsPage onHomeClick={showHomePage} />
        ) : activePage === "home" ? (
          <>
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
                  className="mt-8 scroll-mt-28 sm:mt-12 sm:scroll-mt-24"
                >
                  <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4 sm:gap-4">
                    <h2
                      id={`heading-${sectionKey}`}
                      className="text-[20px] font-medium leading-[1.1875] tracking-[-0.015em] text-[#051f20] sm:text-[26px] lg:text-[32px]"
                    >
                      {meta.title}
                    </h2>

                    <button
                      type="button"
                      onClick={() => setActiveDetail(items[0])}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 py-2 text-xs font-medium tracking-[0.005em] text-[#235347] transition-colors hover:text-[#163832] sm:text-sm"
                    >
                      <span>Selengkapnya</span>
                      <span aria-hidden="true">&gt;</span>
                    </button>
                  </div>

                  <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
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

            <footer className="mt-8 border-t border-[#d5e6d9] pt-5 text-center md:hidden">
              <button
                type="button"
                onClick={showCreditsPage}
                className="cursor-pointer text-xs font-medium text-[#3f5a53] underline decoration-[#3f5a53]/40 underline-offset-4"
              >
                Referensi &amp; Kredit
              </button>
            </footer>
          </>
        ) : (
          <ExplorationPage
            items={WONOSOBO_ITEMS}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onOpenDetail={setActiveDetail}
            onOpenCredits={showCreditsPage}
          />
        )}

        {/* Floating Route Indicator when user selects at least 1 item */}
        {selectedIds.length > 0 && (
          <div className="fixed right-6 bottom-6 z-40 hidden md:block">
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

        {activeDetail?.section === "wisata" ? (
          <>
            <DetailPage
              item={activeDetail}
              isSelected={selectedIds.includes(activeDetail.id)}
              relatedItems={WONOSOBO_ITEMS.filter(
                (item) =>
                  item.section === "wisata" && item.id !== activeDetail.id
              )}
              onClose={() => setActiveDetail(null)}
              onToggleSelect={toggleSelect}
              onOpenItem={setActiveDetail}
            />
            <div className="hidden md:block">
              <DetailModal
                item={activeDetail}
                isSelected={selectedIds.includes(activeDetail.id)}
                onClose={() => setActiveDetail(null)}
                onToggleSelect={toggleSelect}
              />
            </div>
          </>
        ) : activeDetail?.section === "kuliner" ? (
          <>
            <KulinerDetailPage
              item={activeDetail}
              isSelected={selectedIds.includes(activeDetail.id)}
              selectedIds={selectedIds}
              relatedItems={WONOSOBO_ITEMS.filter(
                (item) =>
                  item.section === "kuliner" && item.id !== activeDetail.id
              )}
              onClose={() => setActiveDetail(null)}
              onToggleSelect={toggleSelect}
              onOpenItem={setActiveDetail}
            />
            <div className="hidden md:block">
              <DetailModal
                item={activeDetail}
                isSelected={selectedIds.includes(activeDetail.id)}
                onClose={() => setActiveDetail(null)}
                onToggleSelect={toggleSelect}
              />
            </div>
          </>
        ) : activeDetail?.section === "kesenian" ? (
          <>
            <KesenianDetailPage
              item={activeDetail}
              isSelected={selectedIds.includes(activeDetail.id)}
              selectedIds={selectedIds}
              relatedItems={WONOSOBO_ITEMS.filter(
                (item) =>
                  item.section === "kesenian" && item.id !== activeDetail.id
              )}
              onClose={() => setActiveDetail(null)}
              onToggleSelect={toggleSelect}
              onOpenItem={setActiveDetail}
            />
            <div className="hidden md:block">
              <DetailModal
                item={activeDetail}
                isSelected={selectedIds.includes(activeDetail.id)}
                onClose={() => setActiveDetail(null)}
                onToggleSelect={toggleSelect}
              />
            </div>
          </>
        ) : (
          <DetailModal
            item={activeDetail}
            isSelected={
              activeDetail ? selectedIds.includes(activeDetail.id) : false
            }
            onClose={() => setActiveDetail(null)}
            onToggleSelect={toggleSelect}
          />
        )}

        <RouteDrawer
          isOpen={isDrawerOpen}
          items={selectedItems}
          onClose={() => setIsDrawerOpen(false)}
          onRemoveItem={toggleSelect}
          onClearAll={() => setSelectedIds([])}
        />

      </main>

      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d5e6d9] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(5,31,32,0.06)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex h-16 max-w-[480px] items-center justify-around">
          <button
            type="button"
            onClick={showHomePage}
            aria-current={activePage === "home" ? "page" : undefined}
            className={`flex min-w-20 cursor-pointer flex-col items-center gap-1 text-[10px] font-medium ${
              activePage === "home" ? "text-[#163832]" : "text-[#3f5a53]"
            }`}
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
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
            </svg>
            Beranda
          </button>
          <button
            type="button"
            onClick={showExplorePage}
            aria-current={activePage === "explore" ? "page" : undefined}
            className={`flex min-w-20 cursor-pointer flex-col items-center gap-1 text-[10px] font-medium ${
              activePage === "explore"
                ? "min-w-24 rounded-full bg-[#daf1de] px-3 py-1.5 text-[#163832]"
                : "text-[#3f5a53]"
            }`}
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
              <circle cx="12" cy="12" r="9" />
              <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z" />
            </svg>
            Eksplorasi
          </button>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="relative flex min-w-20 cursor-pointer flex-col items-center gap-1 text-[10px] font-medium text-[#3f5a53]"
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
              <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" />
              <circle cx="12" cy="9" r="2.2" />
            </svg>
            Jelajah
            {selectedIds.length > 0 && (
              <span className="absolute top-0 left-1/2 ml-2 flex h-4 min-w-4 -translate-y-1/3 items-center justify-center rounded-full bg-[#163832] px-1 text-[9px] text-white">
                {selectedIds.length}
              </span>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
