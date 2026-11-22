import avatarImg from "../../assets/images/avatar.png";

export default function Quote() {
  return (
    <section className="bg-[#111111] text-white py-20 md:py-24 px-6 md:px-16 lg:px-48">
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-serif italic text-lg md:text-2xl text-gray-100 leading-relaxed font-normal">
          “Hidup itu seperti matematika, selalu ada cara lain untuk menyelesaikan
          masalah.”
        </p>
        <div className="mt-8 flex flex-col items-center">
          <img
            src={avatarImg}
            alt="Muhammad Naufal Rafa Al As'ad"
            className="w-12 h-12 rounded-full object-cover border border-gray-700 mb-3 shadow"
          />
          <p className="text-white text-xs md:text-sm font-medium">
            Muhammad Naufal Rafa Al As&apos;ad
          </p>
          <p className="text-gray-400 text-xs mt-0.5">Pengembang Situs</p>
        </div>
      </div>
    </section>
  );
}
