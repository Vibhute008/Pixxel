"use client";

import React, { useState, useEffect } from "react";
import FeaturesSection from "@/components/features";
import InteractiveStats from "@/components/interactive-stats";
import PricingSection from "@/components/pricing";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const demoActions = [
  "Cropping image...",
  "Resizing canvas...",
  "Adjusting colors...",
  "Applying AI filters...",
  "Enhancing details...",
  "Removing background...",
];

const demoAnimations = [
  "rotate-6 scale-105",
  "-rotate-6 scale-100",
  "rotate-3 scale-110",
];

const HeroSection = () => {
  const [textVisible, setTextVisible] = useState(false);
  const [demoHovered, setDemoHovered] = useState(false);
  const [currentAction, setCurrentAction] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [currentAnimation, setCurrentAnimation] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // Typing effect
  useEffect(() => {
    const typingInterval = setInterval(() => {
      const action = demoActions[currentAction];
      let index = 0;

      const charInterval = setInterval(() => {
        setDisplayText(action.slice(0, index + 1));
        index++;
        if (index === action.length) {
          clearInterval(charInterval);
          setTimeout(() => {
            setCurrentAction((prev) => (prev + 1) % demoActions.length);
            setCurrentAnimation((prev) => (prev + 1) % demoAnimations.length);
          }, 800);
        }
      }, 50);
    }, 1500);

    return () => clearInterval(typingInterval);
  }, [currentAction]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-12">
      <div className="text-center z-10">
        <div
          className={`transition-all duration-1000 ${
            textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 tracking-tight leading-tight md:leading-snug">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Create
            </span>
            <br />
            <span className="text-white">Without Limits</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed md:leading-loose">
            Professional image editing powered by AI. Crop, resize, adjust colors, remove
            backgrounds, and enhance your images with cutting-edge technology.
          </p>

          <div className="flex justify-center mb-12">
            <Link href="/dashboard">
              <Button variant="glass" size="xl">
                Start Creating
              </Button>
            </Link>
          </div>
        </div>

        {/* Demo Section */}
        <div
          className={`relative max-w-full md:max-w-5xl mx-auto transition-all duration-1000 ${
            textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          } ${demoHovered ? "transform scale-105" : ""}`}
          onMouseEnter={() => setDemoHovered(true)}
          onMouseLeave={() => setDemoHovered(false)}
          style={{ perspective: "1400px" }}
        >
          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-6 transform-gpu">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 md:p-10 min-h-[28rem] sm:min-h-[32rem] md:min-h-[40rem] relative">

              {/* Top-left indicators */}
              <div className="flex items-center justify-between mb-6 px-4 z-10 relative">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-gray-400 text-xs sm:text-sm md:text-sm">Pixxel Pro</div>
              </div>

              {/* Tools */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 px-4 relative z-10">
                {[
                  { icon: "✂️", label: "Crop" },
                  { icon: "📐", label: "Resize" },
                  { icon: "🎨", label: "Adjust" },
                  { icon: "🤖", label: "AI Tools" },
                ].map((tool, index) => (
                  <div
                    key={index}
                    className="backdrop-blur-lg bg-white/5 rounded-xl p-3 sm:p-4 text-center hover:bg-white/10 transition-all cursor-pointer"
                    title={tool.label}
                  >
                    <div className="text-xl sm:text-2xl mb-1">{tool.icon}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400">{tool.label}</div>
                  </div>
                ))}
              </div>

              {/* Animated Demo */}
              <div className="flex items-center justify-center px-4 relative z-10">
                <div className="w-full h-52 sm:h-64 md:h-72 lg:h-80 bg-white/5 rounded-2xl shadow-inner shadow-blue-500/30 flex items-center justify-center relative overflow-hidden">

                  {/* Floating demo cards with sequential animation */}
                  <div className={`absolute inset-0 flex items-center justify-center space-x-6 opacity-50 animate-float ${demoAnimations[currentAnimation]}`}>
                    <div className="w-24 h-36 lg:w-28 lg:h-40 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-lg shadow-lg"></div>
                    <div className="w-28 h-40 lg:w-32 lg:h-44 bg-gradient-to-br from-purple-400 via-pink-500 to-red-400 rounded-lg shadow-lg"></div>
                    <div className="w-24 h-36 lg:w-28 lg:h-40 bg-gradient-to-br from-cyan-400 via-green-500 to-blue-400 rounded-lg shadow-lg"></div>
                  </div>

                  {/* Typing text */}
                  <div className="text-white font-mono text-lg md:text-2xl z-10">
                    {displayText}
                    <span className="border-r-2 border-white ml-1 animate-blink"></span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-start infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

const App = () => {
  return (
    <div className="pt-32 md:pt-36">
      <HeroSection />
      <InteractiveStats />
      <FeaturesSection />
      <PricingSection />

      <section className="py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Create Something Amazing?
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 md:mb-8">
            Join thousands of creators who are already using AI to transform their images and
            bring their vision to life.
          </p>
          <Link href="/dashboard">
            <Button variant="glass" size="xl">
              🌟 Start Creating Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default App;
