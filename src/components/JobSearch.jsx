import React from "react";
import LatestJobs from "./LatestJobs";
export default function JobSearch() {
  return (
    <section className="py-16 px-8 bg-[#0F172B]">
      <div className="max-w-screen-xl mx-auto">
        <div className="space-y-2">
          <h2
            className="text-center text-[48px] md:text-[72px] font-[900] bg-clip-text text-transparent"
            style={{
              background:
                "linear-gradient(to bottom right, #FFFFFF 0%, #8FA985 26%, #6B8C5E 43%, #4A6741 62%, #FFFFFF 93%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "Arial, Helvetica, sans-serif",
              textShadow: "0px 0px 35px rgba(143, 169, 133, 0.4)",
            }}
          >
            JOB SEARCH
          </h2>

          <p className="text-[#90A1B9] text-[18px] text-center">
            Search from thousands of verified government job opportunities
          </p>
        </div>

        <div
          className="relative w-full p-8 bg-[#1D293DCC] border border-[#31415880] rounded-[24px] mt-12"
          style={{ boxShadow: "0px 25px 50px -12px rgba(0,0,0,0.25)" }}
        >
          {/* Corner Borders */}
          <img src="https://www.njp.gov.pk/assets/top-left.svg" className="absolute top-0 left-0" />
          <img src="https://www.njp.gov.pk/assets/bottom-left.svg" className="absolute bottom-0 left-0" />
          <img src="https://www.njp.gov.pk/assets/bottom-right.svg" className="absolute bottom-0 right-0" />
          <img src="https://www.njp.gov.pk/assets/top-right.svg" className="absolute top-0 right-0" />

          <form>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Job title, keywords, or company"
                  className="bg-[#314158B2] rounded-full border border-[#45556C] py-3 w-full ps-12 text-white"
                />
                <img
                  src="https://www.njp.gov.pk/assets/search-green.svg"
                  className="absolute top-1/2 -translate-y-1/2 left-4"
                />
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="City, province, or region"
                  className="bg-[#314158B2] rounded-full border border-[#45556C] py-3 w-full ps-12 text-white"
                />
                <img
                  src="https://www.njp.gov.pk/assets/address-green.svg"
                  className="absolute top-1/2 -translate-y-1/2 left-4"
                />
              </div>

              <select className="bg-[#31415880] border border-[#45556C] rounded-full py-2 text-[#717182]">
                <option disabled selected>
                  🎯 Job Type
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-6 border-b border-[#31415880] pb-8">
              <select className="bg-[#31415880] border border-[#45556C] rounded-full py-2 text-[#717182]">
                <option disabled selected>
                  📊 Experience
                </option>
                <option>No Experience</option>
                <option>1+ years</option>
                <option>2+ years</option>
                <option>3+ years</option>
                <option>5+ years</option>
              </select>

              <select className="bg-[#31415880] border border-[#45556C] rounded-full py-2 text-[#717182]">
                <option disabled selected>
                  💰 Salary Range
                </option>
                <option>PKR 0 - 50K</option>
                <option>PKR 50K - 100K</option>
                <option>PKR 100K - 150K</option>
                <option>PKR 150K+</option>
              </select>

              <button
                type="submit"
                className="w-full py-3 border border-[#485F4D] rounded-full flex justify-center items-center gap-3 text-white"
                style={{
                  boxShadow:
                    "0px 10px 15px -3px rgba(74,103,65,0.3)",
                }}
              >
                <img src="https://www.njp.gov.pk/assets/search.svg" />
                Search Jobs
              </button>
            </div>
          </form>
        </div>
      </div>
          <LatestJobs />
    </section>
  );
}
