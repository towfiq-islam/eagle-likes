import React from "react";
import p1 from "@/public/images/p1.png";
import p2 from "@/public/images/p2.png";
import p3 from "@/public/images/p3.png";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";
import { BsInfoCircleFill } from "react-icons/bs";
const PriceCard = () => {
  const tiers = [
    {
      id: "premium",
      title: "Premium Followers",
      image: p1,
      headerBg: "bg-Primary",
      borderColor: "border-Primary shadow-[0_0_20px_rgba(30,144,255,0.3)]",
      textColor: "text-Primary",
      checkColor: "text-Primary",
      isSelected: true,
      features: [
        {
          text: "Premium followers",
          isBold: true,
          hasLink: true,
          linkText: "What's the difference?",
        },
        { text: "Super Fast Delivery", isBold: true },
        { text: "No password needed" },
        { text: "24-hour support" },
      ],
    },
    {
      id: "active",
      title: "Active Followers",
      image: p2,
      headerBg: "bg-[#D71E77]",
      borderColor:
        "hover:border-[#D71E77] hover:shadow-[0_0_20px_rgba(216,27,96,0.3)]",
      textColor: "text-[#D71E77]",
      checkColor: "text-[#D71E77]",
      isSelected: false,
      features: [
        {
          text: "Real Active followers",
          isBold: true,
          hasLink: true,
          linkText: "What's the difference?",
        },
        { text: "Trusted Delivery", isBold: true },
        { text: "30 day refills", isBold: true },
        { text: "No password needed" },
        { text: "24-hour support" },
      ],
    },
    {
      id: "vip",
      title: "VIP Followers",
      image: p3,
      headerBg: "bg-[#02A83D]",
      borderColor:
        "hover:border-[#02A83D] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
      textColor: "text-[#02A83D]",
      checkColor: "text-[#02A83D]",
      isSelected: false,
      features: [
        { text: "All features of Active, plus:", isColor: true },
        { text: "Real followers from Targeted users", isBold: true },
        { text: "Hit the explore page and grow your engagement", isBold: true },
        { text: "Instant Delivery Guaranteed", isBold: true },
        { text: "VIP support with lifetime access", isBold: true },
      ],
    },
  ];

  return (
    <div className="flex justify-center items-center flex-col">
      <div className="mb-12 mx-auto relative w-full max-w-md rounded-full p-[1px] bg-[linear-gradient(90deg,#ff007f_0%,#8b5cf6_100%)] shadow-[0_0_7px_#ff00ff90,0_0_35px_#8b5cf680]">
        <div className="flex items-center gap-5 rounded-full bg-[#101828] backdrop-blur-xl backdrop-saturate-150 px-4 py-3 border border-white/5">
          {/* Switch */}
          <div className="border border-[#fff] rounded-xl p-0.5 w-[10%] flex items-center justify-center">
            <Switch className="data-[state=checked]:bg-[#1f2a44] data-[state=unchecked]:bg-[#1f2a44] [&>span]:bg-white " />
          </div>

          {/* Label */}
          <span
            className="flex-1
            font-normal
            text-sm
            xs:text-base
            md:text-[17px]
            xl:text-lg  text-white"
          >
            I need vip followers
          </span>

          {/* Info */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.99958 0C4.47746 0 0 4.47746 0 9.99958C0 15.5217 4.47746 20 9.99958 20C15.5217 20 20 15.5217 20 9.99958C20 4.47746 15.5217 0 9.99958 0ZM12.0813 15.498C11.5666 15.7012 11.1568 15.8552 10.8495 15.9619C10.5048 16.0745 10.1437 16.1286 9.78117 16.1219C9.1581 16.1219 8.67302 15.9695 8.32762 15.6656C7.98222 15.3617 7.81037 14.9765 7.81037 14.5084C7.81037 14.3264 7.82307 14.1401 7.84847 13.9505C7.87986 13.7345 7.92139 13.5201 7.97291 13.3079L8.61714 11.0324C8.67386 10.814 8.72297 10.6066 8.76191 10.4135C8.80085 10.2188 8.81947 10.0402 8.81947 9.87767C8.81947 9.58815 8.75937 9.38498 8.64 9.27069C8.51894 9.1564 8.29122 9.10053 7.95175 9.10053C7.78582 9.10053 7.61482 9.12508 7.43958 9.17672C7.26603 9.23005 7.11535 9.27831 6.99175 9.32572L7.16191 8.62476C7.58349 8.45291 7.9873 8.30561 8.37249 8.18371C8.72472 8.06586 9.09316 8.0036 9.46455 7.99916C10.0834 7.99916 10.5608 8.14984 10.8969 8.44783C11.2313 8.74667 11.3998 9.13524 11.3998 9.6127C11.3998 9.71175 11.3879 9.88614 11.3651 10.135C11.3452 10.3676 11.3021 10.5976 11.2364 10.8216L10.5956 13.0904C10.5381 13.2956 10.4909 13.5035 10.4542 13.7134C10.4193 13.8881 10.3986 14.0654 10.3924 14.2434C10.3924 14.5448 10.4593 14.7505 10.5947 14.8597C10.7285 14.9689 10.963 15.0239 11.2948 15.0239C11.4514 15.0239 11.6267 14.996 11.8248 14.9418C12.0212 14.8876 12.1634 14.8394 12.2531 14.7979L12.0813 15.498ZM11.9678 6.2891C11.6764 6.56388 11.2889 6.71343 10.8885 6.70561C10.4686 6.70561 10.1062 6.56677 9.80487 6.2891C9.66155 6.16303 9.54706 6.00757 9.4692 5.8333C9.39134 5.65902 9.35193 5.47002 9.35365 5.27915C9.35365 4.8855 9.50603 4.54688 9.80487 4.26667C10.0969 3.9897 10.4861 3.83859 10.8885 3.84593C11.3092 3.84593 11.6698 3.98561 11.9678 4.26667C12.2667 4.54688 12.4165 4.8855 12.4165 5.27915C12.4165 5.6745 12.2667 6.01143 11.9678 6.2891Z"
              fill="#505050"
            />
          </svg>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 md:gap-6 max-w-3xl w-full">
        {tiers.map(tier => (
          <div
            key={tier.id}
            className={`relative rounded-3xl border bg-gray-800 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 flex flex-col overflow-hidden ${
              tier.isSelected ? tier.borderColor : "border-white/20 "
            }`}
          >
            {/* Header section with Character Illustration */}
            <div
              className={`px-3 pt-4 flex justify-between items-center gap-3 ${tier.headerBg}`}
            >
              <h3 className="text-white text-base sm:text-lg font-semibold leading-6 pb-2 max-w-[100px]">
                {tier.title}
              </h3>
              <div className="w-10 h-10 sm:w-14 sm:h-14 relative flex items-center justify-center">
                <Image
                  src={tier.image}
                  alt={tier.title}
                  className="object-contain h-full w-full"
                />
              </div>
            </div>

            {/* Features content section */}
            <div className="sm:p-4 p-2 flex-1 flex flex-col justify-between gap-8">
              <ul className="sm:space-y-4 space-y-2 w-full flex flex-col items-start">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 w-full">
                    {/* Checkmark Icon alignment fix */}
                    <svg
                      className={`w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0 ${tier.checkColor}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <div className="sm:text-sm text-[11px] text-Secondary">
                      <p
                        className={`
                        ${feature.isBold ? "text-white " : ""}
                        ${feature.isColor ? tier.textColor + " " : ""}
                      `}
                      >
                        {feature.text.includes("All features") ? (
                          <>
                            <span className={tier.textColor}>All features</span>{" "}
                            of Active, plus:
                          </>
                        ) : (
                          feature.text
                        )}
                      </p>

                      {feature.hasLink && (
                        <a
                          href="#"
                          className={`inline-block text-xs mt-1 hover:underline ${tier.textColor}`}
                        >
                          {feature.linkText}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Bottom Custom Indicator */}
              <div className="w-full flex justify-end items-end mt-auto">
                {tier.isSelected ? (
                  <div className="w-7 h-7 rounded-full bg-custom flex items-center justify-center shadow-md shadow-[#1e90ff]/40">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full border-2 border-white/20 bg-transparent" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriceCard;
