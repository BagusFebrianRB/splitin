// import Image from "next/image";
import {
  ReceiptText,
  WalletMinimal,
  LayoutList,
  BanknoteArrowUp,
  UsersRound,
  TabletSmartphone,
} from "lucide-react";
export default function Features() {
  return (
    <section className="px-6 py-10 relative">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 mb-12 text-center md:text-left">
          <h2 className="text-3xl text-gray-900 font-black tracking-tight sm:text-4xl max-w-180">
            Fitur Lengkap untuk Split Bill yang Mudah
          </h2>
          <p className="text-lg text-gray-600 max-w-180">
            Dirancang untuk gaya hidup Indonesia dengan fitur yang memudahkan
            mengelola keuangan.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* <!-- Card 1 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <ReceiptText size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Scan Struk Otomatis
              </h3>
              <p className="text-sm text-gray-600">
                Foto struk makan atau belanja, AI kami otomatis deteksi semua
                item dan harga.
              </p>
            </div>
          </div>
          {/* <!-- Card 2 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <LayoutList size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Split Per Item
              </h3>
              <p className="text-sm text-gray-600">
                Bagi tagihan per menu yang dipesan. Semua bisa diatur!
              </p>
            </div>
          </div>
          {/* <!-- Card 3 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <WalletMinimal size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Integrasi E-Wallet
              </h3>
              <p className="text-sm text-gray-600">
                Langsung bayar lewat , GoPay, OVO, DANA, atau ShopeePay.
              </p>
            </div>
          </div>
          {/* <!-- Card 4 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <BanknoteArrowUp size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Algoritma Settlement Pintar
              </h3>
              <p className="text-sm text-gray-600">
                Sistem otomatis hitung siapa bayar ke siapa dengan jumlah
                transaksi paling sedikit.
              </p>
            </div>
          </div>
          {/* <!-- Card 5 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <UsersRound size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Grup Unlimited Gratis
              </h3>
              <p className="text-sm text-gray-600">
                Bikin grup untuk kosan, liburan, project kantor, arisan, atau
                gathering keluarga.
              </p>
            </div>
          </div>
          {/* <!-- Card 6 --> */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ">
            <div className=" mb-6 flex h-12 w-12 items-center justify-center text-green-500 ">
              <span>
                <TabletSmartphone size={40} className="stroke-1" />
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl text-gray-900 font-bold">
                Pakai Tanpa Install
              </h3>
              <p className="text-sm text-gray-600">
                Bisa diakses langsung dari browser. Mau install di home screen
                juga bisa! Hemat storage HP kamu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
