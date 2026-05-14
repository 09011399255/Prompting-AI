"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  "Mastering Prompting — complete guide (PDF)",
  "Intent Vault — free bonus book (PDF)",
  "Instant download, keep forever",
  "Works with ChatGPT, Claude, Gemini & all AI tools",
  "Built for complete beginners, useful for everyone",
];

const earlyReaderFeatures = [
  "The most common vague words people use — and why they fail",
  "Direct word replacements with real prompt examples",
  "How to make your intent so clear AI has no choice but to deliver",
  "Covers intent words across writing, image, code, and analysis prompts",
  "The book that makes Mastering Prompting complete",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-32 px-4 bg-[#000000] flex items-center justify-center"
    >
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-8 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-[-3px]">
            Flexible Pricing to Fit Your Needs
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Choose the plan that works for you—whether you're a freelancer just
            starting out or a business looking to scale your AI capabilities.
            Get lifetime access to the complete guide with transparent, one-time
            pricing.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full max-w-6xl">
            {/* Main Pricing Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-full"
            >
              <div
                className="rounded-[25px] p-6 sm:p-8 md:p-10 lg:p-12 border border-gray-800 h-full"
                style={{
                  background:
                    "linear-gradient(106deg, #282728 9.98%, #000 48.25%)",
                }}
              >
                {/* Badge */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#FC8831] flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 rounded-full border-4 border-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white text-left">
                      THE BUNDLE
                    </h3>
                    <p className="text-sm text-gray-400 text-left">
                      Everything you need to make AI actually work for you.
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6 md:mb-8 text-left">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-[-3px]">
                      $10
                    </span>
                    <span className="text-2xl sm:text-3xl md:text-4xl text-gray-400 font-semibold">
                      / ₦15,000
                    </span>
                  </div>
                  <span className="text-gray-400 text-base md:text-lg">
                    one-time payment
                  </span>
                </div>

                {/* CTA Button */}
                <a
                  href="https://selar.com/v7h7963l65"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 md:py-4 bg-[#FC8831] hover:bg-[#FD9A4A] text-white text-center font-semibold rounded-full mb-6 md:mb-8 transition-colors text-base md:text-lg"
                >
                  Get Started
                </a>

                {/* Features */}
                <div className="space-y-3 md:space-y-4">
                  <h4 className="text-white font-semibold mb-3 md:mb-4 text-base md:text-lg">
                    What you will get
                  </h4>
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-transparent border-2 border-gray-600 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-gray-400" />
                      </div>
                      <span className="text-gray-300 text-xs sm:text-sm md:text-base">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Early Readers Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative w-full"
            >
              <div
                className="rounded-[25px] p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-[#FC8831] h-full relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(106deg, #282728 9.98%, #000 48.25%)",
                }}
              >
                {/* Popular Badge */}
                <div className="absolute top-4 right-4 bg-[#FC8831] text-white text-xs font-bold px-3 py-1 rounded-full">
                  FREE BONUS
                </div>

                {/* Badge */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#FC8831] flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 rounded-full border-4 border-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white text-left">
                      BOOK 02 — INTENT VAULT
                    </h3>
                    <p className="text-sm text-[#FC8831] font-semibold text-left">
                      The Upgrade
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6 md:mb-8 text-left">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-bold text-gray-500 line-through">
                      $5
                    </span>
                    <span className="text-4xl sm:text-5xl font-bold text-[#FC8831]">
                      FREE
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mt-2 font-medium">
                    Kill the vague words silently destroying your outputs. Included absolutely free with your purchase today.
                  </p>
                </div>

                {/* CTA Button */}
                <a
                  href="https://selar.com/v7h7963l65"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 md:py-4 bg-[#FC8831] hover:bg-[#FD9A4A] text-white text-center font-semibold rounded-full mb-6 md:mb-8 transition-colors text-base md:text-lg"
                >
                  Get Both Books Now
                </a>

                {/* Features */}
                <div className="space-y-3 md:space-y-4">
                  <h4 className="text-white font-semibold mb-3 md:mb-4 text-base md:text-lg">
                    What you will get
                  </h4>
                  {earlyReaderFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-transparent border-2 border-gray-600 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-gray-400" />
                      </div>
                      <span className="text-gray-300 text-xs sm:text-sm md:text-base">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
