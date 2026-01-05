import Link from "next/link";
// import Image from "next/image";
import { Ham, CarFront } from "lucide-react";

export default function Hero() {
  return (
    <section className="px-6 py-2  relative">
      <div className="mx-auto max-w-300">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center space-y-2">
            <div className="space-y-2">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-6 border border-green-100">
                <span className="block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Baru! OCR Auto-Scan Struk
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-extrabold mb-6 text-gray-900">
                Cara Termudah Split Bill & Patungan <br />
                <span className="text-green-500">Cepat, dan Tanpa Ribet.</span>
              </h1>

              {/* Subheading */}
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Aplikasi split bill online dengan fitur scan struk otomatis,
                pembagian per item, dan integrasi QRIS. Tidak perlu download
                dari App Store - langsung pakai dari browser!
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[600px]:flex-row lg:w-5/6">
              {/* CTA Buttons */}
              <Link
                href="/register"
                className="w-full py-3.5 px-6 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-glow text-center transition-all transform flex items-center justify-center gap-2"
              >
                Mulai Split Bill Gratis
                <span className="text-sm">→</span>
              </Link>
              <Link
                href="#demo"
                className="w-full py-3.5 px-6 bg-white border border-green-500 hover:border-green-600 text-green-500 hover:text-green-600 font-semibold rounded-xl text-center transition-all"
              >
                Lihat Demo
              </Link>
            </div>
          </div>
          {/* Phone Mockup */}
          <div className="relative mx-auto w-full max-w-100 lg:max-w-none">
            <div className="relative z-20 mx-auto w-60 max-w-70 bg-gray-900 rounded-[2.5rem] p-1 shadow-xl border-4 border-gray-800">
              <div className="bg-white rounded-4xl overflow-hidden h-110 relative border border-gray-200">
                {/* Phone Header */}
                <div className="px-5 pt-3 pb-4 flex justify-between items-center bg-white sticky top-0 z-20">
                  <span className="text-gray-600">☰</span>
                  <span className="font-bold text-sm">Trip to Bali</span>
                  <span className="text-gray-600">⚙️</span>
                </div>

                {/* Phone Content */}
                <div className="p-2 space-y-4 overflow-y-auto h-full pb-10 bg-gray-50">
                  {/* Total Card */}
                  <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex flex-col items-center justify-center">
                    <p className="text-xs text-green-600 font-semibold">
                      Total Expenses
                    </p>
                    <h3 className="text-sm font-bold text-green-700">
                      Rp 4.500.000
                    </h3>
                  </div>

                  {/* Expense Items */}
                  <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                        <Ham />
                      </div>
                      <div>
                        <p className="text-xs font-semibold">Warung Makan</p>
                        <p className="text-[10px] text-gray-600">
                          Paid by Budi
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold">Rp 150.000</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <CarFront />
                      </div>
                      <div>
                        <p className="text-xs font-semibold">GrabCar</p>
                        <p className="text-[10px] text-gray-600">
                          Paid by Siti
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold">Rp 42.000</span>
                  </div>

                  <div className="opacity-50 blur-[1px]">
                    <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                          ☕
                        </div>
                        <div>
                          <p className="text-sm font-bold">Coffee</p>
                          <p className="text-[10px] text-gray-500">
                            Paid by You
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold">Rp 50.000</span>
                    </div>
                  </div>
                </div>

                {/* Phone Button */}
                <div className="absolute bottom-4 left-0 right-0 px-4">
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl shadow-lg flex items-center justify-center gap-2 font-semibold text-xs">
                    <span className="text-sm">+</span>
                    Add Expense
                  </button>
                </div>
              </div>
            </div>
            {/* Glow effect behind phone */}
            <div className="absolute -top-10 md:top-10 md:right-10 z-10 size-100 rounded-full bg-green-500/20 blur-[100px]"></div>
            <div className="absolute md:-bottom-10 -left-10 z-10 size-50 rounded-full bg-green-500/20 blur-[100px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
