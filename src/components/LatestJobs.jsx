import React from "react";
import WhyChooseNJP from "./WhyChooseNIP";

export default function LatestJobs() {
  return (
    <section className="max-w-screen-xl mx-auto mt-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
            <p
              className="text-[36px] font-[400] text-white"
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
            >
              Latest
            </p>
            <h3
              className="text-[36px] font-[400] bg-clip-text text-transparent"
              style={{
                background:
                  "linear-gradient(to bottom right, #FFFFFF 0%, #8FA985 26%, #6B8C5E 43%, #4A6741 62%, #FFFFFF 93%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              Government Jobs
            </h3>
          </div>
          <p className="text-[16px] text-[#90A1B9] my-4 sm:my-0">
            Fresh opportunities posted today
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* Single Card (repeatable) */}
        <a
          href="https://www.njp.gov.pk/jobs/8562"
          className="p-6 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] hover:border-[#8FA985] hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[20px] text-white">Data Analyst</p>
              <p className="text-[14px] text-[#90A1B9]">
                Ministry of National Food Security & Research
              </p>
            </div>
            <button className="hover:opacity-80">
              <img src="https://www.njp.gov.pk/assets/save.svg" />
            </button>
          </div>

          <div className="space-y-3 my-6 border-b border-[#31415880] pb-5">
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/location.svg" />
              <p className="text-[#90A1B9] text-[14px]">Islamabad</p>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/application-green.svg" />
              <p className="text-[#90A1B9] text-[14px]">
                5+ years • Full-time
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img src="https://www.njp.gov.pk/assets/users-gray.svg" />
              <p className="text-[14px] text-[#90A1B9]">135</p>
            </div>

            <button className="w-[90px] py-2 text-white bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] rounded-full hover:opacity-90">
              Apply
            </button>
          </div>
        </a>

  <a
          href="https://www.njp.gov.pk/jobs/8562"
          className="p-6 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] hover:border-[#8FA985] hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[20px] text-white">Data Analyst</p>
              <p className="text-[14px] text-[#90A1B9]">
                Ministry of National Food Security & Research
              </p>
            </div>
            <button className="hover:opacity-80">
              <img src="https://www.njp.gov.pk/assets/save.svg" />
            </button>
          </div>

          <div className="space-y-3 my-6 border-b border-[#31415880] pb-5">
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/location.svg" />
              <p className="text-[#90A1B9] text-[14px]">Islamabad</p>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/application-green.svg" />
              <p className="text-[#90A1B9] text-[14px]">
                5+ years • Full-time
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img src="https://www.njp.gov.pk/assets/users-gray.svg" />
              <p className="text-[14px] text-[#90A1B9]">135</p>
            </div>

            <button className="w-[90px] py-2 text-white bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] rounded-full hover:opacity-90">
              Apply
            </button>
          </div>
        </a>

          <a
          href="https://www.njp.gov.pk/jobs/8562"
          className="p-6 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] hover:border-[#8FA985] hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[20px] text-white">Data Analyst</p>
              <p className="text-[14px] text-[#90A1B9]">
                Ministry of National Food Security & Research
              </p>
            </div>
            <button className="hover:opacity-80">
              <img src="https://www.njp.gov.pk/assets/save.svg" />
            </button>
          </div>

          <div className="space-y-3 my-6 border-b border-[#31415880] pb-5">
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/location.svg" />
              <p className="text-[#90A1B9] text-[14px]">Islamabad</p>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://www.njp.gov.pk/assets/application-green.svg" />
              <p className="text-[#90A1B9] text-[14px]">
                5+ years • Full-time
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img src="https://www.njp.gov.pk/assets/users-gray.svg" />
              <p className="text-[14px] text-[#90A1B9]">135</p>
            </div>

            <button className="w-[90px] py-2 text-white bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] rounded-full hover:opacity-90">
              Apply
            </button>
          </div>
        </a>
        {/* You can duplicate cards OR map from data later */}
      </div>

      {/* Load More */}
      <a
        href="https://www.njp.gov.pk/jobs/live"
        className="py-3 text-white bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] border border-[#4A6741] rounded-full flex justify-center items-center gap-3 w-[170px] text-[14px] mx-auto mt-14 hover:opacity-90"
      >
        Load More Jobs
        <img src="https://www.njp.gov.pk/assets/arrow-white-right.svg" />
      </a>
      <WhyChooseNJP/>
    </section>
  );
}
