import { motion, useScroll, useTransform } from "framer-motion";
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
  Trash2,
  Globe as GlobeIcon,
  CreditCard,
  ArrowRight,
  Menu,
  X,
  Fingerprint,
  FileCheck,
  RefreshCw,
  Repeat,
  Timer,
  Plus,
  Wallet,
  Zap,
  CircleDollarSign,
  KeyRound,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import heroImage from "@assets/stock_images/cityscape_aerial_vie_62a8b75c.jpg";
import nomadPayLogo from "@assets/Frame_1171275052_1767158590838.png";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.log('WebGL Error caught:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GlobeFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#8F37FF]/5 to-[#8F37FF]/10 rounded-xl">
      <div className="text-center">
        <GlobeIcon className="w-24 h-24 text-[#8F37FF]/30 mx-auto mb-4" />
        <p className="text-muted-foreground text-sm">Global Coverage</p>
      </div>
    </div>
  );
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.8;
      setIsScrolled(scrollY > heroHeight);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white border-b border-border shadow-sm" 
          : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <img 
              src={nomadPayLogo} 
              alt="NomadPay" 
              className="w-8 h-8 rounded-full"
            />
            <span className={`text-lg font-semibold transition-colors ${
              isScrolled ? "text-foreground" : "text-white"
            }`}>NomadPay</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-features">Features</a>
            <a href="#how-it-works" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-how-it-works">How It Works</a>
            <a href="#pricing" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-pricing">Pricing</a>
            <a href="#faq" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-faq">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button 
                size="sm" 
                variant="ghost"
                className={isScrolled 
                  ? "text-foreground" 
                  : "text-white hover:bg-white/10"
                } 
                data-testid="button-login"
              >
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button 
                size="sm" 
                className={isScrolled 
                  ? "bg-[#8F37FF] text-white hover:bg-[#8F37FF]/90" 
                  : "bg-white text-black hover:bg-white/90"
                } 
                data-testid="button-get-started"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className={`md:hidden ${isScrolled ? "" : "text-white hover:bg-white/10"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden pb-6 pt-4 rounded-md mt-2 ${
              isScrolled ? "bg-white border border-border" : "bg-black/80 backdrop-blur-lg"
            }`}
          >
            <div className="flex flex-col gap-4 px-4">
              <a href="#features" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-features-mobile">Features</a>
              <a href="#how-it-works" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-how-it-works-mobile">How It Works</a>
              <a href="#pricing" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-pricing-mobile">Pricing</a>
              <a href="#faq" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-faq-mobile">FAQ</a>
              <div className="flex flex-col gap-2 mt-2">
                <Link href="/signup">
                  <Button className={`w-full ${isScrolled ? "bg-[#8F37FF] text-white" : "bg-white text-black"}`} data-testid="button-get-started-mobile">Get Started</Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" className="w-full" data-testid="button-login-mobile">Login</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}

function AnimatedLine({ start, end, delay }: { start: [number, number, number]; end: [number, number, number]; delay: number }) {
  const lineRef = useRef<THREE.Line>(null);
  
  useFrame(({ clock }) => {
    if (lineRef.current) {
      const t = (clock.getElapsedTime() + delay) % 8;
      const opacity = Math.sin((t / 8) * Math.PI) * 0.4;
      (lineRef.current.material as THREE.LineBasicMaterial).opacity = Math.max(0, opacity);
    }
  });

  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];

  return (
    <Line
      ref={lineRef}
      points={points}
      color="#ffffff"
      lineWidth={0.5}
      transparent
      opacity={0.2}
    />
  );
}

function MovingGridLines() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.1) * 0.02;
    }
  });

  const horizontalLines = [];
  const verticalLines = [];
  
  for (let i = -8; i <= 8; i++) {
    horizontalLines.push({
      start: [-12, i * 0.8, 0] as [number, number, number],
      end: [12, i * 0.8, 0] as [number, number, number],
      delay: Math.abs(i) * 0.3,
    });
  }
  
  for (let i = -15; i <= 15; i++) {
    verticalLines.push({
      start: [i * 0.8, -8, 0] as [number, number, number],
      end: [i * 0.8, 8, 0] as [number, number, number],
      delay: Math.abs(i) * 0.2,
    });
  }

  return (
    <group ref={groupRef}>
      {horizontalLines.map((line, i) => (
        <AnimatedLine key={`h-${i}`} {...line} />
      ))}
      {verticalLines.map((line, i) => (
        <AnimatedLine key={`v-${i}`} {...line} />
      ))}
    </group>
  );
}

function MovingLinesBackground() {
  return (
    <div className="absolute inset-0">
      <WebGLErrorBoundary fallback={<div className="absolute inset-0 bg-[#8F37FF]" />}>
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50 }}
          style={{ background: "transparent" }}
        >
          <MovingGridLines />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#8F37FF] overflow-hidden">
      <MovingLinesBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6 text-white"
          >
            Instant. Private.
            <br />
            Non-custodial.
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Convert crypto into instantly-issued virtual cards. No KYC for standard limits. Your keys, your funds, until issuance.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto text-base px-8 bg-white text-black hover:bg-white/90" data-testid="button-hero-cta">
                Create Your Card
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 border-white/30 text-white hover:bg-white/10" data-testid="button-hero-secondary">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-muted-foreground mb-4">About</p>
            <FeatureGrid />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:pt-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight" data-testid="text-about-headline">
              NomadPay is a non-custodial crypto→card service with ZK privacy guarantees.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Using on-chain locking, instant fiat conversion via liquidity partners, and zero-knowledge proofs, NomadPay provides sovereign spending: you keep custody of keys until issuance, then obtain a tokenized virtual card for global spending in under 60 seconds.
            </p>
            
            <SmallIconRow />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeatureGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const blocks = [
    { size: "col-span-2 row-span-2", bg: "bg-[#8F37FF]", content: <Zap className="w-12 h-12 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8F37FF]/80", content: <Shield className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8F37FF]/60", content: <Lock className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8F37FF]/70", content: <CreditCard className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8F37FF]/50", content: <Fingerprint className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8F37FF]/40", content: <RefreshCw className="w-8 h-8 text-white" /> },
  ];

  return (
    <div ref={containerRef} className="grid grid-cols-3 gap-1">
      {blocks.map((block, index) => {
        const start = index * 0.08;
        const end = start + 0.15;
        
        return (
          <ScrollBlock
            key={index}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
            className={`${block.size} ${block.bg} aspect-square flex items-center justify-center`}
            testId={`block-feature-${index}`}
          >
            {block.content}
          </ScrollBlock>
        );
      })}
    </div>
  );
}

function ScrollBlock({ 
  scrollYProgress, 
  start, 
  end, 
  className, 
  children, 
  testId 
}: { 
  scrollYProgress: any; 
  start: number; 
  end: number; 
  className: string; 
  children: React.ReactNode; 
  testId: string;
}) {
  const opacity = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0.8, 1, 1, 0.8]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className={className}
      data-testid={testId}
    >
      {children}
    </motion.div>
  );
}

function SmallIconRow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const icons = [
    { bg: "bg-[#8F37FF]", icon: <Zap className="w-6 h-6 text-white" /> },
    { bg: "bg-[#8F37FF]/80", icon: <Shield className="w-6 h-6 text-white" /> },
    { bg: "bg-[#8F37FF]/60", icon: <Lock className="w-6 h-6 text-white" /> },
    { bg: "bg-[#8F37FF]/70", icon: <Fingerprint className="w-6 h-6 text-white" /> },
    { bg: "bg-[#8F37FF]/50", icon: <CreditCard className="w-6 h-6 text-white" /> },
  ];

  return (
    <div ref={containerRef} className="grid grid-cols-5 gap-2">
      {icons.map((item, index) => {
        const start = index * 0.1;
        const end = start + 0.2;
        
        return (
          <ScrollBlock
            key={index}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
            className={`aspect-square ${item.bg} flex items-center justify-center`}
            testId={`icon-feature-${index}`}
          >
            {item.icon}
          </ScrollBlock>
        );
      })}
    </div>
  );
}

function FeaturesDetailSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const features = [
    {
      icon: Zap,
      title: "Instant Issuance",
      description: "Get your virtual card in under 60 seconds. Send crypto, receive card details instantly in an encrypted session.",
      color: "bg-[#8F37FF]",
    },
    {
      icon: Shield,
      title: "Zero-Knowledge Proofs",
      description: "ZK-based proofs verify your funds are locked on-chain without revealing wallet addresses or identity. Auditable and open source.",
      color: "bg-[#8F37FF]/90",
    },
    {
      icon: Lock,
      title: "Non-Custodial",
      description: "Funds remain in smart contract escrow under your control until issuance. We never hold your private keys.",
      color: "bg-[#8F37FF]/80",
    },
    {
      icon: Fingerprint,
      title: "Selective Disclosure",
      description: "Prove only what's needed: 'over 18', 'country resident', or 'passed verification' without sharing full documents.",
      color: "bg-[#8F37FF]/70",
    },
    {
      icon: CreditCard,
      title: "Apple/Google Pay",
      description: "Add your virtual card to mobile wallets instantly. Tokenized for broad merchant acceptance worldwide.",
      color: "bg-[#8F37FF]/60",
    },
    {
      icon: RefreshCw,
      title: "Fail-Safe Refunds",
      description: "If issuance fails due to any check, automatic refund workflows trigger immediately. Your funds are always safe.",
      color: "bg-[#8F37FF]/50",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm text-muted-foreground mb-4">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Everything you need for
            <br />
            private spending
          </h2>
        </motion.div>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const start = 0.1 + index * 0.06;
            const end = start + 0.12;
            
            return (
              <FeatureCard
                key={index}
                scrollYProgress={scrollYProgress}
                start={start}
                end={end}
                feature={feature}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ 
  scrollYProgress, 
  start, 
  end, 
  feature, 
  index 
}: { 
  scrollYProgress: any; 
  start: number; 
  end: number; 
  feature: { icon: any; title: string; description: string; color: string }; 
  index: number;
}) {
  const opacity = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [start, end], [30, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="group"
      data-testid={`card-feature-${index}`}
    >
      <div className={`w-12 h-12 ${feature.color} flex items-center justify-center mb-4`}>
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold mb-2" data-testid={`text-feature-title-${index}`}>
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-feature-desc-${index}`}>
        {feature.description}
      </p>
    </motion.div>
  );
}

function StatsSection() {
  const stats = [
    { icon: Zap, value: "<60s", label: "Card issuance time" },
    { icon: GlobeIcon, value: "180+", label: "Countries supported" },
    { icon: Shield, value: "$500", label: "No-KYC limit" },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-sm text-muted-foreground mb-4">How It Works</p>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Simple 5-step flow</h3>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-[#8F37FF] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                <div>
                  <p className="font-medium">Choose amount & currency</p>
                  <p className="text-sm text-muted-foreground">$5–$10,000 range. No KYC up to $500.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-[#8F37FF] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                <div>
                  <p className="font-medium">Select payment method</p>
                  <p className="text-sm text-muted-foreground">SOL, ETH, USDC or multi-chain options.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-[#8F37FF] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                <div>
                  <p className="font-medium">Send to smart contract</p>
                  <p className="text-sm text-muted-foreground">Funds locked in escrow, proof-ready event emitted.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-[#8F37FF] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</div>
                <div>
                  <p className="font-medium">ZK proof + fiat conversion</p>
                  <p className="text-sm text-muted-foreground">Liquidity partner settles fiat without revealing identity.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-[#8F37FF]/80 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">5</div>
                <div>
                  <p className="font-medium">Card delivered instantly</p>
                  <p className="text-sm text-muted-foreground">Encrypted session with option to add to Apple/Google Pay.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  data-testid={`stat-${index}`}
                >
                  <div className="w-10 h-10 border border-border flex items-center justify-center mb-3">
                    <stat.icon className="w-5 h-5 text-foreground" strokeWidth={2.5} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold mb-1" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-1 h-full min-h-[300px]">
              <div className="bg-[#8F37FF]/10 col-span-2 row-span-2 flex flex-col items-center justify-center p-4 rounded-lg">
                <span className="text-5xl md:text-6xl font-bold text-[#8F37FF]">&lt;60s</span>
                <span className="text-sm text-muted-foreground mt-2">Instant issuance</span>
              </div>
              <div className="bg-[#8F37FF] row-span-3 flex items-center justify-center rounded-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="bg-[#8F37FF] col-span-2 flex items-center justify-center py-6 rounded-lg">
                <span className="text-white text-lg font-medium">Non-custodial flow</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const tiers = [
    {
      name: "Free Privacy Card",
      subtitle: "No KYC required",
      description: "Single issuance, non-reloadable. Perfect for trying out NomadPay instantly.",
      singleCardLimit: "Up to $500",
      monthlyCap: "$500",
      fee: "0.75%",
      feeExtra: "+ $1",
      features: [
        { text: "Single-card limit: Up to $500", included: true },
        { text: "No KYC required", included: true },
        { text: "Non-reloadable card", included: true },
        { text: "Short TTL (24h option)", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Priority support", included: false },
      ],
      highlighted: false,
      badge: null,
    },
    {
      name: "Pro Card",
      subtitle: "Light KYC",
      description: "Higher limits with selective disclosure. Repeatable issuance with optional account.",
      singleCardLimit: "Up to $5,000",
      monthlyCap: "$25,000",
      fee: "0.40%",
      feeExtra: "+ $2",
      features: [
        { text: "Single-card limit: Up to $5,000", included: true },
        { text: "Light KYC (selective disclosure)", included: true },
        { text: "Repeatable issuance", included: true },
        { text: "30-day card validity", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Priority support", included: true },
      ],
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Business",
      subtitle: "Full KYC",
      description: "High volume with full issuer onboarding. Reloadable virtual cards for enterprises.",
      singleCardLimit: "Custom",
      monthlyCap: "Custom",
      fee: "Volume",
      feeExtra: "pricing",
      features: [
        { text: "Custom high limits", included: true },
        { text: "Full KYC onboarding", included: true },
        { text: "Reloadable virtual cards", included: true },
        { text: "Bulk issuance API", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Dedicated account manager", included: true },
      ],
      highlighted: false,
      badge: null,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-xl border ${tier.highlighted ? "bg-[#8F37FF] text-white ring-2 ring-[#8F37FF] ring-offset-4" : "bg-white border-gray-200"}`}
              data-testid={`card-pricing-${tier.name.toLowerCase()}`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#8F37FF] text-white text-xs font-semibold px-4 py-1 rounded-full">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2" data-testid={`text-pricing-name-${tier.name.toLowerCase()}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-4 ${tier.highlighted ? "text-white/80" : "text-muted-foreground"}`}>
                  {tier.subtitle}
                </p>
                <p className={`text-sm ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                  {tier.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold" data-testid={`text-pricing-fee-${tier.name.toLowerCase()}`}>
                    {tier.fee}
                  </span>
                  <span className={`text-lg ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                    {tier.feeExtra}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                  per card issuance
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      feature.included 
                        ? tier.highlighted ? "bg-white/20" : "bg-[#8F37FF]/10"
                        : "bg-gray-200"
                    }`}>
                      {feature.included ? (
                        <svg className={`w-3 h-3 ${tier.highlighted ? "text-white" : "text-[#8F37FF]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${
                      feature.included 
                        ? tier.highlighted ? "text-white" : "text-foreground"
                        : "text-muted-foreground line-through"
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                size="lg"
                className={`w-full ${tier.highlighted ? "bg-white text-[#8F37FF] hover:bg-white/90" : "bg-[#8F37FF] text-white hover:bg-[#8F37FF]/90"}`}
                data-testid={`button-pricing-${tier.name.toLowerCase()}`}
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="bg-white p-6 rounded-md inline-block">
            <p className="text-sm text-muted-foreground mb-2">
              <span className="font-semibold text-foreground">Example calculation:</span>
            </p>
            <p className="text-lg">
              Create a $100 Free Privacy Card: $100 x 0.75% + $1 = <span className="font-bold text-[#8F37FF]">$1.75 total</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RotatingGlobe() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  const latLongToVector3 = (lat: number, lon: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  };

  const generateLatitudeLines = () => {
    const lines = [];
    for (let lat = -75; lat <= 75; lat += 15) {
      const points = [];
      for (let lon = 0; lon <= 360; lon += 3) {
        points.push(latLongToVector3(lat, lon, 1.001));
      }
      lines.push(points);
    }
    return lines;
  };

  const generateLongitudeLines = () => {
    const lines = [];
    for (let lon = 0; lon < 360; lon += 15) {
      const points = [];
      for (let lat = -90; lat <= 90; lat += 3) {
        points.push(latLongToVector3(lat, lon, 1.001));
      }
      lines.push(points);
    }
    return lines;
  };

  const generateContinent = (coords: number[][]) => {
    return coords.map(([lat, lon]) => latLongToVector3(lat, lon, 1.002));
  };

  const northAmerica = generateContinent([
    [70, -170], [72, -140], [70, -100], [60, -95], [55, -80], [45, -75],
    [40, -70], [30, -80], [25, -80], [20, -100], [15, -90], [20, -105],
    [25, -110], [30, -115], [35, -120], [45, -125], [50, -130], [60, -140],
    [65, -165], [70, -170]
  ]);

  const europe = generateContinent([
    [70, -10], [72, 25], [70, 40], [60, 30], [55, 20], [50, 5],
    [45, 0], [40, -10], [35, -10], [40, 5], [45, 10], [50, 15],
    [55, 10], [60, 5], [65, 0], [70, -10]
  ]);

  const africa = generateContinent([
    [35, -10], [30, 30], [10, 50], [-5, 40], [-35, 20], [-35, 15],
    [-20, 10], [-5, 5], [5, -5], [15, -15], [25, -15], [35, -10]
  ]);

  const asia = generateContinent([
    [70, 40], [75, 100], [70, 170], [50, 140], [35, 135], [20, 120],
    [10, 105], [5, 95], [20, 75], [30, 70], [40, 50], [50, 40],
    [60, 30], [70, 40]
  ]);

  const australia = generateContinent([
    [-10, 140], [-15, 150], [-25, 153], [-35, 150], [-38, 145],
    [-35, 135], [-30, 115], [-20, 115], [-12, 130], [-10, 140]
  ]);

  const southAmerica = generateContinent([
    [10, -75], [5, -55], [-5, -35], [-20, -40], [-35, -55], [-55, -70],
    [-50, -75], [-40, -73], [-30, -70], [-20, -70], [-5, -80], [5, -80], [10, -75]
  ]);

  const markerPositions = [
    { lat: 50, lon: -5, color: "#8F37FF" },
    { lat: 40, lon: 70, color: "#8F37FF" },
    { lat: 30, lon: 120, color: "#8F37FF" },
    { lat: 60, lon: 140, color: "#8F37FF" },
    { lat: -30, lon: -50, color: "#8F37FF" },
  ];

  return (
    <group ref={groupRef}>
      <Sphere args={[1, 64, 64]}>
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.3}
        />
      </Sphere>

      {generateLatitudeLines().map((points, i) => (
        <Line
          key={`lat-${i}`}
          points={points}
          color="#d0d0d0"
          lineWidth={0.8}
        />
      ))}

      {generateLongitudeLines().map((points, i) => (
        <Line
          key={`lon-${i}`}
          points={points}
          color="#d0d0d0"
          lineWidth={0.8}
        />
      ))}

      <Line points={northAmerica} color="#c8c8c8" lineWidth={1} />
      <Line points={europe} color="#c8c8c8" lineWidth={1} />
      <Line points={africa} color="#c8c8c8" lineWidth={1} />
      <Line points={asia} color="#c8c8c8" lineWidth={1} />
      <Line points={australia} color="#c8c8c8" lineWidth={1} />
      <Line points={southAmerica} color="#c8c8c8" lineWidth={1} />

      {markerPositions.map((marker, i) => {
        const pos = latLongToVector3(marker.lat, marker.lon, 1.02);
        return (
          <group key={i} position={pos}>
            <mesh>
              <boxGeometry args={[0.06, 0.06, 0.01]} />
              <meshBasicMaterial color={marker.color} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function PrivacySection() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const privacyFeatures = [
    {
      id: "instant-issuance",
      name: "Instant Issuance (<60s)",
      description: "Card delivered in under 60 seconds. Choose amount, send crypto to smart contract, receive encrypted card details instantly. Add to Apple/Google Pay immediately.",
      icons: [
        { icon: Zap, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: CreditCard, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Timer, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Smartphone, color: "#8F37FF", bg: "#F3E8FF" },
      ],
    },
    {
      id: "zero-knowledge",
      name: "Zero-Knowledge Proofs",
      description: "ZK circuits prove your funds are locked on-chain without revealing wallet addresses or identity. Our ZK protocols are auditable and open source for full transparency.",
      icons: [
        { icon: ShieldCheck, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Lock, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Shield, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: FileCheck, color: "#8F37FF", bg: "#F3E8FF" },
      ],
    },
    {
      id: "non-custodial",
      name: "Non-Custodial Smart Contract",
      description: "Funds locked in smart contract escrow until issuance. We never hold your private keys. Automatic refunds trigger if issuance fails. Your keys, your funds, always.",
      icons: [
        { icon: Wallet, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: KeyRound, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: RefreshCw, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Lock, color: "#8F37FF", bg: "#F3E8FF" },
      ],
    },
  ];

  const activePrivacy = privacyFeatures.find((f) => f.id === activeFeature);

  return (
    <section id="privacy" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-muted-foreground mb-4">Core Technology</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Sovereign<br />
              <span className="text-[#8F37FF]">Spending.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Keep custody of keys until issuance, then obtain a tokenized virtual card for global spending in minutes. Click to explore how it works.
            </p>
            
            <div className="space-y-3 mb-8">
              {privacyFeatures.map((feature) => (
                <button
                  key={feature.id}
                  className={`w-full text-left p-4 rounded-md border transition-all duration-200 ${
                    activeFeature === feature.id
                      ? "bg-[#8F37FF] text-white border-[#8F37FF]"
                      : "bg-white border-border hover:border-[#8F37FF]/50"
                  }`}
                  onClick={() => setActiveFeature(activeFeature === feature.id ? null : feature.id)}
                  data-testid={`button-feature-${feature.id}`}
                >
                  <div className="flex items-center gap-3">
                    <Plus className={`w-5 h-5 transition-transform ${activeFeature === feature.id ? "rotate-45" : ""}`} />
                    <span className="font-medium">{feature.name}</span>
                  </div>
                </button>
              ))}
            </div>

            {activePrivacy && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-md border border-border"
              >
                <p className="text-muted-foreground mb-4">{activePrivacy.description}</p>
                <div className="grid grid-cols-4 gap-2">
                  {activePrivacy.icons.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={idx}
                        className="aspect-square flex items-center justify-center rounded-md"
                        style={{ backgroundColor: item.bg }}
                        data-testid={`icon-privacy-${activePrivacy.id}-${idx}`}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: item.color }} strokeWidth={2} />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[350px] md:h-[500px] flex items-center justify-center"
          >
            <div className="w-full h-full" data-testid="globe-canvas">
              <WebGLErrorBoundary fallback={<GlobeFallback />}>
                <Canvas
                  camera={{ position: [0, 0, 3], fov: 45 }}
                  style={{ background: "transparent" }}
                >
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={0.8} />
                  <directionalLight position={[-5, -5, -5]} intensity={0.3} />
                  <RotatingGlobe />
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate={false}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={(2 * Math.PI) / 3}
                  />
                </Canvas>
              </WebGLErrorBoundary>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: "How fast can I get a card?",
      answer: "Instant issuance in under 60 seconds. Choose your amount, send crypto to our smart contract, and receive your virtual card details in an encrypted session. Add to Apple/Google Pay immediately.",
    },
    {
      question: "Is NomadPay truly non-custodial?",
      answer: "Yes. Funds remain locked in a smart contract escrow under your control until the moment of issuance. We never hold your private keys or take long-term custody. Automatic refunds trigger if issuance fails.",
    },
    {
      question: "What are ZK proofs and how do they protect me?",
      answer: "Zero-knowledge proofs let us verify that required funds were locked on-chain without revealing your wallet address or identity. Our ZK circuits are auditable and open source. You get cryptographic privacy guarantees.",
    },
    {
      question: "What limits can I get without KYC?",
      answer: "Free Privacy Cards up to $500 require no KYC. For higher limits ($500-$5,000), we use light KYC with selective disclosure - you prove only what's needed without sharing full documents.",
    },
    {
      question: "Which cryptocurrencies are supported?",
      answer: "SOL, ETH, USDC and multi-chain options. No wallet connect required for low-value flows, but wallet signature is supported for advanced UX.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm text-muted-foreground mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="multiple" defaultValue={["item-0", "item-1", "item-2", "item-3", "item-4"]} className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border bg-white px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5" data-testid={`accordion-faq-${index}`}>
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

function CTASection() {
  const { toast } = useToast();
  
  const form = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: NewsletterFormData) => {
      return apiRequest("POST", "/api/newsletter", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been added to our early access list.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: NewsletterFormData) {
    subscribeMutation.mutate(data);
  }

  return (
    <section className="py-20 md:py-32 bg-[#8F37FF]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block">
            <div className="grid grid-cols-4 gap-1 h-64">
              <div className="bg-white/20 col-span-2 row-span-2 rounded-lg"></div>
              <div className="bg-white/30 rounded-lg"></div>
              <div className="bg-white/10 border border-white/20 rounded-lg"></div>
              <div className="bg-white/40 rounded-lg"></div>
              <div className="bg-white/15 rounded-lg"></div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <p className="text-sm text-white/70 mb-4">Sovereign Spending</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Get early access to NomadPay
            </h2>
            <p className="text-white/80 mb-2">
              Be first to experience instant, non-custodial crypto-to-card issuance with ZK privacy.
            </p>
            <p className="text-white font-medium mb-6">
              No spam. No data sharing. Just updates on launch and product news.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="Enter your email"
                          className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white"
                          data-testid="input-newsletter-email"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="h-12 px-8 bg-white text-[#8F37FF] hover:bg-white/90"
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-submit"
                >
                  {subscribeMutation.isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </Form>

            <p className="text-xs text-white/50 mt-4">
              By submitting this form I have read and acknowledged the <a href="#" className="underline">Privacy Policy</a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = {
    Products: ["Free Privacy Card", "Pro Card", "Business API", "Documentation"],
    About: ["Company", "Careers", "Brand Kit"],
    Learn: ["How It Works", "ZK Proofs", "Blog", "FAQs"],
    Legal: ["Privacy Policy", "Terms of Use", "Cookie Settings"],
  };

  return (
    <footer className="pt-16 pb-8 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-4">
            <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-4">
              Instant. Private.<br />
              Non-custodial.
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">All systems operational</span>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="font-medium mb-4 text-sm text-foreground">{category}</h4>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link}>
                        <a 
                          href="#" 
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                          data-testid={`link-footer-${category.toLowerCase()}-${link.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="bg-[#8F37FF]/5 rounded-xl p-6 flex items-center justify-between border border-[#8F37FF]/10">
            <div className="flex items-center gap-3">
              <img 
                src={nomadPayLogo} 
                alt="NomadPay" 
                className="w-8 h-8 rounded-full"
              />
              <span className="font-medium">NomadPay</span>
            </div>
            <div className="w-24 h-16 bg-gradient-to-r from-[#8F37FF] to-[#6B21A8] rounded-lg flex items-center justify-center">
              <CreditCard className="w-8 h-8 text-white/80" />
            </div>
          </div>
          
          <a 
            href="#" 
            className="bg-[#8F37FF]/5 rounded-xl p-6 flex items-center justify-between group hover:bg-[#8F37FF]/10 transition-colors border border-[#8F37FF]/10"
            data-testid="link-join-community"
          >
            <span className="font-medium">Join the community</span>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="bg-[#8F37FF]/5 rounded-xl p-4 mb-6 border border-[#8F37FF]/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">CA:</span>
              <code className="text-xs md:text-sm font-mono text-muted-foreground bg-white px-2 py-1 rounded">
                FhyX8bALTPyfkp1Ti3FQXA6VxggRE223yWY6P2KwtbBp
              </code>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText("FhyX8bALTPyfkp1Ti3FQXA6VxggRE223yWY6P2KwtbBp");
              }}
              className="text-xs bg-[#8F37FF] text-white px-3 py-1.5 rounded-lg hover:bg-[#7C2FE0] transition-colors"
            >
              Copy CA
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2026 NomadPay
          </p>
          <a 
            href="https://x.com/NomadPayFinance" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-twitter"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesDetailSection />
        <StatsSection />
        <PrivacySection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
