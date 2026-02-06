import React from "react";

export default function Hero() {
  return (
    <section
      className="min-h-screen bg-no-repeat bg-cover pt-40 pb-10 px-8"
      style={{
        backgroundImage:
          "url('https://www.njp.gov.pk/assets/hero-main.png')",
      }}
    >
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between md:items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 space-y-7">
          <div>
            <h1 className="text-white text-[48px] md:text-[72px] leading-tight">
              Your Gateway to
            </h1>
            <h1 className="mt-2 text-[48px] md:text-[72px] bg-gradient-to-r from-[#8FA985] via-[#6B8C5E] to-[#4A6741] bg-clip-text text-transparent leading-tight">
              Government Careers
            </h1>
          </div>

          <p className="text-[#90A1B9] text-[20px]">
            Discover thousands of verified government job opportunities across
            Pakistan. Build your career with transparency, trust, and excellence.
          </p>

          <button
            onClick={() =>
              (window.location.href = "https://www.njp.gov.pk/jobs/live")
            }
            className="flex gap-3 justify-center items-center py-3 w-[220px] bg-transparent text-white border-2 border-[#485F4D] rounded-full"
          >
            <img
              src="https://www.njp.gov.pk/assets/search.svg"
              alt=""
            />
            Start Job Search
            <img
              src="https://www.njp.gov.pk/assets/arrow-white-right.svg"
              alt=""
            />
          </button>

          {/* STATS */}
          <div
            className="w-full mt-12 py-4 border-t-2 grid grid-cols-2 lg:grid-cols-3"
            style={{
              borderImage:
                "linear-gradient(to right, #485F4D, #0C1124, #485F4D) 1",
            }}
          >
            <div>
              <p className="text-[30px] text-white">133+</p>
              <p className="text-[14px] text-[#90A1B9]">Active Jobs</p>
            </div>

            <div>
              <p className="text-[30px] text-white">205+</p>
              <p className="text-[14px] text-[#90A1B9]">Departments</p>
            </div>

            <div>
              <p className="text-[30px] text-white">1,665,601+</p>
              <p className="text-[14px] text-[#90A1B9]">Happy Users</p>
            </div>
          </div>
        </div>

        {/* RIGHT CARDS */}
        <div className="w-full md:w-1/2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {[
              {
                title: "Verified Jobs",
                desc: "All postings are authenticated",
                icon: "verified",
              },
              {
                title: "Instant Alerts",
                desc: "Get notified immediately",
                icon: "bell-white",
              },
              {
                title: "Easy Apply",
                desc: "Simple application process",
                icon: "easy",
              },
              {
                title: "Career Growth",
                desc: "Build your future",
                icon: "awards-white",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-[#1D293D33] border border-[#485F4D] rounded-[16px]"
              >
                <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] flex justify-center items-center">
                  <img
                    src={`https://www.njp.gov.pk/assets/${item.icon}.svg`}
                    alt=""
                  />
                </div>
                <div className="space-y-1 mt-3">
                  <p className="text-[18px] text-white">{item.title}</p>
                  <p className="text-[#90A1B9] text-[14px]">{item.desc}</p>
                </div>
              </div>
            ))}

            {/* HELP CARD */}
            <div className="p-6 bg-[#1D293D33] border border-[#485F4D] rounded-[16px] hover:shadow-md transition">
              <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] flex justify-center items-center">
                <img
                  src="https://www.njp.gov.pk/assets/support.svg"
                  alt=""
                />
              </div>

              <div className="space-y-2 mt-3">
                <p className="text-[18px] text-white">Need Help?</p>
                <div className="text-[#90A1B9] text-[14px] space-y-1">
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:info@njp.gov.pk"
                      className="text-[#A8C89F] hover:underline"
                    >
                      info@njp.gov.pk
                    </a>
                  </p>
                  <p>
                    Helpline:{" "}
                    <span className="text-white">051-9265411</span>,{" "}
                    <span className="text-white">051-9265062</span>
                  </p>
                </div>

                <a
                  href="https://www.njp.gov.pk/helpdesk"
                  className="inline-block text-[#A8C89F] font-medium"
                >
                  Open Support Form →
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
