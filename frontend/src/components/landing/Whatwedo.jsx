'use client';
import React from 'react';
import { Heart, Mic, Shield, Users, PauseCircle } from 'lucide-react';

export default function Whatwedo() {
  return (
    <section className="w-full bg-[#f5f5f0] py-16 px-6 md:px-12">

      {/* ================= HERO IMAGE ================= */}
      <div className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden h-[250px] md:h-[330px] lg:h-[400px]">
        
        <img
          src="/what-we-do.jpg"
          alt="Hero"
          className="w-full h-[200px] md:h-[500px] object-cover object-[center_60%]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center px-8 md:px-16">
          
          <h1 className="text-white text-3xl md:text-5xl font-semibold max-w-xl leading-tight">
            Connect with a therapist!
          </h1>

          <div className="mt-6 flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition">
              Get Started
            </button>

            <button className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* ================= 3 SECTIONS ================= */}
      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* CARD 2 → FIRST 3 POINTS */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition space-y-4">
          
          <Point icon={Heart} text="Real human connection, absolutely no bots or scripts." />
          <Point icon={Mic} text="Flexible sessions on your terms—video, audio, or chat." />
          <Point icon={Shield} text="A completely private, judgment-free zone." />

        </div>


        {/* CARD 1 → HEADING + DESCRIPTION */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
          <h2 className="text-2xl font-semibold text-[#2D2A26] leading-snug">
            What finding your <br />
            <span className="italic text-[#8C877D]">space</span> looks like.
          </h2>

          <p className="mt-4 text-[#5C5954] leading-relaxed text-sm">
            Solance isn't about clinical fixes or rigid schedules. It's about 
            having a dedicated time where you don't have to pretend.
          </p>
        </div>

       

        {/* CARD 3 → LAST 2 POINTS */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition space-y-4">
  
          <Point 
            icon={Users} 
            text="Switch listeners easily to find your right match." 
          />

          <Point 
            icon={PauseCircle} 
            text="Support that respects your pace and needs, not a 'fix'." 
          />

          <Point 
            icon={Shield} 
            text="Your conversations stay completely confidential and secure." 
          />

      </div>

      </div>
    </section>
  );
}


/* ================= REUSABLE POINT ================= */
function Point({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="text-[#8C877D] mt-1" size={20} />
      <p className="text-sm text-[#4A4742] leading-snug font-medium">
        {text}
      </p>
    </div>
  );
}