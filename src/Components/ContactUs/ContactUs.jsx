import React from "react";
import { Link } from "react-router-dom";
import Rescontactus from "./Rescontactus";

export default function ContactUs() {
  return (
    // ✅ Desktop/Laptop only
    <>
    <Rescontactus />
    
    <div className="hidden lg:flex w-full justify-center items-start mt-[72px] bg-[#1E1E1E] text-white py-16">
      <div className="flex w-full max-w-[1440px] px-16 gap-20">
        
        {/* ✅ Left Section */}
        <div className="flex flex-col justify-start w-[600px] gap-6">
          <h2 className="text-[16px] font-semibold text-[#ffffff]">Connect</h2>
          <h2 className="text-5xl font-bold text-[#ffffff] leading-tight">
            Contact us
          </h2>
          <p className="text-[16px] text-[#ffffff]">
            Have questions? We're here to help you get started.
          </p>

          <div className="flex flex-col pt-2 pb-2 gap-4">
            <Link
              to="mailto:hello@shoff.com"
              className="text-[#ffffff] text-[16px] hover:text-[#f7c873]"
            >
              hello@shoff.com
            </Link>

            <Link
              to="tel:+61281234567"
              className="text-[#ffffff] text-[16px] hover:text-[#f7c873]"
            >
              +61 2 8123 4567
            </Link>

            <p className="text-[#ffffff] text-[16px]">
              123 Premium St, Sydney NSW 2000 AU
            </p>
          </div>
        </div>

        {/* ✅ Right Section (Form) */}
        <form className="flex flex-col w-[600px] gap-6">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-sm mb-2">First name</label>
              <input
                type="text"
                className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-[#f7c873]"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-2">Last name</label>
              <input
                type="text"
                className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-[#f7c873]"
              />
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-sm mb-2">Email</label>
              <input
                type="email"
                className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-[#f7c873]"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-2">Phone number</label>
              <input
                type="tel"
                className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-[#f7c873]"
              />
            </div>
          </div>

          {/* Select Field */}
          <div className="flex flex-col">
            <label className="text-sm mb-2">What can we help with?</label>
            <select className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-[#f7c873]">
              <option className="bg-[#1E1E1E]">Select one...</option>
              <option className="bg-[#1E1E1E]">Support</option>
              <option className="bg-[#1E1E1E]">Partnership</option>
              <option className="bg-[#1E1E1E]">Feedback</option>
            </select>
          </div>

          {/* Radio Buttons */}
          <div className="flex flex-col gap-4">
            <label className="text-sm">Who are you?</label>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                "Business traveler",
                "Corporate client",
                "Tourism group",
                "Individual",
                "Event planner",
                "Other",
              ].map((type) => (
                <label key={type} className="flex items-center gap-2">
                  <input type="radio" name="who" className="accent-[#f7c873]" />
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* Message Field */}
          <div className="flex flex-col">
            <label className="text-sm mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Tell us more details"
              className="bg-transparent border border-[#f7c873] p-3 text-white rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-[#f7c873]"
            ></textarea>
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2">
            <input type="checkbox" className="accent-[#f7c873]" />
            <label className="text-sm">I accept the terms</label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#f7c873] text-black font-medium rounded-md hover:bg-[#e6b45e] transition w-[84px] h-[48px] mt-2"
          >
            Send
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
