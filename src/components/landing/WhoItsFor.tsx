"use client";

import { Carousel } from "@/components/ui/carousel";

export default function WhoItsFor() {
  const slideData = [
    {
      title: "Anak Kosan & Mahasiswa",
      desc: "Perfect untuk tracking biaya kosan bulanan seperti listrik, wifi, belanja dapur, dan jajan bareng. Tidak perlu Excel atau catatan manual yang ribet!",
      src: "/kos.jpg",
    },
    {
      title: "Travel Squad & Backpacker",
      desc: "Split bill hotel, tiket wisata, sewa motor, dan makan saat liburan jadi mudah. Semua tercatat rapi, settle setelah pulang dari trip.",
      src: "/travel.jpg",
    },
    {
      title: "Teman Kantor & Startup Team",
      desc: "Lunch meeting, coffee break, atau team dinner jadi gampang dibagi. Tidak perlu canggung minta transfer atau nagih utang.",
      src: "/kantor.jpg",
    },
    {
      title: "Keluarga & Gathering",
      desc: "Arisan keluarga, reuni sekolah, atau acara bersama jadi lebih transparan. Semua orang tau siapa bayar apa dan berapa sisanya.",
      src: "/family.jpg",
    },
  ];
  return (
    <section className="px-6 py-10 relative">
      <div className="mx-auto max-w-300">
        <div className="flex flex-col gap-4 mb-12 text-center md:text-left">
          <h2 className="text-3xl text-gray-900 font-black tracking-tight sm:text-4xl max-w-180">
            Siapa yang Cocok Pakai SplitIn?
          </h2>
          <p className="text-lg text-gray-600 max-w-180">
            Satu solusi patungan untuk berbagai situasi.
          </p>
        </div>
        <div className="relative  w-full h-full">
          <Carousel slides={slideData} />
        </div>
      </div>
    </section>
  );
}
