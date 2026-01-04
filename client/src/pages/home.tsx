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

function FloatingCard3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.1;
      meshRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 0, 0]}>
      <boxGeometry args={[1.6, 1, 0.05]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0.15} />
    </mesh>
  );
}

function HeroParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 100;
  
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.02;
      particlesRef.current.rotation.x = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.4} />
    </points>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8F37FF] via-[#7C2FE0] to-[#6B21A8] overflow-hidden">
      <MovingLinesBackground />
      
      <div className="absolute inset-0">
        <WebGLErrorBoundary fallback={<div />}>
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ background: "transparent" }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={0.8} />
            <FloatingCard3D />
            <HeroParticles />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-left"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Live on Solana & Ethereum</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-white"
            >
              Crypto to Card
              <br />
              <span className="text-white/60">in 60 Seconds</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-lg"
            >
              Non-custodial virtual cards with zero-knowledge privacy. No KYC up to $500. Your keys, your funds.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link href="/signup">
                <Button size="lg" className="text-base px-8 py-6 bg-white text-[#8F37FF] hover:bg-white/90 shadow-2xl shadow-white/20" data-testid="button-hero-cta">
                  Create Your Card
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="ghost" size="lg" className="text-base px-8 py-6 text-white hover:bg-white/10" data-testid="button-hero-secondary">
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-3xl font-bold text-white">$2M+</div>
                <div className="text-sm text-white/50">Volume Processed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">180+</div>
                <div className="text-sm text-white/50">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">&lt;60s</div>
                <div className="text-sm text-white/50">Issuance Time</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  rotateY: [0, 5, 0, -5, 0],
                  rotateX: [0, 2, 0, -2, 0],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-80 h-48 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-2xl"
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded" />
                  <div className="text-white/60 text-sm font-mono">VIRTUAL</div>
                </div>
                <div className="text-white/80 font-mono text-lg tracking-widest mb-4">
                  •••• •••• •••• 4242
                </div>
                <div className="flex justify-between">
                  <div>
                    <div className="text-white/40 text-xs">CARDHOLDER</div>
                    <div className="text-white/80 text-sm">NOMAD USER</div>
                  </div>
                  <div>
                    <div className="text-white/40 text-xs">EXPIRES</div>
                    <div className="text-white/80 text-sm">12/28</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 backdrop-blur rounded-xl border border-white/20 flex items-center justify-center"
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -left-4 w-12 h-12 bg-white/10 backdrop-blur rounded-lg border border-white/20 flex items-center justify-center"
              >
                <Shield className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="features" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#8F37FF]/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4"
            >
              Why NomadPay
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]" data-testid="text-about-headline">
              The Future of
              <br />
              <span className="text-[#8F37FF]">Private Spending</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Non-custodial crypto-to-card with zero-knowledge proofs. Keep your keys until issuance, then spend globally in under 60 seconds.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Shield, label: "ZK Privacy" },
                { icon: Lock, label: "Non-Custodial" },
                { icon: Zap, label: "Instant Issue" },
                { icon: GlobeIcon, label: "180+ Countries" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-[#8F37FF]/5 rounded-xl border border-[#8F37FF]/10 hover:border-[#8F37FF]/30 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#8F37FF] rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-3">
              {[
                { size: "col-span-2 row-span-2", icon: Zap, delay: 0 },
                { size: "col-span-1", icon: Shield, delay: 0.1 },
                { size: "col-span-1", icon: Lock, delay: 0.2 },
                { size: "col-span-1", icon: CreditCard, delay: 0.3 },
                { size: "col-span-1", icon: Fingerprint, delay: 0.4 },
                { size: "col-span-1", icon: RefreshCw, delay: 0.5 },
              ].map((block, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: block.delay, duration: 0.4 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className={`${block.size} aspect-square bg-gradient-to-br from-[#8F37FF] to-[#6B21A8] rounded-2xl flex items-center justify-center cursor-pointer shadow-xl shadow-[#8F37FF]/20`}
                >
                  <block.icon className={`${block.size.includes('row-span-2') ? 'w-16 h-16' : 'w-8 h-8'} text-white`} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesDetailSection() {
  const features = [
    {
      icon: Zap,
      title: "Instant Issuance",
      description: "Get your virtual card in under 60 seconds. Send crypto, receive card details instantly in an encrypted session.",
      gradient: "from-[#8F37FF] to-[#6B21A8]",
    },
    {
      icon: Shield,
      title: "Zero-Knowledge Proofs",
      description: "ZK-based proofs verify your funds are locked on-chain without revealing wallet addresses or identity.",
      gradient: "from-[#7C2FE0] to-[#5B21B6]",
    },
    {
      icon: Lock,
      title: "Non-Custodial",
      description: "Funds remain in smart contract escrow under your control until issuance. We never hold your private keys.",
      gradient: "from-[#6B21A8] to-[#4C1D95]",
    },
    {
      icon: Fingerprint,
      title: "Selective Disclosure",
      description: "Prove only what's needed: 'over 18', 'country resident', or 'passed verification' without sharing full documents.",
      gradient: "from-[#8F37FF] to-[#7C2FE0]",
    },
    {
      icon: CreditCard,
      title: "Apple/Google Pay",
      description: "Add your virtual card to mobile wallets instantly. Tokenized for broad merchant acceptance worldwide.",
      gradient: "from-[#7C2FE0] to-[#6B21A8]",
    },
    {
      icon: RefreshCw,
      title: "Fail-Safe Refunds",
      description: "If issuance fails due to any check, automatic refund workflows trigger immediately. Your funds are always safe.",
      gradient: "from-[#6B21A8] to-[#8F37FF]",
    },
  ];

  return (
    <section className="py-24 md:py-40 bg-gradient-to-b from-white to-[#8F37FF]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for privacy-conscious crypto users who want seamless spending without sacrificing control
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#8F37FF]/10 transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" data-testid={`text-feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${index}`}>
                {feature.description}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8F37FF] to-[#6B21A8] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const steps = [
    { num: 1, title: "Choose amount", desc: "$5–$10,000. No KYC up to $500." },
    { num: 2, title: "Select crypto", desc: "SOL, ETH, USDC supported." },
    { num: 3, title: "Lock in contract", desc: "Funds held in escrow securely." },
    { num: 4, title: "ZK verification", desc: "Privacy-preserving proof generated." },
    { num: 5, title: "Card delivered", desc: "Add to Apple/Google Pay instantly." },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-40 bg-[#8F37FF] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <WebGLErrorBoundary fallback={<div />}>
          <Canvas camera={{ position: [0, 0, 10], fov: 50 }} style={{ background: "transparent" }}>
            <MovingGridLines />
          </Canvas>
        </WebGLErrorBoundary>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-white/60 text-sm font-semibold uppercase tracking-wider mb-4">How It Works</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            5 Simple Steps
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            From crypto to card in under 60 seconds
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-colors h-full">
                <div className="w-10 h-10 bg-white text-[#8F37FF] rounded-full flex items-center justify-center text-lg font-bold mb-4">
                  {step.num}
                </div>
                <h4 className="text-white font-semibold mb-2">{step.title}</h4>
                <p className="text-white/60 text-sm">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-white/30" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: "<60s", label: "Issuance Time", icon: Zap },
            { value: "180+", label: "Countries", icon: GlobeIcon },
            { value: "$500", label: "No-KYC Limit", icon: Shield },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-2xl shadow-black/20"
              data-testid={`stat-${index}`}
            >
              <div className="w-16 h-16 bg-[#8F37FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-[#8F37FF]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#8F37FF] mb-2" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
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
      fee: "0.75%",
      feeExtra: "+ $1",
      features: [
        { text: "Up to $500 limit", included: true },
        { text: "No KYC required", included: true },
        { text: "Non-reloadable card", included: true },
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
      fee: "0.40%",
      feeExtra: "+ $2",
      features: [
        { text: "Up to $5,000 limit", included: true },
        { text: "Light KYC only", included: true },
        { text: "Repeatable issuance", included: true },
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
      fee: "Volume",
      feeExtra: "pricing",
      features: [
        { text: "Custom high limits", included: true },
        { text: "Full KYC onboarding", included: true },
        { text: "Reloadable cards", included: true },
        { text: "Bulk issuance API", included: true },
        { text: "Dedicated manager", included: true },
      ],
      highlighted: false,
      badge: null,
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#8F37FF]/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. Pay only when you create a card.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative rounded-3xl overflow-hidden ${
                tier.highlighted 
                  ? "bg-gradient-to-br from-[#8F37FF] to-[#6B21A8] text-white shadow-2xl shadow-[#8F37FF]/30 scale-105" 
                  : "bg-white border border-gray-200 hover:border-[#8F37FF]/30 hover:shadow-xl"
              }`}
              data-testid={`card-pricing-${tier.name.toLowerCase().replace(/\s/g, '-')}`}
            >
              {tier.badge && (
                <div className="absolute top-0 right-0 bg-white text-[#8F37FF] text-xs font-bold px-4 py-2 rounded-bl-xl">
                  {tier.badge}
                </div>
              )}

              <div className="p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2" data-testid={`text-pricing-name-${tier.name.toLowerCase().replace(/\s/g, '-')}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-sm mb-4 ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                    {tier.subtitle}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold" data-testid={`text-pricing-fee-${tier.name.toLowerCase().replace(/\s/g, '-')}`}>
                      {tier.fee}
                    </span>
                    <span className={`text-lg ${tier.highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                      {tier.feeExtra}
                    </span>
                  </div>
                  <p className={`text-sm mt-2 ${tier.highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                    per card issuance
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                        feature.included 
                          ? tier.highlighted ? "bg-white/20" : "bg-[#8F37FF]/10"
                          : "bg-gray-100"
                      }`}>
                        {feature.included ? (
                          <svg className={`w-3.5 h-3.5 ${tier.highlighted ? "text-white" : "text-[#8F37FF]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-3 h-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${
                        feature.included 
                          ? tier.highlighted ? "text-white" : "text-foreground"
                          : "text-muted-foreground"
                      }`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <Button 
                  size="lg"
                  className={`w-full py-6 rounded-xl ${tier.highlighted ? "bg-white text-[#8F37FF] hover:bg-white/90" : "bg-[#8F37FF] text-white hover:bg-[#7C2FE0]"}`}
                  data-testid={`button-pricing-${tier.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-[#8F37FF]/5 rounded-full px-6 py-3 border border-[#8F37FF]/10">
            <span className="text-muted-foreground">Example:</span>
            <span className="font-medium">$100 card = $100 × 0.75% + $1 = </span>
            <span className="font-bold text-[#8F37FF]">$1.75</span>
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
    <section id="faq" className="py-24 md:py-40 bg-gradient-to-b from-[#8F37FF]/5 to-white">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Got Questions?
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about NomadPay
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border-none bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <AccordionTrigger className="text-left hover:no-underline px-8 py-6 [&[data-state=open]>div]:bg-[#8F37FF] [&[data-state=open]>div]:text-white" data-testid={`accordion-faq-${index}`}>
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-[#8F37FF]/10 rounded-xl flex items-center justify-center text-[#8F37FF] font-bold flex-shrink-0 transition-colors">
                        {index + 1}
                      </div>
                      <span className="font-semibold text-lg">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground px-8 pb-6 pl-[4.5rem] leading-relaxed text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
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
    <section className="py-24 md:py-40 bg-gradient-to-br from-[#8F37FF] via-[#7C2FE0] to-[#6B21A8] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <WebGLErrorBoundary fallback={<div />}>
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ background: "transparent" }}>
            <HeroParticles />
          </Canvas>
        </WebGLErrorBoundary>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-3 gap-4">
              {[
                { delay: 0, y: 0 },
                { delay: 0.5, y: -10 },
                { delay: 1, y: 5 },
                { delay: 0.3, y: -5 },
                { delay: 0.8, y: 10 },
                { delay: 0.6, y: -8 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [item.y, -item.y, item.y] }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
                  className={`aspect-square rounded-2xl ${
                    i === 0 ? "col-span-2 row-span-2 bg-white/15" : 
                    i % 2 === 0 ? "bg-white/10" : "bg-white/20"
                  } backdrop-blur-sm border border-white/20 flex items-center justify-center`}
                >
                  {i === 0 && <CreditCard className="w-16 h-16 text-white/60" />}
                  {i === 1 && <Zap className="w-8 h-8 text-white/60" />}
                  {i === 2 && <Shield className="w-8 h-8 text-white/60" />}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="inline-block text-white/60 text-sm font-semibold uppercase tracking-wider mb-4">Join Waitlist</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Get Early Access
              <br />
              <span className="text-white/60">to NomadPay</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-md">
              Be first to experience instant, non-custodial crypto-to-card issuance with ZK privacy.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 mb-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="Enter your email"
                          className="h-14 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white rounded-xl text-base"
                          data-testid="input-newsletter-email"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="h-14 px-8 bg-white text-[#8F37FF] hover:bg-white/90 rounded-xl font-semibold"
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-submit"
                >
                  {subscribeMutation.isPending ? "Subscribing..." : "Get Access"}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </Form>

            <div className="flex items-center gap-6 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>No spam</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Privacy first</span>
              </div>
            </div>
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
    <footer className="pt-20 pb-8 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#8F37FF] to-[#6B21A8] rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">NomadPay</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Non-custodial crypto-to-card service with zero-knowledge privacy guarantees.
            </p>
            <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-4 py-2 rounded-full inline-flex">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>All systems operational</span>
            </div>
          </motion.div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links], catIndex) => (
                <motion.div 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1 }}
                >
                  <h4 className="font-semibold mb-4 text-sm text-foreground">{category}</h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link}>
                        <a 
                          href="#" 
                          className="text-sm text-muted-foreground hover:text-[#8F37FF] transition-colors"
                          data-testid={`link-footer-${category.toLowerCase()}-${link.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
        >
          <div className="bg-gradient-to-r from-[#8F37FF]/10 to-[#6B21A8]/10 rounded-2xl p-6 flex items-center justify-between border border-[#8F37FF]/10">
            <div className="flex items-center gap-4">
              <img 
                src={nomadPayLogo} 
                alt="NomadPay" 
                className="w-12 h-12 rounded-xl"
              />
              <div>
                <span className="font-semibold block">NomadPay</span>
                <span className="text-sm text-muted-foreground">Virtual Cards</span>
              </div>
            </div>
            <div className="w-20 h-12 bg-gradient-to-r from-[#8F37FF] to-[#6B21A8] rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <a 
            href="https://x.com/NomadPayFinance" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-50 rounded-2xl p-6 flex items-center justify-between group hover:bg-[#8F37FF]/5 transition-colors border border-gray-100"
            data-testid="link-join-community"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <div>
                <span className="font-semibold block">Join the community</span>
                <span className="text-sm text-muted-foreground">@NomadPayFinance</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 group-hover:text-[#8F37FF] transition-all" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#8F37FF]/5 to-[#6B21A8]/5 rounded-2xl p-5 mb-8 border border-[#8F37FF]/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[#8F37FF] bg-[#8F37FF]/10 px-3 py-1 rounded-lg">CA</span>
              <code className="text-sm font-mono text-muted-foreground">
                FhyX8bALTPyfkp1Ti3FQXA6VxggRE223yWY6P2KwtbBp
              </code>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText("FhyX8bALTPyfkp1Ti3FQXA6VxggRE223yWY6P2KwtbBp");
              }}
              className="text-sm bg-[#8F37FF] text-white px-4 py-2 rounded-xl hover:bg-[#7C2FE0] transition-colors font-medium"
            >
              Copy Address
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-100">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2026 NomadPay. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-[#8F37FF] transition-colors">Privacy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-[#8F37FF] transition-colors">Terms</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-[#8F37FF] transition-colors">Cookies</a>
          </div>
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
