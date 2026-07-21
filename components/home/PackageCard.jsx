"use client";

import { useState } from "react";
import Image from "next/image";
import { FaCheck, FaStar, FaUser } from "react-icons/fa";

const packages = [
  { amount: 100, discount: "18%off" },
  { amount: 250, discount: "40%off" },
  { amount: 500, discount: "52%off" },
  { amount: 1000, discount: "63%off" },
  { amount: 2500, discount: "68%off" },
  { amount: 5000, discount: "70%off" },
  { amount: 10000, discount: "83%off" },
  { amount: 20000, discount: "85%off" },
];

const followers = [
  { image: "/images/u1.png", text: "started following you.", time: "10m" },
  { image: "/images/u2.png", text: "started following you.", time: "15m" },
  { image: "/images/u3.png", text: "started following you.", time: "20m" },
  { image: "/images/u4.png", text: "started following you.", time: "30m" },
  { image: "/images/u5.png", text: "started following you.", time: "50m" },
  { image: "/images/u6.png", text: "started following you.", time: "55m" },
  { image: "/images/u1.png", text: "started following you.", time: "1h" },
  { image: "/images/u2.png", text: "started following you.", time: "1h 10m" },
  { image: "/images/u3.png", text: "started following you.", time: "1h 30m" },
  { image: "/images/u4.png", text: "started following you.", time: "2h" },
  { image: "/images/u5.png", text: "started following you.", time: "2h 20m" },
  { image: "/images/u6.png", text: "started following you.", time: "3h" },
];

export default function PackageCard() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="py-8 sm:py-12 md:py-16 px-4">
      <div className="max-w-3xl mx-auto ">
        {/* Package Grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {packages.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelected(index)}
              className={`overflow-hidden rounded-2xl sm:rounded-3xl xl:rounded-[30px] border transition-all duration-300 ${
                selected === index
                  ? "border-[#0D7FFF] shadow-[0_1px_5px_#0D7FFF]"
                  : "border-white/20"
              }`}
            >
              <div
                className={`py-3 sm:py-4 xl:py-7 rounded-xl md:rounded-[26px] ${
                  selected === index
                    ? "bg-gradient-to-r from-[#0D7FFF] to-[#1BB1FF]"
                    : "bg-[#fff]/10"
                }`}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold text-white">
                  {item.amount}
                </h3>
              </div>

              <div className="bg-[#111111] py-3 sm:py-4 xl:py-5">
                <p className="text-xs sm:text-base md:text-xl xl:text-2xl text-white">
                  {item.discount}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Price + Button */}
        <div className="mt-8 xl:mt-10 flex flex-col gap-6 xl:flex-row items-center justify-between">
          <div>
            <div className="flex items-start">
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                $2.97
              </h2>

              <span className="ml-2 mt-2 text-lg sm:text-xl xl:text-2xl text-white/50 line-through">
                $3.62
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <p className="text-base xl:text-xl text-white">you're saving</p>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111]">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="15"
                    cy="15"
                    r="15"
                    fill="white"
                    fill-opacity="0.15"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M22.9615 18.7987L17.5973 22.13C17.0774 22.4493 16.509 22.5292 15.9042 22.3672L11.2098 21.1091C11.1343 21.089 11.0539 21.0995 10.9862 21.1386L8.69012 22.4644L6.87573 19.3244L11.1439 16.8527C11.7435 16.5056 12.3916 16.2147 13.0761 16.4365C13.2789 16.5023 13.5198 16.5855 13.7745 16.6737C14.6253 16.9672 15.6842 17.3327 16.7707 17.5712C16.9405 17.6082 17.0861 17.7148 17.1796 17.8704C17.2317 17.9552 17.2659 18.0496 17.2802 18.148C17.2945 18.2465 17.2886 18.3468 17.2628 18.4428C17.1658 18.8027 16.8036 19.0298 16.4379 18.9595C16.4328 18.9583 12.7676 17.978 12.7676 17.978C12.6116 17.9357 12.4505 18.0291 12.4072 18.1856C12.3656 18.3424 12.4592 18.5036 12.6151 18.5455L16.2369 19.5156C17.0479 19.7334 17.7186 19.7712 18.5469 19.2882L21.2735 17.7006C22.4242 17.0299 23.2196 17.1772 23.4726 17.5978C23.665 17.9197 23.5506 18.4353 22.9615 18.7987ZM17.9322 11.5048L15.005 15.1241L15.3105 12.5271C15.3105 12.5263 15.3106 12.5254 15.3108 12.5249L15.3108 12.5245C15.3105 12.5244 15.3102 12.5243 15.3099 12.5242H13.2381L16.006 8.97922L15.8603 11.5048H17.9322ZM15.5854 8.12537C13.4192 8.12537 11.6586 9.88638 11.6586 12.0509C11.6586 14.2157 13.4193 15.9767 15.5854 15.9767C17.7498 15.9767 19.5104 14.2157 19.5104 12.0509C19.5104 9.88635 17.7498 8.12537 15.5854 8.12537Z"
                    fill="#01AAFF"
                  />
                </svg>
              </div>

              <span className="text-base xl:text-xl font-semibold text-[#00B7FF]">
                $0.65
              </span>
            </div>
          </div>

          <button className="h-12 sm:h-14 xl:h-18 w-full max-w-[320px] rounded-xl bg-gradient-to-r from-[#0D7FFF] to-[#1BB1FF] text-lg sm:text-xl xl:text-[22px] font-semibold text-white shadow-[0_0_25px_rgba(13,127,255,.5)]">
            Buy Now
          </button>
        </div>

        {/* Reviews */}
        <div className="mt-5 md:mt-10 xl:mt-14 flex items-center gap-3 md:gap-5 flex-row">
          <div className="flex gap-1 md:text-xl xl:text-3xl text-[#00B7FF]">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <div className="flex -space-x-4">
            {["u1", "u2", "u3", "u4"].map(img => (
              <Image
                key={img}
                src={`/images/${img}.png`}
                alt=""
                width={55}
                height={55}
                className="w-10 h-10 sm:w-12 sm:h-12 xl:w-[55px] xl:h-[55px] rounded-full border-2 border-black"
              />
            ))}
          </div>

          <div className="text-left">
            <p className="text-sm  text-center mb-1 sm:text-2xl text-white">
              38,571 people
            </p>

            <p className="text-sm text-center xl:text-xl text-[#00B7FF]">
              purchased 2+ times
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Features */}
        <div className="mt-10 flex gap-4 rounded-3xl md:rounded-full border border-white/20 bg-[#fff]/10 px-5 sm:px-8 py-4 sm:py-5 md:flex-row md:justify-between">
          {["Fast Checkout", "100% Guarantee", "24/7 Support"].map(item => (
            <div key={item} className="flex md:items-center gap-3">
              <div className="flex size-6 shrink-0 md:size-8 items-center justify-center rounded-full bg-[#0D7FFF]">
                <FaCheck className="text-white" />
              </div>

              <span className="text-sm sm:text-base text-white">{item}</span>
            </div>
          ))}
        </div>
        {/* Followers Preview */}
        <div className="mt-8 xl:mt-10 rounded-3xl xl:rounded-[35px] border border-white/20 bg-white/[0.04] backdrop-blur-2xl p-4 sm:p-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between border-b border-white/10 pb-4 xl:pb-6">
            <div className="flex items-center gap-3">
              <FaUser className="text-xl xl:text-2xl text-[#00B7FF]" />

              <h3 className="text-xl xl:text-2xl font-bold text-white">
                Followers Preview
              </h3>
            </div>

            <div className="w-fit rounded-full bg-white/10 backdrop-blur-xl px-4 xl:px-5 py-2 xl:py-3 text-sm xl:text-base text-[#00B7FF]">
              ★ Real Followers
            </div>
          </div>

          {/* Scroll Area */}
          <div className="mt-5 overflow-x-auto pb-4 scrollbar-thin scrollbar-track-white/10 scrollbar-thumb-white/50">
            <div className="grid grid-flow-col grid-rows-3 gap-4 min-w-[900px] xl:min-w-[1100px]">
              {followers.map((item, index) => (
                <div
                  key={index}
                  className="
                  flex items-center justify-between
                  rounded-2xl xl:rounded-3xl
                  border border-white/10
                  bg-white/[0.03]
                  backdrop-blur-xl
                  px-3 xl:px-4
                  py-2 xl:py-3
                  min-w-[250px] sm:min-w-[280px] xl:min-w-[320px]
                "
                >
                  <div className="flex items-center gap-3 xl:gap-4">
                    <Image
                      src={item.image}
                      alt=""
                      width={50}
                      height={50}
                      className="w-10 h-10 xl:w-[50px] xl:h-[50px] rounded-full"
                    />

                    <p className="text-sm xl:text-base text-white">
                      {item.text}
                    </p>
                  </div>

                  <span className="text-xs xl:text-sm text-Secondary">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 xl:mt-10 max-w-5xl mx-auto text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <div className="flex justify-center items-center gap-1 text-[#0D7FFF] text-lg xl:text-xl">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p className="text-sm sm:text-base text-white">
            8000+ Verified Customer Reviews
          </p>
        </div>

        <p className="mt-4 text-sm sm:text-base text-gray-400">
          5 million individual users and counting
        </p>
      </div>

      <div className="border-b border-[#0663CD4D] pt-10"></div>
    </section>
  );
}
