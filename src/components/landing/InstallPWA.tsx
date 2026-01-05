import Link from "next/link";
// import Image from "next/image";

export default function InstallPWA() {
  return (
    <section className="px-6 pt-10 pb-12 relative">
      {/* Background blur effect */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-6 border border-green-100">
        <span className="text-base">🇮🇩</span>
        Made for Indonesia
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-extrabold leading-[1.1] mb-6 text-gray-900">
        Expense Sharing for Indonesia. <br />
        <span className="text-green-500">No App Store Needed.</span>
      </h1>

      {/* Subheading */}
      <p className="text-lg text-slate-600 leading-relaxed mb-8">
        Stop calculating manually. SplitIn handles the math, reminders, and
        settlement with GoPay, OVO, and QRIS support.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-3">
        <Link
          href="/register"
          className="w-full py-3.5 px-6 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-glow text-center transition-all transform active:scale-95 flex items-center justify-center gap-2"
        >
          Start Splitting Now
          <span className="text-sm">→</span>
        </Link>
        <Link
          href="#demo"
          className="w-full py-3.5 px-6 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl text-center transition-all"
        >
          View Demo
        </Link>
      </div>

      {/* Social Proof */}
      <div className="flex items-center gap-3 mt-8">
        <div className="flex -space-x-3">
          <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-500"></div>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-purple-500"></div>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-pink-500"></div>
        </div>
        <span className="text-xs font-medium text-slate-600">
          Used by 10,000+ Anak Kosan & Travelers
        </span>
      </div>

      {/* Phone Mockup */}
      <div className="relative mt-12 mb-6">
        <div className="relative z-10 mx-auto w-full max-w-70 bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-gray-800">
          <div className="bg-white rounded-4xl overflow-hidden h-125 relative border border-gray-200">
            {/* Phone Header */}
            <div className="px-5 pt-6 pb-2 flex justify-between items-center bg-white sticky top-0 z-20">
              <span className="text-gray-600">☰</span>
              <span className="font-bold text-sm">Trip to Bali</span>
              <span className="text-gray-600">⚙️</span>
            </div>

            {/* Phone Content */}
            <div className="p-4 space-y-4 overflow-y-auto h-full pb-20 bg-gray-50">
              {/* Total Card */}
              <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                <p className="text-xs text-green-600 font-semibold mb-1">
                  Total Expenses
                </p>
                <h3 className="text-2xl font-bold text-green-700">
                  Rp 4.500.000
                </h3>
              </div>

              {/* Expense Items */}
              <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    🍽️
                  </div>
                  <div>
                    <p className="text-sm font-bold">Warung Makan</p>
                    <p className="text-[10px] text-gray-500">Paid by Budi</p>
                  </div>
                </div>
                <span className="text-xs font-bold">Rp 150.000</span>
              </div>

              <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                    🚗
                  </div>
                  <div>
                    <p className="text-sm font-bold">GrabCar</p>
                    <p className="text-[10px] text-gray-500">Paid by Siti</p>
                  </div>
                </div>
                <span className="text-xs font-bold">Rp 42.000</span>
              </div>

              <div className="opacity-50 blur-[1px]">
                <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                      ☕
                    </div>
                    <div>
                      <p className="text-sm font-bold">Coffee</p>
                      <p className="text-[10px] text-gray-500">Paid by You</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold">Rp 50.000</span>
                </div>
              </div>
            </div>

            {/* Phone Button */}
            <div className="absolute bottom-4 left-0 right-0 px-4">
              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 font-semibold text-sm">
                <span className="text-lg">+</span>
                Add Expense
              </button>
            </div>
          </div>
        </div>

        {/* Glow effect behind phone */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-blue-400/20 blur-3xl -z-10 rounded-full"></div>
      </div>
    </section>
  );
}
