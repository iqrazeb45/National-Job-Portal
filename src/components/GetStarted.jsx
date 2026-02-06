import React from 'react';

export default function GetStarted() {
  return (
    <section className="py-16 px-8 mt-16 bg-gradient-to-br from-[#4A6741] via-[#6B8C5E] to-[#8FA985] rounded-b-[40px]">
      <div className="max-w-screen-xl mx-auto text-center">
        <h3 className="text-[48px] text-white">Ready to Start Your Journey?</h3>
        <p className="text-[18px] text-[#FFFFFFE5] my-5">
          Join 1,665,601+ job seekers who found their dream government positions
        </p>
        <a
          href="https://www.njp.gov.pk/register"
          className="w-[260px] bg-white rounded-full py-3 text-[#4A6741] flex gap-2 justify-center items-center mx-auto mt-6 cursor-pointer hover:opacity-90 transition-shadow"
          style={{
            boxShadow: '0px 8px 10px -6px #0000001A, 0px 20px 25px -5px #0000001A',
          }}
        >
          Get Started Now
          <img
            src="https://www.njp.gov.pk/assets/arrow-right-green.svg"
            alt="arrow"
          />
        </a>
      </div>
    </section>
  );
}
