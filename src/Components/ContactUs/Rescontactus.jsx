import React from "react";
import { Link } from "react-router-dom";

export default function Rescontactus() {
  return (
    // ✅ Visible only on mobile and tablet, hidden on laptop (1024px+)
    <div className="block lg:hidden w-full min-h-screen bg-[#1E1E1E] text-white px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12">
      <div className="flex flex-col w-full max-w-2xl mx-auto gap-7 sm:gap-8 md:gap-10">
        
        {/* ✅ Header Section */}
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 w-full text-left">
          <h2 className="text-xs sm:text-sm font-semibold text-white tracking-wide uppercase">
            Connect
          </h2>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Contact us
          </h2>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Have questions? We're here to help you get started.
          </p>

          <div className="flex flex-col gap-2 sm:gap-3 mt-2 sm:mt-3 text-sm sm:text-base">
            <Link
              to="mailto:hello@shoff.com"
              className="text-[#f7c873] hover:underline transition-all hover:text-[#e6b45e]"
            >
              hello@shoff.com
            </Link>

            <Link
              to="tel:+61281234567"
              className="text-[#f7c873] hover:underline transition-all hover:text-[#e6b45e]"
            >
              +61 2 8123 4567
            </Link>

            <p className="text-gray-400">
              123 Premium St, Sydney NSW 2000 AU
            </p>
          </div>
        </div>

        {/* ✅ Form Section */}
        <form className="flex flex-col w-full gap-5 sm:gap-6">
          
          {/* Name Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">First name</label>
              <input
                type="text"
                className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base"
                placeholder="John"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">Last name</label>
              <input
                type="text"
                className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base"
                placeholder="Doe"
              />
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">Email</label>
              <input
                type="email"
                className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">Phone number</label>
              <input
                type="tel"
                className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base"
                placeholder="+61 123 456 789"
              />
            </div>
          </div>

          {/* Select Field */}
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">What can we help with?</label>
            <select className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base cursor-pointer">
              <option className="bg-[#1E1E1E] text-white">Select one...</option>
              <option className="bg-[#1E1E1E] text-white">Support</option>
              <option className="bg-[#1E1E1E] text-white">Partnership</option>
              <option className="bg-[#1E1E1E] text-white">Feedback</option>
            </select>
          </div>

          {/* Radio Options */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <label className="text-xs sm:text-sm text-gray-200 font-medium">Who are you?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm">
              {[
                "Business traveler",
                "Corporate client",
                "Tourism group",
                "Individual",
                "Event planner",
                "Other",
              ].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer hover:text-[#f7c873] transition-colors">
                  <input type="radio" name="who" className="accent-[#f7c873] w-4 h-4" />
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* Message Box */}
          <div className="flex flex-col">
            <label className="text-xs sm:text-sm mb-2 text-gray-200 font-medium">Message</label>
            <textarea
              rows="5"
              placeholder="Tell us more details"
              className="bg-transparent border border-[#f7c873] px-3 py-2.5 sm:py-3 rounded-lg text-white resize-none placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f7c873] transition-all text-sm sm:text-base"
            ></textarea>
          </div>

          {/* Checkbox */}
          <div className="flex items-start gap-2">
            <input type="checkbox" className="accent-[#f7c873] w-4 h-4 mt-1" />
            <label className="text-xs sm:text-sm text-gray-200">I accept the terms and conditions</label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#f7c873] text-black font-semibold rounded-lg hover:bg-[#e6b45e] transition-all duration-200 px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base mt-2 self-start active:scale-95 shadow-lg hover:shadow-xl"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}