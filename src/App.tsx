/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  User, 
  ChevronDown,
  BookOpen,
  Sparkles,
  Zap
} from "lucide-react";
import { useState } from "react";

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-semibold text-gray-900 hover:text-rose-600 transition-colors"
      >
        <span>{question}</span>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <motion.p 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-2 text-gray-600 leading-relaxed"
        >
          {answer}
        </motion.p>
      )}
    </div>
  );
};

const CTAButton = ({ text, subtext }: { text: string; subtext?: string }) => (
  <div className="flex flex-col items-center gap-3 my-8">
    <motion.a
      href="https://payhip.com/b/HRGij"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-5 px-10 rounded-full text-xl md:text-2xl shadow-xl shadow-rose-200 flex items-center gap-3 group transition-all cursor-pointer"
    >
      {text}
      <ArrowRight className="group-hover:translate-x-1 transition-transform" />
    </motion.a>
    {subtext && <p className="text-sm text-gray-500 font-medium italic">{subtext}</p>}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#fffcfc] font-sans text-gray-900 selection:bg-rose-100 selection:text-rose-900">
      {/* 1. Attention-Grabbing Headline */}
      <header className="relative overflow-hidden pt-16 pb-24 px-4 border-b border-rose-50">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-50 text-rose-600 text-sm font-bold uppercase tracking-wider mb-6"
          >
            <Sparkles className="h-4 w-4" />
            Special Launch Offer: Save 75% Today
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8"
          >
            Stop The Fighting, Heal The Hurt, And <span className="text-rose-600 underline decoration-rose-200 underline-offset-8">Build A Love That Actually Lasts</span>
          </motion.h1>

          {/* 2. Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Discover the proven "Art of Connection" framework to transform your relationship from constant tension to deep emotional intimacy—even if you feel like you're drifting apart.
          </motion.p>

          <CTAButton text="Download The eBook Now For Just $4.99" subtext="Instant Digital Access • One-Time Payment" />
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl" />
        </div>
      </header>

      {/* 3. Hook Section (Emotional Pain Points) */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Does This Sound Familiar?</h2>
          
          <div className="grid gap-6 text-left">
            {[
              "You lay in bed next to them, but feel miles apart.",
              "The same old arguments keep looping, and nothing ever gets resolved.",
              "You walk on eggshells, afraid that one wrong word will spark a explosion.",
              "You wonder if the 'spark' is gone forever and if you're just roommates now.",
              "You're tired of feeling misunderstood, unappreciated, and alone in your own home."
            ].map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-rose-50/50 border border-rose-100"
              >
                <div className="mt-1 bg-rose-100 p-1 rounded-full">
                  <Heart className="h-4 w-4 text-rose-600 fill-rose-600" />
                </div>
                <p className="text-lg text-gray-700 font-medium">{point}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gray-900 text-white rounded-3xl shadow-2xl">
            <p className="text-2xl italic font-serif leading-relaxed">
              "Most people think love is a feeling. It's not. Love is a skill. And if you weren't taught that skill, it's not your fault your relationship is struggling... but it IS your responsibility to fix it."
            </p>
          </div>
        </div>
      </section>

      {/* 4. Relatable Story */}
      <section className="py-20 px-4 bg-[#fffcfc]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">I Know Exactly How You Feel...</h2>
          <div className="prose prose-lg prose-rose mx-auto text-gray-700 leading-relaxed">
            <p>
              Not long ago, I was exactly where you are. 
            </p>
            <p>
              I remember sitting in my car, crying my eyes out after another "nothing" fight that turned into a 3-hour screaming match. I felt <strong>exhausted</strong>. I felt <strong>hopeless</strong>.
            </p>
            <p>
              I loved him, but I didn't know how to <em>be</em> with him anymore. We were speaking different languages. Every attempt at connection felt like hitting a brick wall.
            </p>
            <p className="font-bold text-gray-900">
              I thought we were done. I thought I had failed at the one thing that mattered most.
            </p>
            <p>
              But then, I stopped looking for "quick fixes" and started studying the <strong>Foundations of Human Connection</strong>. I realized that 99% of relationship advice is fluff. It doesn't address the core emotional mechanics of how we bond.
            </p>
            <p>
              Once I applied these "Art of Connection" principles... everything changed. The fighting stopped. The intimacy returned. We weren't just surviving; we were <strong>thriving</strong>.
            </p>
          </div>
          
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold mb-6">And now, I want to give you the exact same roadmap.</h3>
            <CTAButton text="I'm Ready To Transform My Relationship" />
          </div>
        </div>
      </section>

      {/* 5. Introduce the Book as the Solution */}
      <section className="py-24 px-4 bg-white border-y border-rose-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-rose-100 rounded-3xl blur-2xl opacity-50" />
                <div className="relative bg-white p-8 rounded-2xl border-2 border-rose-100 shadow-xl transform -rotate-2">
                  <div className="aspect-[3/4] bg-rose-600 rounded-lg flex flex-col items-center justify-center p-8 text-white text-center">
                    <Heart className="h-16 w-16 mb-6 fill-white" />
                    <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4">The Art of Love & Relationships</h3>
                    <div className="h-1 w-12 bg-white/30 mb-4" />
                    <p className="text-lg font-medium opacity-90">Building Stronger Connections</p>
                    <p className="mt-auto text-sm font-bold tracking-widest uppercase">By Rina Glush</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-extrabold mb-6">Introducing: The Art of Love and Relationships</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                This isn't just another book about "dating tips." This is a <strong>step-by-step masterclass</strong> in emotional intelligence, intimacy, and long-term partnership.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "A complete guide to building trust from scratch",
                  "The secret 'Love Languages' of emotional intimacy",
                  "How to navigate the digital age of romance",
                  "Healing from heartbreak and finding self-love"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium text-gray-700">
                    <CheckCircle2 className="h-6 w-6 text-rose-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Benefits Section */}
      <section className="py-20 px-4 bg-[#fffcfc]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">Imagine What Your Life Looks Like When...</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Communicate Without Fighting", desc: "Learn how to express your needs without triggering defensiveness or anger." },
              { title: "Deep Emotional Intimacy", desc: "Feel truly 'seen' and understood by your partner on a soul level." },
              { title: "Unshakeable Trust", desc: "Build a foundation so strong that no outside force can break your bond." },
              { title: "Self-Love & Independence", desc: "Stop being 'needy' and start being a whole person who attracts love naturally." },
              { title: "Navigate Modern Challenges", desc: "Master the art of love in the age of social media and digital distractions." },
              { title: "Heal From The Past", desc: "Finally let go of old baggage and heartbreak that's holding you back." }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-rose-50 shadow-sm hover:shadow-md transition-shadow text-left">
                <div className="bg-rose-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="h-6 w-6 text-rose-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
          
          <CTAButton text="Yes! I Want This Transformation" subtext="Get the eBook for only $4.99" />
        </div>
      </section>

      {/* 7. What You’ll Discover Inside */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Here's A Sneak Peek Of What's Inside...</h2>
          
          <div className="space-y-12">
            {[
              { chapter: "The Foundations of Love", outcome: "How to build a bedrock of trust, communication, and mutual respect that lasts decades." },
              { chapter: "Understanding Relationship Stages", outcome: "Why the 'honeymoon phase' ends and how to transition into deep, mature love." },
              { chapter: "Love Languages & Intimacy", outcome: "The hidden keys to making your partner feel loved in the way they actually receive it." },
              { chapter: "Self-Love & Independence", outcome: "The 'Secret Ingredient' to healthy relationships that 90% of people ignore." },
              { chapter: "Modern Relationship Challenges", outcome: "How to protect your love from the toxic effects of the digital age." },
              { chapter: "Handling Breakups & Healing", outcome: "A compassionate roadmap to finding yourself again after a relationship ends." }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="text-rose-500 font-mono text-2xl font-bold opacity-50 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-rose-400">{item.chapter}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">{item.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transformation Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">The Choice Is Yours...</h2>
          
          <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border-2 border-gray-100 shadow-2xl">
            <div className="bg-gray-50 p-10">
              <h3 className="text-2xl font-bold text-gray-400 mb-8 uppercase tracking-widest">Without This Book</h3>
              <ul className="space-y-6">
                {[
                  "Constant misunderstandings",
                  "Feeling lonely even when together",
                  "Repeating the same toxic patterns",
                  "Living in fear of the next fight",
                  "Slowly drifting apart until it's too late"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-500 line-through decoration-rose-300/50">
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-rose-600 p-10 text-white">
              <h3 className="text-2xl font-bold text-rose-200 mb-8 uppercase tracking-widest">With This Book</h3>
              <ul className="space-y-6">
                {[
                  "Clear, loving communication",
                  "Deep, soulful connection",
                  "Healthy, sustainable habits",
                  "Peace and security in your home",
                  "Growing closer every single day"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold">
                    <CheckCircle2 className="h-6 w-6 text-rose-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Authority Section */}
      <section className="py-20 px-4 bg-[#fffcfc]">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl flex-shrink-0">
              <img 
                src="https://picsum.photos/seed/rina-glush-author-portrait-professional-empathetic-trustworthy/400/400" 
                alt="Rina Glush" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 right-2 bg-blue-500 text-white p-1 rounded-full border-2 border-white shadow-lg">
                <ShieldCheck className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">Meet The Author: Rina Glush</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Rina Glush is a relationship strategist and emotional intelligence advocate who has helped thousands of individuals navigate the complexities of modern love. After years of personal struggle and deep research, she developed the "Art of Connection" framework to help people build relationships that aren't just functional, but truly transformative.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4 text-rose-600 font-bold">
              <ShieldCheck className="h-5 w-5" />
              <span>Certified Relationship Coach</span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Social Proof */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">What Others Are Saying...</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", text: "This book saved my marriage. We were on the brink of divorce, but Rina's communication scripts changed everything.", role: "Married 12 Years" },
              { name: "Mark T.", text: "I finally understand why my past relationships failed. The chapter on self-love was a total eye-opener for me.", role: "Single & Thriving" },
              { name: "Elena R.", text: "Simple, powerful, and so relatable. It felt like Rina was speaking directly to my heart. Highly recommend!", role: "In a New Relationship" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-rose-50/30 p-8 rounded-3xl border border-rose-100 italic relative">
                <div className="flex gap-1 mb-4 justify-center">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="font-bold text-gray-900">— {testimonial.name}</div>
                <div className="text-sm text-rose-600 font-medium">{testimonial.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Offer Section */}
      <section className="py-24 px-4 bg-rose-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter">Get The Entire Guide Today</h2>
          <p className="text-xl md:text-2xl mb-12 text-rose-100">
            Start building the relationship you've always dreamed of. No more guessing. No more fighting. Just deep, lasting connection.
          </p>
          
          <div className="bg-white text-gray-900 p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-400 text-gray-900 font-black px-6 py-2 rounded-bl-2xl uppercase text-sm tracking-widest">
              Launch Special
            </div>
            
            <div className="flex flex-col items-center gap-4 mb-8">
              <span className="text-gray-400 line-through text-2xl font-bold">Regular Price: $19.99</span>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl md:text-8xl font-black text-rose-600">$4.99</span>
                <span className="text-xl font-bold text-gray-500 uppercase">Today Only</span>
              </div>
            </div>

            {/* 12. Bonuses */}
            <div className="text-left bg-rose-50 p-6 rounded-2xl mb-10 border border-rose-100">
              <h4 className="font-bold text-rose-600 mb-4 flex items-center gap-2 uppercase tracking-widest text-sm">
                <Sparkles className="h-4 w-4" />
                Plus, You're Getting These Free Bonuses:
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-rose-500" />
                  The 7-Day Relationship Reset Checklist (Value $9.99)
                </li>
                <li className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-rose-500" />
                  10 Communication Scripts for Hard Conversations (Value $14.99)
                </li>
                <li className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-rose-500" />
                  Daily Self-Love Affirmations Audio (Value $7.99)
                </li>
              </ul>
            </div>

            <CTAButton text="Download Everything For $4.99" />
            
            <div className="flex items-center justify-center gap-6 mt-6 opacity-60">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* 13. Urgency & Scarcity */}
      <section className="py-12 bg-amber-50 border-y border-amber-100">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <div className="bg-amber-400 p-4 rounded-2xl animate-pulse">
            <Clock className="h-10 w-10 text-gray-900" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Warning: This Launch Price Won't Last!</h3>
            <p className="text-gray-700 font-medium">
              We are offering this eBook at $4.99 for a very limited time to gather more testimonials. Once the timer hits zero or we reach our limit, the price returns to $19.99.
            </p>
          </div>
        </div>
      </section>

      {/* 15. FAQ Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-2">
            <FAQItem 
              question="Is this book only for couples?" 
              answer="Absolutely not! This book is for anyone who wants to improve their emotional intelligence in love. Whether you're single, dating, married, or recovering from a breakup, the principles inside will help you build stronger, healthier connections."
            />
            <FAQItem 
              question="How long will it take to see results?" 
              answer="Many readers report a shift in their perspective immediately after reading the first few chapters. If you apply the communication scripts and intimacy exercises, you can see a noticeable difference in your interactions within 48-72 hours."
            />
            <FAQItem 
              question="Will this really help if my partner isn't interested in 'work'?" 
              answer="Yes! One of the biggest myths is that both people have to change at the same time. When you change how YOU show up, communicate, and react, the entire dynamic of the relationship shifts. This book gives you the power to lead that change."
            />
            <FAQItem 
              question="Is this a physical book or a digital download?" 
              answer="This is a digital eBook (PDF format), which means you get instant access immediately after purchase. You can read it on your phone, tablet, computer, or Kindle."
            />
          </div>
        </div>
      </section>

      {/* 16. Final Emotional Close */}
      <section className="py-24 px-4 bg-[#fffcfc] text-center border-t border-rose-50">
        <div className="max-w-3xl mx-auto">
          <Heart className="h-12 w-12 text-rose-600 mx-auto mb-8 animate-bounce" />
          <h2 className="text-3xl md:text-5xl font-bold mb-8">You Deserve A Love That Makes You Feel Safe.</h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            Don't let another day go by feeling disconnected, lonely, or frustrated. Your future self—and your partner—will thank you for taking this step today. The investment is small, but the reward is a lifetime of happiness.
          </p>
          
          <CTAButton text="Start Building Better Relationships Today" />
          
          <p className="mt-12 text-gray-400 text-sm font-medium uppercase tracking-widest">
            © 2026 Rina Glush • All Rights Reserved
          </p>
        </div>
      </section>

      {/* Floating Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-full px-6">
        <motion.a
          href="https://payhip.com/b/HRGij"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="w-full bg-rose-600 text-white font-bold py-4 rounded-2xl shadow-2xl flex items-center justify-center gap-2 cursor-pointer"
        >
          Get The eBook - $4.99
          <ArrowRight className="h-5 w-5" />
        </motion.a>
      </div>
    </div>
  );
}
