import React from 'react';
import GetStarted from './GetStarted';

export default function SuccessStories() {
  return (
    <section id="successStory" className="py-16 px-8 pb-16">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex flex-row sm:items-center justify-center gap-3">
            <h3
              className="text-[36px] font-[400] bg-clip-text text-transparent"
              style={{
                background: 'linear-gradient(to bottom right, #8FA985 10%, #4A6741 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'Arial, Helvetica, sans-serif',
              }}
            >
              Success
            </h3>
            <p
              className="text-[36px] font-[400] text-white"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              Stories
            </p>
          </div>
          <p className="text-[16px] text-[#90A1B9] my-4 sm:my-0 text-center">
            Hear from those who found their dream jobs through our platform
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] gap-4 relative">
            <img
              src="https://www.njp.gov.pk/assets/quotes.svg"
              alt="quotes"
              className="absolute top-3 right-3"
            />
            <div className="flex gap-2 items-center">
              {[...Array(5)].map((_, i) => (
                <img key={i} src="https://www.njp.gov.pk/assets/review-star.svg" alt="star" />
              ))}
            </div>
            <p className="text-[16px] text-[#CAD5E2] my-6">
              "The National Jobs Portal made my dream of working in government service come true. The
              application process was smooth and transparent."
            </p>
            <div className="pt-4 border-t border-[#31415880] flex gap-4 items-center">
              <img src="https://www.njp.gov.pk/assets/profile-img.svg" alt="profile" />
              <div className="space-y-2">
                <p className="text-white text-[16px]">Ali Ahmed</p>
                <div>
                  <p className="text-[#90A1B9] text-[14px]">Senior Officer</p>
                  <p className="text-[#8FA985] text-[12px]">Government Department</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] gap-4 relative">
            <img
              src="https://www.njp.gov.pk/assets/quotes.svg"
              alt="quotes"
              className="absolute top-3 right-3"
            />
            <div className="flex gap-2 items-center">
              {[...Array(5)].map((_, i) => (
                <img key={i} src="https://www.njp.gov.pk/assets/review-star.svg" alt="star" />
              ))}
            </div>
            <p className="text-[16px] text-[#CAD5E2] my-6">
              "I was able to track my application status in real-time and received timely
              notifications. The portal's user-friendly interface made everything so easy!"
            </p>
            <div className="pt-4 border-t border-[#31415880] flex gap-4 items-center">
              <img src="https://www.njp.gov.pk/assets/profile-img.svg" alt="profile" />
              <div className="space-y-2">
                <p className="text-white text-[16px]">Fatima Khan</p>
                <div>
                  <p className="text-[#90A1B9] text-[14px]">Assistant Director</p>
                  <p className="text-[#8FA985] text-[12px]">Public Sector Organization</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 py-8 bg-[#1D293D80] border border-[#485F4D] rounded-[16px] gap-4 relative">
            <img
              src="https://www.njp.gov.pk/assets/quotes.svg"
              alt="quotes"
              className="absolute top-3 right-3"
            />
            <div className="flex gap-2 items-center">
              {[...Array(5)].map((_, i) => (
                <img key={i} src="https://www.njp.gov.pk/assets/review-star.svg" alt="star" />
              ))}
            </div>
            <p className="text-[16px] text-[#CAD5E2] my-6">
              "Finally, a merit-based system that values qualifications and experience. The portal
              eliminated the hassle of physical applications and long queues."
            </p>
            <div className="pt-4 border-t border-[#31415880] flex gap-4 items-center">
              <img src="https://www.njp.gov.pk/assets/profile-img.svg" alt="profile" />
              <div className="space-y-2">
                <p className="text-white text-[16px]">Hassan Raza</p>
                <div>
                  <p className="text-[#90A1B9] text-[14px]">Project Manager</p>
                  <p className="text-[#8FA985] text-[12px]">Government Department</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GetStarted/>
    </section>
  );
}
