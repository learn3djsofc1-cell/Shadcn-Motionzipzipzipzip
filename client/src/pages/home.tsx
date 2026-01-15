import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Shield,
  Lock,
  Globe as GlobeIcon,
  CreditCard,
  ArrowRight,
  Menu,
  X,
  Zap,
  Wallet,
  Sparkles,
  Check,
  Layers,
  Fingerprint,
  RefreshCw,
  Twitter,
  Ghost,
  Eye,
  Banknote,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import ghosttapLogo from "@assets/ghosttap-logo.png";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-black/90 backdrop-blur-xl border-b border-white/5" : ""
    }`}>
      <nav className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <img src={ghosttapLogo} alt="GhostTap" className="w-8 h-8" />
            <span className="text-xl font-bold text-[#FF6940]">GhostTap</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="text-sm text-white/60 hover:text-[#FF6940] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-white/80 hover:text-[#FF6940]">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-[#FF6940] text-black hover:bg-[#FF6940]/90 font-medium px-5">
                Get Started
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 p-4 bg-[#0a0a0a] rounded-2xl border border-white/10"
          >
            <div className="flex flex-col gap-2">
              {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                  className="text-white/70 hover:text-[#FF6940] py-3 px-4 rounded-xl hover:bg-white/5 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                <Link href="/login" className="flex-1">
                  <Button variant="outline" className="w-full border-white/20 text-white">Sign In</Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button className="w-full bg-[#FF6940] text-black">Get Started</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF6940]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF6940]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center gap-2 bg-[#FF6940]/10 border border-[#FF6940]/30 rounded-full px-4 py-2 mb-8"
          >
            <Ghost className="w-4 h-4 text-[#FF6940]" />
            <span className="text-[#FF6940] text-sm font-medium">Invisible Payments, Real Freedom</span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Spend Crypto.
            <br />
            <span className="text-[#FF6940]">Stay Invisible.</span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Transform your SOL & ETH into virtual cards that work everywhere. 
            No identity required. No traces left. Just pure financial privacy.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="bg-[#FF6940] text-black hover:bg-[#FF6940]/90 font-semibold px-8 py-6 text-lg rounded-xl shadow-lg shadow-[#FF6940]/25">
                Start Anonymous
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
                Learn More
              </Button>
            </a>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "0%", label: "Hidden Fees" },
              { value: "<60s", label: "Card Ready" },
              { value: "100%", label: "Anonymous" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#FF6940]">{stat.value}</div>
                <div className="text-sm text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-10 flex flex-col items-center gap-2"
          >
            <span className="text-white/40 text-xs uppercase tracking-wider">Contract Address</span>
            <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded-xl px-4 py-3">
              <code className="text-[#FF6940] text-sm font-mono">BrwTd4K1ao1jyUdrYZCxcBRXgKn7f1b7kmrwvRXUrKK7</code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText("BrwTd4K1ao1jyUdrYZCxcBRXgKn7f1b7kmrwvRXUrKK7");
                }}
                className="text-white/40 hover:text-[#FF6940] transition-colors p-1"
                title="Copy CA"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                </svg>
              </button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 relative max-w-3xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none" />
          
          <div className="relative bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-3xl border border-white/10 p-4 sm:p-8 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="bg-gradient-to-br from-black to-[#111] rounded-2xl p-4 sm:p-6 border border-[#FF6940]/30 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Wallet className="w-4 sm:w-5 h-4 sm:h-5 text-[#FF6940] flex-shrink-0" />
                    <span className="text-white/60 text-xs sm:text-sm truncate">Ghost Wallet</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#FF6940] bg-[#FF6940]/10 px-2 py-1 rounded-full whitespace-nowrap flex-shrink-0">Hidden</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">4.521 SOL</div>
                <div className="text-xs sm:text-sm text-white/40">Untraceable Balance</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="bg-gradient-to-br from-black to-[#111] rounded-2xl p-4 sm:p-6 border border-white/10 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CreditCard className="w-4 sm:w-5 h-4 sm:h-5 text-[#FF6940] flex-shrink-0" />
                    <span className="text-white/60 text-xs sm:text-sm truncate">Ghost Card</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-white/40 flex-shrink-0">VISA</div>
                </div>
                <div className="text-base sm:text-lg font-mono text-white/80 mb-1">**** **** **** 7291</div>
                <div className="text-xs sm:text-sm text-white/40">Ready for stealth spending</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <Ghost className="w-6 h-6" />,
      title: "Complete Anonymity",
      description: "No KYC, no documents, no trace. Create accounts with just a password and disappear into the blockchain.",
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Self-Custody Always",
      description: "Your keys, your coins. We never touch your crypto until the exact moment of purchase.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast Cards",
      description: "Generate virtual Visa or Mastercard in seconds. No waiting, no approval process, no questions.",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Bank-Grade Encryption",
      description: "AES-256 encryption shields your wallets. Your private keys remain encrypted and secure at all times.",
    },
    {
      icon: <GlobeIcon className="w-6 h-6" />,
      title: "Worldwide Acceptance",
      description: "Shop anywhere online. Your ghost card works wherever Visa and Mastercard are accepted globally.",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Live Rate Conversion",
      description: "Real-time crypto-to-fiat conversion with transparent rates. No hidden markups or surprise fees.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FF6940]/10 rounded-full px-4 py-2 mb-6">
            <Layers className="w-4 h-4 text-[#FF6940]" />
            <span className="text-[#FF6940] text-sm font-medium">Engineered for Privacy</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Go Ghost?
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Built from scratch with one goal: make crypto spending completely private and effortless.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-2xl border border-white/5 hover:border-[#FF6940]/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#FF6940]/10 rounded-xl flex items-center justify-center text-[#FF6940] mb-4 group-hover:bg-[#FF6940] group-hover:text-black transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Create Ghost Identity",
      description: "Just pick a password. No email, no phone, no selfies. Your anonymous ZK ID is generated instantly.",
      icon: <Fingerprint className="w-8 h-8" />,
    },
    {
      step: "02",
      title: "Load Your Wallet",
      description: "Send SOL or ETH to your personal ghost wallet. Only you control the private keys.",
      icon: <Wallet className="w-8 h-8" />,
    },
    {
      step: "03",
      title: "Summon a Card",
      description: "Create virtual Visa or Mastercard with one tap. Linked to your crypto, ready in seconds.",
      icon: <CreditCard className="w-8 h-8" />,
    },
    {
      step: "04",
      title: "Vanish While Spending",
      description: "Shop online anywhere. Your crypto converts at checkout. No trail leads back to you.",
      icon: <Ghost className="w-8 h-8" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FF6940]/10 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-[#FF6940]" />
            <span className="text-[#FF6940] text-sm font-medium">Dead Simple</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Disappear in 4 Steps
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            From zero to ghost mode in under 5 minutes. No paperwork, no verification calls.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF6940]/20 to-transparent -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-[#111] to-black rounded-2xl p-6 border border-white/5 hover:border-[#FF6940]/20 transition-all h-full">
                  <div className="text-6xl font-bold text-[#FF6940]/10 absolute top-4 right-4">{step.step}</div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-[#FF6940] rounded-xl flex items-center justify-center text-black mb-4">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const tiers = [
    {
      name: "Ghost",
      price: "Free",
      description: "Start your invisible journey",
      features: [
        "1 Ghost Card",
        "1 Crypto Wallet",
        "$500/month spending",
        "Community support",
      ],
      cta: "Go Ghost",
      popular: false,
    },
    {
      name: "Phantom",
      price: "$9.99",
      period: "/month",
      description: "For serious privacy seekers",
      features: [
        "Unlimited Cards",
        "Multi-Chain Wallets",
        "$10,000/month spending",
        "Priority support",
        "Spending analytics",
      ],
      cta: "Become Phantom",
      popular: true,
    },
    {
      name: "Specter",
      price: "Custom",
      description: "Enterprise-grade invisibility",
      features: [
        "Everything in Phantom",
        "No spending limits",
        "API access",
        "Dedicated ghost manager",
        "Custom solutions",
      ],
      cta: "Contact Us",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FF6940]/10 rounded-full px-4 py-2 mb-6">
            <Banknote className="w-4 h-4 text-[#FF6940]" />
            <span className="text-[#FF6940] text-sm font-medium">Transparent Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pick Your Shadow
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Start free, upgrade when you need more anonymity and power.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-6 rounded-2xl border ${
                tier.popular
                  ? "bg-gradient-to-br from-[#FF6940]/10 to-transparent border-[#FF6940]/30"
                  : "bg-[#0a0a0a] border-white/5"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF6940] text-black text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-[#FF6940]">{tier.price}</span>
                  {tier.period && <span className="text-white/40">{tier.period}</span>}
                </div>
                <p className="text-white/50 text-sm mt-2">{tier.description}</p>
              </div>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70">
                    <Check className="w-4 h-4 text-[#FF6940]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <Button
                  className={`w-full ${
                    tier.popular
                      ? "bg-[#FF6940] text-black hover:bg-[#E55A30]"
                      : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {tier.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "Is GhostTap really anonymous?",
      a: "Yes. We use zero-knowledge proofs for identity verification. You only need a password to create an account. No email, phone, ID, or selfies required. Ever.",
    },
    {
      q: "What crypto can I use?",
      a: "Currently Solana (SOL) and Ethereum (ETH). More chains are being added regularly based on community requests.",
    },
    {
      q: "How do ghost cards work?",
      a: "Ghost cards are virtual payment cards linked directly to your crypto wallet. When you buy something, we convert the exact amount needed at real-time rates. Simple.",
    },
    {
      q: "Is my crypto safe?",
      a: "Your private keys are encrypted with military-grade AES-256 encryption. You maintain complete custody of your funds until the moment you choose to spend.",
    },
    {
      q: "What are the fees?",
      a: "Ghost tier is completely free. Conversion fees are 1-2% when making purchases. No hidden charges, no monthly fees on the free plan.",
    },
    {
      q: "Where can I use my ghost card?",
      a: "Anywhere online that accepts Visa or Mastercard. That's millions of merchants worldwide. Your card works just like any other virtual card.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#050505]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Got Questions?
          </h2>
          <p className="text-lg text-white/50">
            Everything you need to know about becoming a ghost.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#0a0a0a] border border-white/5 rounded-xl px-6 data-[state=open]:border-[#FF6940]/20"
              >
                <AccordionTrigger className="text-white hover:text-[#FF6940] text-left py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[#FF6940]/20 via-[#FF6940]/5 to-transparent rounded-3xl p-12 text-center border border-[#FF6940]/20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-50" />
          <div className="relative z-10">
            <Ghost className="w-16 h-16 text-[#FF6940] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Disappear?
            </h2>
            <p className="text-lg text-white/60 mb-8 max-w-lg mx-auto">
              Join thousands who've already gone ghost. Create your anonymous account in under 60 seconds.
            </p>
            <Link href="/signup">
              <Button size="lg" className="bg-[#FF6940] text-black hover:bg-[#FF6940]/90 font-semibold px-8 sm:px-10 py-5 sm:py-6 text-base sm:text-lg rounded-xl w-auto max-w-xs sm:max-w-none">
                Become a Ghost
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

function Footer() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof newsletterSchema>>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof newsletterSchema>) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "You're in!", description: "Welcome to the ghost network." });
      form.reset();
    },
    onError: () => {
      toast({ title: "Already subscribed", description: "This email is already on our list.", variant: "destructive" });
    },
  });

  return (
    <footer className="py-16 bg-[#050505] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <img src={ghosttapLogo} alt="GhostTap" className="w-8 h-8" />
              <span className="text-xl font-bold text-[#FF6940]">GhostTap</span>
            </a>
            <p className="text-white/40 mb-6 max-w-sm">
              The privacy-first way to spend your crypto. No identity, no traces, just freedom.
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="flex gap-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="Join the ghost network"
                          className="bg-black/50 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="bg-[#FF6940] text-black hover:bg-[#FF6940]/90">
                  Subscribe
                </Button>
              </form>
            </Form>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "Security", "Roadmap"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-[#FF6940] transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-[#FF6940] transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-white/30 text-sm">
            2026 GhostTap. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://x.com/GhostTapApp" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#FF6940] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
