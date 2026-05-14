"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, Phone } from "lucide-react";

const faqs = [
  {
    question: "Is this for complete beginners?",
    answer:
      "Absolutely. If you've opened ChatGPT even once and felt like it wasn't giving you what you wanted, this was written specifically for you. No technical background needed.",
  },
  {
    question: "Who is this bundle specifically for?",
    answer:
      "It is built for anyone who uses AI to create, analyze, or work faster. Whether you're a student writing research papers, a business owner scaling operations, an entrepreneur building products, a developer debugging code, or a designer generating visual assets — this system gives you the exact language to make AI execute your vision flawlessly.",
  },
  {
    question: "What if I already know the basics of prompting?",
    answer:
      'Intent Vault alone will change how you work. Most people who consider themselves "experienced" with AI are still making every mistake that book covers. The vague word problem is almost universal.',
  },
  {
    question: "Does this apply to Claude, Gemini, or Midjourney, or only ChatGPT?",
    answer:
      "The system is completely platform-agnostic. While we provide clear examples from top models, the underlying principles of intent translation apply perfectly to ChatGPT, Claude, Gemini, and even specialized image or coding models. Once you learn how to instruct AI properly, it works everywhere.",
  },
  {
    question: "In what format are the books delivered?",
    answer:
      "Both books are delivered instantly as premium, fully searchable PDFs. You can easily read them on your laptop, tablet, or smartphone, or keep them open as a quick reference while you work.",
  },
  {
    question: "How long will it take me to read and apply this?",
    answer:
      "We stripped out all the fluff and generic filler. You can read both guides in a single afternoon and start applying the intent-translation system in your very next prompt. It's built for busy professionals who need immediate leverage.",
  },
  {
    question: "How do I get both books?",
    answer:
      "When you purchase through Selar, you get instant access to both books as a download. One purchase, both books, immediately.",
  },
  {
    question: "Is my payment secure, and what methods are accepted?",
    answer:
      "Yes, our secure checkout handles all major international credit/debit cards, Apple Pay, Google Pay, and local options. Your payment is fully encrypted, and your download links are sent immediately upon purchase.",
  },
  {
    question: "Why is it only $10?",
    answer:
      "Because we'd rather 1,000 people use this and genuinely transform how they work with AI than charge $97 and have it sit on a shelf. This is priced to be a no-brainer decision.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-20 px-4 bg-[#000000]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left side - Title and Contact */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-[-3px]">
                Frequently Asked
                <br />
                Questions
              </h2>
              <p className="text-gray-400 text-lg">
                Everything you need to know about the book and getting started
                with better AI prompts.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#1a1a1a] rounded-2xl p-8 space-y-4 max-w-md"
            >
              <h3 className="text-xl font-semibold text-white">
                Still have questions?
              </h3>
              <p className="text-gray-400">
                Reach out to us and we'll get back to you as soon as possible.
              </p>
              <a
                href="mailto:hello@speakai.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FC8831] hover:bg-[#FD9A4A] text-white font-medium rounded-full transition-colors"
              >
                <Phone className="w-4 h-4" />
                Contact Us
              </a>
            </motion.div>
          </div>

          {/* Right side - FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border border-gray-800 rounded-xl overflow-hidden bg-[#000000]"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#0a0a0a] transition-colors group"
                >
                  <span className="font-medium text-base text-white pr-4 transition-colors">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#FC8831] flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus className="w-3 h-3 text-white" />
                    ) : (
                      <Plus className="w-3 h-3 text-white" />
                    )}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-gray-400 leading-relaxed border-t border-gray-800">
                    <div className="pt-4">{faq.answer}</div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
