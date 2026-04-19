'use client';
import React, { useState } from 'react';
import { User, Video, MessageCircle, Calendar, Mic } from 'lucide-react';

const stepsData = [
  {
    id: 1,
    title: "Create your free account",
    description: "Get started in minutes. Just provide a few details to create your private, secure profile.",
    screenContent: <ScreenStep1 />,
  },
  {
    id: 2,
    title: "Browse & connect with listeners",
    description: "Explore profiles of empathetic listeners.",
    screenContent: <ScreenStep2 />,
  },
  {
    id: 3,
    title: "Have your session, your way",
    description: "Connect via video, audio, or chat.",
    screenContent: <ScreenStep3 />,
  },
  {
    id: 4,
    title: "Build your support system",
    description: "Schedule recurring sessions.",
    screenContent: <ScreenStep4 />,
  },
];

export default function HowitWorks() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="w-full bg-[#0F2F2B] py-24 px-6 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-16 text-center font-[Lexend] font-medium text-4xl md:text-5xl text-[#F5F5F0]">
          How Solance works
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* LEFT */}
          <div className="space-y-4">
            {stepsData.map((step) => (
              <div
                key={step.id}
                onMouseEnter={() => setActiveStep(step.id)}
                className={`flex cursor-pointer items-start gap-6 rounded-2xl p-8 transition ${
                  activeStep === step.id
                    ? 'bg-[#173F3A] shadow-lg'
                    : 'bg-[#132F2C] border border-[#1E4A45] hover:bg-[#173F3A]'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${
                    activeStep === step.id
                      ? 'bg-[#A3C6C0] text-[#0F2F2B]'
                      : 'bg-[#173F3A] text-[#F5F5F0]'
                  }`}
                >
                  {step.id}
                </div>

                <div>
                  <h3 className="text-xl text-[#F5F5F0] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#CFCFC7]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex justify-center">
            <LaptopDevice>
              {stepsData.map((step) => (
                <div
                  key={step.id}
                  className={`absolute inset-0 p-6 transition ${
                    activeStep === step.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {step.screenContent}
                </div>
              ))}
            </LaptopDevice>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ---------- Laptop ---------- */

function LaptopDevice({ children }) {
  return (
    <div className="relative w-full max-w-[500px]">
      <div className="h-[320px] md:h-[380px] bg-[#F5F5F0] rounded-3xl overflow-hidden shadow-xl border border-[#E0E0DA]">
        {children}
      </div>
    </div>
  );
}

/* ---------- SCREENS ---------- */

function ScreenStep1() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
      <User size={30} className="text-[#0F2F2B]" />
      <h4 className="text-[#0F2F2B] text-lg">Create Account</h4>
      <p className="text-[#4A6B67] text-sm">Quick and secure signup</p>
    </div>
  );
}

function ScreenStep2() {
  return (
    <div className="h-full flex flex-col items-center justify-center space-y-4">
      <h4 className="text-[#0F2F2B]">Find Listener</h4>
      <div className="bg-[#E8EFED] p-4 rounded-xl w-full">
        <p className="text-[#0F2F2B]">Sarah - Empathetic Listener</p>
      </div>
    </div>
  );
}

function ScreenStep3() {
  return (
    <div className="h-full flex items-center justify-center bg-[#173F3A] text-white">
      <Video />
    </div>
  );
}

function ScreenStep4() {
  return (
    <div className="h-full flex flex-col justify-center space-y-4">
      <div className="flex items-center gap-2">
        <Calendar className="text-[#0F2F2B]" />
        <p className="text-[#0F2F2B]">Upcoming session</p>
      </div>
      <div className="flex items-center gap-2">
        <MessageCircle className="text-[#0F2F2B]" />
        <p className="text-[#0F2F2B]">Messages</p>
      </div>
    </div>
  );
}