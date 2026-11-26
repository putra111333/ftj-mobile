"use client";

interface ReferenceCreditsPageProps {
  onHomeClick: () => void;
}

const DATA_SOURCES = [
  {
    title: "Dinas Pariwisata & Kebudayaan Kab. Wonosobo",
    badge: "Data Resmi",
    description:
      "Data resmi jam operasional, tarif tiket masuk kawasan wisata Dieng, dan kalender event budaya tahunan.",
  },
  {
    title: "Portal Resmi Pemerintah Kab. Wonosobo",
    badge: "Referensi",
    description:
      "Profil sejarah wilayah, letak geografis dataran tinggi, serta panduan akses transportasi regional.",
  },
  {
    title: "Komunitas Pelestari Seni Bundengan & Lengger",
    badge: "Budaya",
    description:
      "Arsip narasi sejarah kesenian tradisional, jadwal pementasan lokal, dan dokumentasi budaya.",
  },
];

const MEDIA_CREDITS = [
  {
    category: "Wisata",
    license: "CC BY-SA 4.0",
    title: "Panorama Telaga Warna Dieng",
    source: "Wikimedia Commons / Arsip Dieng",
  },
  {
    category: "Kuliner",
    license: "CC BY 4.0",
    title: "Sajian Mie Ongklok & Sate Sapi",
    source: "Dokumentasi Kuliner Nusantara",
  },
  {
    category: "Kesenian",
    license: "CC BY-SA 4.0",
    title: "Pementasan Tari Lengger Wonosobo",
    source: "Arsip Sanggar Seni Wonosobo",
  },
];

export function ReferenceCreditsPage({
  onHomeClick,
}: ReferenceCreditsPageProps) {
  return (
    <section
      aria-labelledby="reference-credits-title"
      className="mx-[-1rem] min-h-[calc(100svh-64px)] bg-[#f4f9f5] pb-6 sm:mx-auto sm:max-w-[390px]"
    >
      <header className="flex h-[52px] items-center gap-3 bg-white px-4">
        <button
          type="button"
          onClick={onHomeClick}
          aria-label="Kembali ke Beranda"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d5e6d9] text-[#163832]"
        >
          <svg
            className="h-4 w-4"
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
        <h1
          id="reference-credits-title"
          className="text-[11px] font-medium text-[#051f20]"
        >
          Referensi &amp; Kredit Aset
        </h1>
      </header>

      <div className="space-y-3 px-4 pt-3">
        <p className="text-[10px] leading-[1.45] text-[#3f5a53]">
          Daftar sumber informasi daerah, kurasi data destinasi, serta kredit
          dokumentasi media yang digunakan pada aplikasi Jelajah Wonosobo.
        </p>

        <section aria-labelledby="data-sources-title">
          <h2
            id="data-sources-title"
            className="mb-1.5 text-[11px] font-semibold text-[#051f20]"
          >
            Sumber Data &amp; Informasi Daerah
          </h2>
          <div className="space-y-1.5">
            {DATA_SOURCES.map((source) => (
              <article
                key={source.title}
                className="rounded-[14px] border border-[#e1ece4] bg-white px-3 py-2 shadow-[0_4px_14px_rgba(5,31,32,0.06)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="max-w-[215px] text-[11px] font-medium leading-[1.25] text-[#051f20]">
                    {source.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#daf1de] px-2 py-0.5 text-[8px] font-medium text-[#235347]">
                    {source.badge}
                  </span>
                </div>
                <p className="mt-1 text-[9px] leading-[1.4] text-[#60766e]">
                  {source.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="media-credits-title">
          <h2
            id="media-credits-title"
            className="mb-1.5 text-[11px] font-semibold text-[#051f20]"
          >
            Kredit Foto &amp; Dokumentasi Media
          </h2>
          <div className="space-y-1.5">
            {MEDIA_CREDITS.map((credit) => (
              <article
                key={credit.category}
                className="rounded-[14px] border border-[#e1ece4] bg-white px-3 py-2 shadow-[0_4px_14px_rgba(5,31,32,0.06)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#eaf6ed] px-2 py-0.5 text-[8px] font-medium text-[#235347]">
                    {credit.category}
                  </span>
                  <span className="text-[8px] text-[#3f5a53]">
                    {credit.license}
                  </span>
                </div>
                <h3 className="mt-1 text-[11px] font-medium leading-[1.25] text-[#051f20]">
                  {credit.title}
                </h3>
                <p className="mt-1 text-[9px] leading-[1.4] text-[#60766e]">
                  Sumber: {credit.source}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="license-notes-title"
          className="rounded-[14px] border border-[#e1ece4] bg-white px-3 py-2.5 shadow-[0_4px_14px_rgba(5,31,32,0.06)]"
        >
          <h2
            id="license-notes-title"
            className="text-[11px] font-semibold text-[#051f20]"
          >
            Catatan Lisensi &amp; Penggunaan
          </h2>
          <p className="mt-1 text-[9px] leading-[1.45] text-[#60766e]">
            Seluruh data tarif, jam operasional, dan jadwal pentas bersifat
            informatif dan dapat berubah sewaktu-waktu mengikuti pengelola
            setempat. Atribusi foto mengikuti ketentuan lisensi Creative
            Commons yang tercantum.
          </p>
          <button
            type="button"
            onClick={onHomeClick}
            className="mt-2 flex min-h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#235347] px-3 text-[10px] font-medium text-white"
          >
            <svg
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Kembali ke Beranda
          </button>
        </section>
      </div>
    </section>
  );
}
