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
  Eye,
  EyeOff,
  Sparkles,
  Check,
  ChevronRight,
  Layers,
  Fingerprint,
  RefreshCw,
  Send,
  Twitter,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import swyftpayLogo from "@assets/Frame_1171275091_1768299715980.png";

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
      scrolled ? "bg-[#0B1630]/90 backdrop-blur-xl border-b border-white/5" : ""
    }`}>
      <nav className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <img src={swyftpayLogo} alt="GhostTap" className="w-8 h-8" />
            <span className="text-xl font-bold text-[#CFF6FF]">GhostTap</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="text-sm text-[#E9FBFF]/60 hover:text-[#CFF6FF] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-[#E9FBFF]/80 hover:text-[#CFF6FF]">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-[#CFF6FF] text-black hover:bg-[#CFF6FF]/90 font-medium px-5">
                Start Free
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-[#E9FBFF]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 p-4 bg-[#0F2A44] rounded-2xl border border-white/10"
          >
            <div className="flex flex-col gap-2">
              {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                  className="text-[#E9FBFF]/70 hover:text-[#CFF6FF] py-3 px-4 rounded-xl hover:bg-white/5 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                <Link href="/login" className="flex-1">
                  <Button variant="outline" className="w-full border-white/20 text-[#E9FBFF]">Sign In</Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button className="w-full bg-[#CFF6FF] text-black">Start Free</Button>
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
    <section className="relative min-h-screen bg-[#0B1630] overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#CFF6FF]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#CFF6FF]/10 rounded-full blur-[120px]" />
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
            className="inline-flex items-center gap-2 bg-[#CFF6FF]/10 border border-[#CFF6FF]/30 rounded-full px-4 py-2 mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#CFF6FF]" />
            <span className="text-[#CFF6FF] text-sm font-medium">Privacy-First Crypto Payments</span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#E9FBFF] leading-tight mb-6"
          >
            Your Crypto,
            <br />
            <span className="text-[#CFF6FF]">Your Rules.</span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-lg md:text-xl text-[#E9FBFF]/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Convert SOL & ETH into virtual cards instantly. No KYC required. 
            Self-custody until the moment you spend. This is financial freedom.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="bg-[#CFF6FF] text-black hover:bg-[#CFF6FF]/90 font-semibold px-8 py-6 text-lg rounded-xl shadow-lg shadow-[#CFF6FF]/25">
                Create Free Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="border-white/20 text-[#E9FBFF] hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
                See How It Works
              </Button>
            </a>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "0%", label: "Card Fees" },
              { value: "<60s", label: "Card Creation" },
              { value: "100%", label: "Self-Custody" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#CFF6FF]">{stat.value}</div>
                <div className="text-sm text-[#E9FBFF]/50 mt-1">{stat.label}</div>
              </div>
            ))}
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
                className="bg-gradient-to-br from-black to-[#111] rounded-2xl p-4 sm:p-6 border border-[#CFF6FF]/30 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Wallet className="w-4 sm:w-5 h-4 sm:h-5 text-[#CFF6FF] flex-shrink-0" />
                    <span className="text-[#E9FBFF]/60 text-xs sm:text-sm truncate">SOL Wallet</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#CFF6FF] bg-[#CFF6FF]/10 px-2 py-1 rounded-full whitespace-nowrap flex-shrink-0">Active</div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#E9FBFF] mb-1">2.847 SOL</div>
                <div className="text-xs sm:text-sm text-[#E9FBFF]/40">≈ $403.21</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="bg-gradient-to-br from-black to-[#111] rounded-2xl p-4 sm:p-6 border border-white/10 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CreditCard className="w-4 sm:w-5 h-4 sm:h-5 text-[#CFF6FF] flex-shrink-0" />
                    <span className="text-[#E9FBFF]/60 text-xs sm:text-sm truncate">Virtual Card</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#E9FBFF]/40 flex-shrink-0">VISA</div>
                </div>
                <div className="text-base sm:text-lg font-mono text-[#E9FBFF]/80 mb-1">•••• 4242</div>
                <div className="text-xs sm:text-sm text-[#E9FBFF]/40">Ready to spend</div>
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
      icon: <Shield className="w-6 h-6" />,
      title: "Zero-Knowledge Privacy",
      description: "Your identity stays yours. We use ZK proofs so your transactions can't be traced back to you.",
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "True Self-Custody",
      description: "Your crypto stays in your wallet until you spend. No third-party holding your funds.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Card Creation",
      description: "Generate virtual Visa or Mastercard in under 60 seconds. Use it anywhere cards are accepted.",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Military-Grade Security",
      description: "AES-256 encryption protects your wallets. Your private keys are encrypted at rest.",
    },
    {
      icon: <GlobeIcon className="w-6 h-6" />,
      title: "Global Acceptance",
      description: "Shop online worldwide. Your virtual card works anywhere Visa and Mastercard are accepted.",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Real-Time Conversion",
      description: "Live exchange rates with minimal spread. Convert only what you need, when you need it.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0B1630]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#CFF6FF]/10 rounded-full px-4 py-2 mb-6">
            <Layers className="w-4 h-4 text-[#CFF6FF]" />
            <span className="text-[#CFF6FF] text-sm font-medium">Built Different</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E9FBFF] mb-4">
            Why GhostTap?
          </h2>
          <p className="text-lg text-[#E9FBFF]/50 max-w-2xl mx-auto">
            We reimagined crypto payments from the ground up. No compromises on privacy or control.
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
              className="group p-6 bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-2xl border border-white/5 hover:border-[#CFF6FF]/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#CFF6FF]/10 rounded-xl flex items-center justify-center text-[#CFF6FF] mb-4 group-hover:bg-[#CFF6FF] group-hover:text-black transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-[#E9FBFF] mb-2">{feature.title}</h3>
              <p className="text-[#E9FBFF]/50 leading-relaxed">{feature.description}</p>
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
      title: "Create Your ZK Identity",
      description: "Sign up with just a password. No email, no phone, no personal info. Your ZK ID is your anonymous passport.",
      icon: <Fingerprint className="w-8 h-8" />,
    },
    {
      step: "02",
      title: "Fund Your Wallet",
      description: "Send SOL or ETH to your personal GhostTap wallet. You control the keys. We just provide the interface.",
      icon: <Wallet className="w-8 h-8" />,
    },
    {
      step: "03",
      title: "Generate Virtual Cards",
      description: "Create Visa or Mastercard instantly. Link them to your crypto balance and start spending.",
      icon: <CreditCard className="w-8 h-8" />,
    },
    {
      step: "04",
      title: "Spend Anywhere",
      description: "Use your virtual card for online purchases globally. Crypto is converted only when you pay.",
      icon: <GlobeIcon className="w-8 h-8" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0B1630]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#CFF6FF]/10 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-[#CFF6FF]" />
            <span className="text-[#CFF6FF] text-sm font-medium">Simple Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E9FBFF] mb-4">
            4 Steps to Freedom
          </h2>
          <p className="text-lg text-[#E9FBFF]/50 max-w-2xl mx-auto">
            From signup to spending in minutes. No bureaucracy, no waiting.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#CFF6FF]/20 to-transparent -translate-y-1/2" />
          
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
                <div className="bg-gradient-to-br from-[#111] to-black rounded-2xl p-6 border border-white/5 hover:border-[#CFF6FF]/20 transition-all h-full">
                  <div className="text-6xl font-bold text-[#CFF6FF]/10 absolute top-4 right-4">{step.step}</div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-[#CFF6FF] rounded-xl flex items-center justify-center text-black mb-4">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-[#E9FBFF] mb-2">{step.title}</h3>
                    <p className="text-[#E9FBFF]/50 text-sm leading-relaxed">{step.description}</p>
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
      name: "Starter",
      price: "Free",
      description: "Perfect for trying out GhostTap",
      features: [
        "1 Virtual Card",
        "1 Crypto Wallet",
        "$500/month limit",
        "Basic support",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$9.99",
      period: "/month",
      description: "For serious crypto spenders",
      features: [
        "Unlimited Cards",
        "All Crypto Wallets",
        "$10,000/month limit",
        "Priority support",
        "Advanced analytics",
      ],
      cta: "Upgrade to Pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For businesses & high volume",
      features: [
        "Everything in Pro",
        "Unlimited limits",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-[#0B1630]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#CFF6FF]/10 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-[#CFF6FF]" />
            <span className="text-[#CFF6FF] text-sm font-medium">Simple Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E9FBFF] mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-[#E9FBFF]/50 max-w-2xl mx-auto">
            Start free, upgrade when you need more power.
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
                  ? "bg-gradient-to-br from-[#CFF6FF]/10 to-transparent border-[#CFF6FF]/30"
                  : "bg-[#0F2A44] border-white/5"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CFF6FF] text-black text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-[#E9FBFF] mb-2">{tier.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-[#CFF6FF]">{tier.price}</span>
                  {tier.period && <span className="text-[#E9FBFF]/40">{tier.period}</span>}
                </div>
                <p className="text-[#E9FBFF]/50 text-sm mt-2">{tier.description}</p>
              </div>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#E9FBFF]/70">
                    <Check className="w-4 h-4 text-[#CFF6FF]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <Button
                  className={`w-full ${
                    tier.popular
                      ? "bg-[#CFF6FF] text-black hover:bg-[#A8E6FF]"
                      : "bg-white/5 text-[#E9FBFF] hover:bg-white/10 border border-white/10"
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
      q: "Do I need to verify my identity?",
      a: "No. GhostTap uses zero-knowledge proofs for verification. You only need a password to create an account. No email, phone, or personal documents required.",
    },
    {
      q: "Which cryptocurrencies are supported?",
      a: "We currently support Solana (SOL) and Ethereum (ETH). More chains coming soon.",
    },
    {
      q: "How do virtual cards work?",
      a: "Virtual cards are digital payment cards linked to your crypto balance. When you make a purchase, we convert the exact amount from your wallet at current market rates.",
    },
    {
      q: "Are my funds safe?",
      a: "Yes. Your private keys are encrypted with AES-256 and stored securely. You maintain full custody of your crypto until you spend it.",
    },
    {
      q: "What are the fees?",
      a: "Card creation is free. We charge a small conversion fee (1-2%) when you make purchases. No monthly fees for the Starter plan.",
    },
    {
      q: "Can I use my card internationally?",
      a: "Absolutely. GhostTap virtual cards work anywhere Visa and Mastercard are accepted online, worldwide.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#0B1630]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#E9FBFF] mb-4">
            Questions?
          </h2>
          <p className="text-lg text-[#E9FBFF]/50">
            Everything you need to know about GhostTap.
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
                className="bg-[#0F2A44] border border-white/5 rounded-xl px-6 data-[state=open]:border-[#CFF6FF]/20"
              >
                <AccordionTrigger className="text-[#E9FBFF] hover:text-[#CFF6FF] text-left py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#E9FBFF]/60 pb-5">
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
    <section className="py-24 bg-[#0B1630]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[#CFF6FF]/20 via-[#CFF6FF]/5 to-transparent rounded-3xl p-12 text-center border border-[#CFF6FF]/20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNEN0ZFNTEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#E9FBFF] mb-4">
              Ready to Go Private?
            </h2>
            <p className="text-lg text-[#E9FBFF]/60 mb-8 max-w-xl mx-auto">
              Join thousands of users who've taken back control of their crypto spending.
            </p>
            <Link href="/signup">
              <Button size="lg" className="bg-[#CFF6FF] text-black hover:bg-[#CFF6FF]/90 font-semibold px-8 sm:px-10 py-5 sm:py-6 text-base sm:text-lg rounded-xl w-auto max-w-xs sm:max-w-none">
                Create Your Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const newsletterSchema = z.object({ email: z.string().email() });
  const form = useForm({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      const res = await apiRequest("POST", "/api/newsletter", data);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "You're on the list!" });
      form.reset();
    },
    onError: () => {
      toast({ title: "Something went wrong", variant: "destructive" });
    },
  });

  return (
    <footer className="py-16 bg-[#0B1630] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={swyftpayLogo} alt="GhostTap" className="w-8 h-8" />
              <span className="text-xl font-bold text-[#CFF6FF]">GhostTap</span>
            </div>
            <p className="text-[#E9FBFF]/50 mb-6 max-w-sm">
              The privacy-first way to spend crypto anywhere. Self-custody meets real-world payments.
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
                          {...field}
                          placeholder="Enter your email"
                          className="bg-white/5 border-white/10 text-[#E9FBFF] placeholder:text-[#E9FBFF]/30"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="bg-[#CFF6FF] text-black hover:bg-[#CFF6FF]/90">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </Form>
          </div>

          <div>
            <h4 className="text-[#E9FBFF] font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "Security", "Roadmap"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#E9FBFF]/50 hover:text-[#CFF6FF] text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#E9FBFF] font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#E9FBFF]/50 hover:text-[#CFF6FF] text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <div className="text-[#E9FBFF]/40 text-sm">
            © 2026 GhostTap. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://x.com/GhostTapApp" target="_blank" rel="noopener noreferrer" className="text-[#E9FBFF]/40 hover:text-[#CFF6FF] transition-colors">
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
    <div className="min-h-screen bg-[#0B1630]">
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
