"use client";

import { useMemo, useState } from "react";
import {
  SECTION_META,
  type CategorySection,
  type WonosoboItem,
} from "@/data/wonosobo";

type SectionFilter = CategorySection | "semua";
type SortOption = "rank" | "price" | "name";

interface ExplorationPageProps {
  items: WonosoboItem[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onOpenDetail: (item: WonosoboItem) => void;
  onOpenCredits: () => void;
}

const SECTION_FILTERS: { value: SectionFilter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "wisata", label: "Wisata" },
  { value: "kuliner", label: "Kuliner" },
  { value: "kesenian", label: "Kesenian" },
];

export function ExplorationPage({
  items,
  selectedIds,
  onToggleSelect,
  onOpenDetail,
  onOpenCredits,
}: ExplorationPageProps) {
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("semua");
  const [badgeFilter, setBadgeFilter] = useState("Semua");
  const [query, setQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("rank");
  const [showBadgeFilters, setShowBadgeFilters] = useState(true);

  const badgeFilters = useMemo(() => {
    const badges = items
      .filter(
        (item) => sectionFilter === "semua" || item.section === sectionFilter
      )
      .map((item) => item.badge);
    const preferredOrder = ["Wisata Alam", "Makanan Berat", "Seni Tari"];
    const uniqueBadges = Array.from(new Set(badges));

    uniqueBadges.sort((first, second) => {
      const firstIndex = preferredOrder.indexOf(first);
      const secondIndex = preferredOrder.indexOf(second);
      if (firstIndex === -1) return secondIndex === -1 ? 0 : 1;
      if (secondIndex === -1) return -1;
      return firstIndex - secondIndex;
    });

    return ["Semua", ...uniqueBadges];
  }, [items, sectionFilter]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    const results = items.filter((item) => {
      const matchesSection =
        sectionFilter === "semua" || item.section === sectionFilter;
      const matchesBadge = badgeFilter === "Semua" || item.badge === badgeFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          item.title,
          item.subtitle,
          item.badge,
          item.location,
          item.description,
          SECTION_META[item.section].title,
        ].some((value) =>
          value.toLocaleLowerCase("id").includes(normalizedQuery)
        );

      return matchesSection && matchesBadge && matchesQuery;
    });

    return results.sort((first, second) => {
      if (sortOption === "price") return first.priceValue - second.priceValue;
      if (sortOption === "name") return first.title.localeCompare(second.title);
      return first.rank - second.rank;
    });
  }, [badgeFilter, items, query, sectionFilter, sortOption]);

  const changeSection = (section: SectionFilter) => {
    setSectionFilter(section);
    setBadgeFilter("Semua");
  };

  return (
    <section
      aria-labelledby="exploration-title"
      className="mx-[-1rem] min-h-[calc(100svh-64px)] bg-[#f5faf7] pb-8 sm:mx-auto sm:max-w-[820px] sm:bg-transparent sm:pt-8"
    >
      <div className="bg-white px-4 pt-3 pb-3 sm:bg-transparent sm:px-0 sm:pt-0">
        <div className="flex items-center justify-between gap-3">
          <h1
            id="exploration-title"
            className="text-[26px] font-semibold tracking-[-0.02em] text-[#051f20] sm:text-[30px]"
          >
            Eksplorasi
          </h1>
          <button
            type="button"
            aria-label="Tampilkan atau sembunyikan filter kategori"
            aria-expanded={showBadgeFilters}
            onClick={() => setShowBadgeFilters((current) => !current)}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d5e6d9] bg-white text-[#163832] transition-colors"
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
              <path d="M4 7h9m4 0h3M4 17h3m4 0h9" />
              <circle cx="15" cy="7" r="2" fill="currentColor" />
              <circle cx="9" cy="17" r="2" fill="currentColor" />
            </svg>
          </button>
        </div>

        <label className="mt-3 flex items-center gap-2 rounded-full border border-[#d5e6d9] bg-white px-4 py-3 focus-within:border-[#235347]">
          <svg
            className="h-4 w-4 shrink-0 text-[#3f5a53]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari wisata, kuliner, atau kesenian..."
            aria-label="Cari destinasi eksplorasi"
            className="w-full bg-transparent text-xs text-[#051f20] placeholder:text-[#3f5a53]/75 focus:outline-none sm:text-sm"
          />
        </label>
      </div>

      <div className="border-t border-[#e5efe8] px-4 pt-3 sm:border-0 sm:px-0 sm:pt-0">
        <div
          role="group"
          aria-label="Kategori eksplorasi"
          className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTION_FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={sectionFilter === filter.value}
              onClick={() => changeSection(filter.value)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors ${
                sectionFilter === filter.value
                  ? "bg-[#163832] text-white"
                  : "border border-[#d5e6d9] bg-white text-[#3f5a53]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {showBadgeFilters && (
          <div
            role="group"
            aria-label="Subkategori"
            className="mt-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {badgeFilters.map((badge) => (
              <button
                key={badge}
                type="button"
                aria-pressed={badgeFilter === badge}
                onClick={() => setBadgeFilter(badge)}
                className={`shrink-0 cursor-pointer rounded-full px-3 py-2 text-xs transition-colors ${
                  badgeFilter === badge
                    ? "bg-[#daf1de] font-medium text-[#163832]"
                    : "border border-[#d5e6d9] bg-white text-[#3f5a53]"
                }`}
              >
                {badge}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-[#3f5a53] sm:text-sm">
            Menampilkan {filteredItems.length} item
          </p>
          <label className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#d5e6d9] bg-white px-3 py-2.5 text-xs text-[#3f5a53]">
            <span>Urutkan:</span>
            <select
              value={sortOption}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value === "rank" || value === "price" || value === "name") {
                  setSortOption(value);
                }
              }}
              aria-label="Urutkan destinasi"
              className="max-w-[130px] cursor-pointer bg-transparent font-medium text-[#163832] focus:outline-none"
            >
              <option value="rank">Rank Tertinggi</option>
              <option value="price">Harga Terendah</option>
              <option value="name">Nama A-Z</option>
            </select>
          </label>
        </div>

        {filteredItems.length > 0 ? (
          <div className="mt-3 space-y-3">
            {filteredItems.map((item) => {
              const isSelected = selectedIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="flex gap-3 rounded-[20px] border border-[#d5e6d9]/80 bg-white p-3 shadow-[0_8px_24px_rgba(5,31,32,0.06)] sm:gap-4 sm:p-4"
                >
                  <div
                    aria-hidden="true"
                    className="h-24 w-24 shrink-0 rounded-2xl bg-[#eaf6ed]"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#163832] px-2 py-0.5 text-[11px] font-medium text-white">
                          #{item.rank}
                        </span>
                        <span className="max-w-[60%] truncate rounded-full bg-[#eaf6ed] px-2 py-0.5 text-[11px] font-medium text-[#163832]">
                          {item.badge}
                        </span>
                      </div>
                      <h2 className="mt-1.5 text-[20px] font-semibold leading-tight text-[#051f20]">
                        {item.title}
                      </h2>
                      <p className="mt-1 truncate text-sm leading-relaxed text-[#3f5a53]">
                        {item.section === "wisata"
                          ? `${item.subtitle} • ${item.hours}`
                          : item.subtitle}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(item)}
                        className="shrink-0 cursor-pointer text-xs font-medium text-[#235347] underline decoration-[#235347]/40 underline-offset-2"
                      >
                        Detail →
                      </button>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onToggleSelect(item.id)}
                        className={`shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? "bg-[#daf1de] text-[#163832]"
                            : "bg-[#163832] text-white"
                        }`}
                      >
                        {isSelected ? "✓ Terpilih" : "+ Jelajah"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-[#d5e6d9] bg-white p-6 text-center text-sm text-[#3f5a53]">
            Tidak ada destinasi yang cocok. Coba ubah kata pencarian atau filter.
          </p>
        )}

      <footer className="mt-4 border-t border-[#d5e6d9] pt-5 text-center">
        <button
          type="button"
          onClick={onOpenCredits}
          className="cursor-pointer text-xs text-[#3f5a53] underline decoration-[#3f5a53]/40 underline-offset-4"
        >
          Halaman Referensi &amp; Kredit Aset
        </button>
          </footer>
      </div>
    </section>
  );
}
