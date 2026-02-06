import React from "react";
import SuccessStories from "./SuccessStories";

export default function WhyChooseNJP() {
  return (
    <section className="py-20 px-8 bg-gradient-to-br from-[#0F172B] via-[#1A2A154D] to-[#0F172B]">
      <div className="max-w-screen-xl mx-auto">

        {/* Heading */}
        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-center sm:gap-3">
            <p
              className="text-[36px] font-[400] text-white"
              style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
            >
              Why Choose
            </p>
            <h3
              className="text-[36px] font-[400] bg-clip-text text-transparent"
              style={{
                background:
                  "linear-gradient(to bottom right, #8FA985 10%, #4A6741 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              National Jobs Portal?
            </h3>
          </div>

          <p className="text-[16px] text-[#90A1B9] my-4 sm:my-0 sm:text-center">
            Pakistan&apos;s most trusted platform for government employment
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/sheild-white.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Verified Postings
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              All job listings are verified and approved by respective government departments
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/bell-white.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Instant Alerts, Apply Fast
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              Get real-time notifications for new opportunities matching your profile
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/lock.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Transparent CV/Profile
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              Build a comprehensive profile visible to verified government recruiters
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/web.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Easy &amp; Interactive
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              User-friendly interface designed for seamless job search experience
            </p>
          </div>

          {/* Card 5 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/quality.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Quality Service
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              24/7 support team ready to assist you throughout your journey
            </p>
          </div>

          {/* Card 6 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] flex flex-col items-center gap-4">
            <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4A6741] to-[#6B8C5E] rounded-[16px] flex justify-center items-center">
              <img src="https://www.njp.gov.pk/assets/awards-white.svg" alt="" />
            </div>
            <p className="text-white text-[20px] text-center">
              Trusted Portal
            </p>
            <p className="text-[#90A1B9] text-[16px] text-center">
              Backed by Government of Pakistan with highest security standards
            </p>
          </div>

        </div>
      </div>
      <SuccessStories/>
    </section>
  );
}
