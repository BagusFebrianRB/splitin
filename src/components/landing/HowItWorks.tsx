"use client";
import React from "react";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import Image from "next/image";

const content = [
  {
    title: "Foto Struk atau Input Manual",
    description:
      "Ambil foto struk belanja atau makan bersama, lalu biarkan sistem membaca dan mencatat item secara otomatis. Kalau struk tidak tersedia atau ingin lebih cepat, kamu juga bisa menambahkan item secara manual dengan mudah dan fleksibel.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="/receipt.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
      </div>
    ),
  },
  {
    title: "Tentukan Siapa Pesan Apa",
    description:
      "Setiap item bisa langsung di-assign ke orang yang tepat, baik untuk satu orang saja maupun dibagi bersama teman lain. Pembagian jadi lebih adil dan transparan karena semua orang hanya membayar apa yang memang mereka pesan.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="/group.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
      </div>
    ),
  },
  {
    title: "Lihat & Bayar Settlement",
    description:
      "SplitIn akan menghitung total dan sisa tagihan secara otomatis, lengkap dengan siapa berutang ke siapa dan berapa jumlahnya. Pembayaran bisa dilakukan lewat Transfer manual atau e-wallet, lalu ditandai sebagai sudah dibayar—tanpa ribet, tanpa salah hitung, dan tanpa drama di akhir.",
    content: (
      <div className="flex h-full w-full items-center justify-center  text-white">
        <Image
          src="/pay.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-10 relative">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 mb-12 text-center md:text-left">
          <h2 className="text-3xl text-gray-900 font-black tracking-tight sm:text-4xl max-w-180">
            Cara Kerja Split Bill di SplitIn
          </h2>
          <p className="text-lg text-gray-600 max-w-180">
            Cara mudah membagi tagihan dengan praktis dan transparan.
          </p>
        </div>
        <StickyScroll content={content} />
      </div>
    </section>
  );
}
