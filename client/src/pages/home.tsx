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
  Copy,
} from "lucide-react";
import { useState, useEffect, useRef, ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import etheraPayLogo from "@assets/Frame_1171275056_1767537137073.png";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

function SafeCanvas({ children, fallback, ...props }: { children: ReactNode; fallback: ReactNode; [key: string]: any }) {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setWebGLSupported(!!context);
    } catch (e) {
      setWebGLSupported(false);
    }
  }, []);
  
  if (webGLSupported === null) {
    return <>{fallback}</>;
  }
  
  if (!webGLSupported) {
    return <>{fallback}</>;
  }
  
  return <Canvas {...props}>{children}</Canvas>;
}

function TechAnimation() {
  return (
    <div className="w-full h-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#8F37FF]/5 via-white to-[#8F37FF]/10">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-20 h-20 rounded-xl bg-gradient-to-br from-[#8F37FF]/20 to-[#8F37FF]/5 backdrop-blur-sm border border-[#8F37FF]/20"
            style={{
              left: `${15 + (i % 3) * 30}%`,
              top: `${20 + Math.floor(i / 3) * 35}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              {i === 0 && <Shield className="w-8 h-8 text-[#8F37FF]" />}
              {i === 1 && <Lock className="w-8 h-8 text-[#8F37FF]" />}
              {i === 2 && <Zap className="w-8 h-8 text-[#8F37FF]" />}
              {i === 3 && <CreditCard className="w-8 h-8 text-[#8F37FF]" />}
              {i === 4 && <KeyRound className="w-8 h-8 text-[#8F37FF]" />}
              {i === 5 && <Wallet className="w-8 h-8 text-[#8F37FF]" />}
            </div>
          </motion.div>
        ))}

        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <motion.line
            x1="25%" y1="35%" x2="55%" y2="35%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="55%" y1="35%" x2="85%" y2="35%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="25%" y1="70%" x2="55%" y2="70%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="55%" y1="70%" x2="85%" y2="70%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="40%" y1="35%" x2="40%" y2="70%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 0.7, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="70%" y1="35%" x2="70%" y2="70%"
            stroke="#8F37FF" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1.2, repeat: Infinity, repeatType: "reverse" }}
          />
        </svg>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#8F37FF]/20"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-[#8F37FF]">ZK Proof Verified</span>
        </motion.div>
      </motion.div>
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
    if (typeof window === 'undefined') return;
    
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
              src={etheraPayLogo} 
              alt="EtheraPay" 
              className="w-8 h-8 rounded-full"
            />
            <span className={`text-lg font-semibold transition-colors ${
              isScrolled ? "text-foreground" : "text-white"
            }`}>EtheraPay</span>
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 mx-4 mt-2 p-4 rounded-xl bg-white shadow-xl border border-gray-100"
          >
            <div className="flex flex-col gap-1">
              <a 
                href="#features" 
                className="text-gray-700 hover:text-[#8F37FF] hover:bg-[#8F37FF]/5 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-features-mobile"
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="text-gray-700 hover:text-[#8F37FF] hover:bg-[#8F37FF]/5 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-how-it-works-mobile"
              >
                How It Works
              </a>
              <a 
                href="#pricing" 
                className="text-gray-700 hover:text-[#8F37FF] hover:bg-[#8F37FF]/5 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-pricing-mobile"
              >
                Pricing
              </a>
              <a 
                href="#faq" 
                className="text-gray-700 hover:text-[#8F37FF] hover:bg-[#8F37FF]/5 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-faq-mobile"
              >
                FAQ
              </a>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
                <Link href="/signup">
                  <Button className="w-full bg-[#8F37FF] text-white hover:bg-[#7C2FE0]" data-testid="button-get-started-mobile">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" className="w-full border-gray-200 text-gray-700" data-testid="button-login-mobile">
                    Login
                  </Button>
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
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  const baseOpacity = 0.15 + Math.sin(delay) * 0.1;

  return (
    <Line
      points={points}
      color="#ffffff"
      lineWidth={0.5}
      transparent
      opacity={baseOpacity}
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
      <SafeCanvas
        fallback={<div className="absolute inset-0 bg-[#8F37FF]" />}
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ background: "transparent" }}
      >
        <MovingGridLines />
      </SafeCanvas>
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
        <SafeCanvas fallback={<div />} camera={{ position: [0, 0, 8], fov: 50 }} style={{ background: "transparent" }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          <FloatingCard3D />
          <HeroParticles />
        </SafeCanvas>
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
              Spend Crypto
              <br />
              <span className="text-white/60">Anywhere, Instantly</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-lg"
            >
              Transform your digital assets into spendable virtual cards with complete privacy. Self-custody until you're ready to spend.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
            >
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto text-base px-6 sm:px-8 py-6 bg-white text-[#8F37FF] hover:bg-white/90 shadow-2xl shadow-white/20" data-testid="button-hero-cta">
                  Create Your Card
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="/EtheraPay.apk" download="EtheraPay.apk">
                <Button size="lg" className="w-full sm:w-auto text-base px-6 sm:px-8 py-6 bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white/20 hover:border-white/50 transition-all" data-testid="button-download-app">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Download App
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">$5M+</div>
                <div className="text-xs sm:text-sm text-white/50">Total Converted</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">150+</div>
                <div className="text-xs sm:text-sm text-white/50">Regions Supported</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">30s</div>
                <div className="text-xs sm:text-sm text-white/50">Average Setup</div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20 max-w-md"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs text-white/60 font-medium flex-shrink-0">CA:</span>
                  <code className="text-xs font-mono text-white/90 truncate">9YEdvLHMujfQaroJ1d3h28pPmn21aSxVTrjgqMSR1Qi6</code>
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText('9YEdvLHMujfQaroJ1d3h28pPmn21aSxVTrjgqMSR1Qi6');
                  }}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
                  title="Copy CA"
                >
                  <Copy className="w-3.5 h-3.5 text-white/70 hover:text-white" />
                </button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden sm:flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  rotateY: [0, 3, 0, -3, 0],
                  rotateX: [0, 1, 0, -1, 0],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-56 sm:w-64 md:w-72 lg:w-80 h-36 sm:h-40 md:h-44 lg:h-48 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl rounded-2xl border border-white/30 p-4 sm:p-5 shadow-2xl"
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                  <div className="w-10 sm:w-12 h-6 sm:h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded" />
                  <div className="text-white/60 text-xs sm:text-sm font-mono">VIRTUAL</div>
                </div>
                <div className="text-white/80 font-mono text-sm sm:text-base md:text-lg tracking-widest mb-3 sm:mb-4">
                  •••• •••• •••• 4242
                </div>
                <div className="flex justify-between">
                  <div>
                    <div className="text-white/40 text-[10px] sm:text-xs">CARDHOLDER</div>
                    <div className="text-white/80 text-xs sm:text-sm">ETHERA USER</div>
                  </div>
                  <div>
                    <div className="text-white/40 text-[10px] sm:text-xs">EXPIRES</div>
                    <div className="text-white/80 text-xs sm:text-sm">12/28</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-3 -right-3 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/10 backdrop-blur rounded-xl border border-white/20 flex items-center justify-center"
              >
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-3 -left-3 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white/10 backdrop-blur rounded-lg border border-white/20 flex items-center justify-center"
              >
                <Shield className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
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
              Why EtheraPay
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]" data-testid="text-about-headline">
              Your Crypto,
              <br />
              <span className="text-[#8F37FF]">Your Privacy</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Self-custody meets everyday spending. Convert crypto to virtual cards without exposing your identity or wallet history.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Shield, label: "Privacy Shield" },
                { icon: Lock, label: "Self-Custody" },
                { icon: Zap, label: "Lightning Fast" },
                { icon: GlobeIcon, label: "Worldwide Access" },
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
      title: "Rapid Card Generation",
      description: "Generate virtual cards on-demand within seconds. Encrypted delivery ensures only you see the card details.",
      gradient: "from-[#8F37FF] to-[#6B21A8]",
    },
    {
      icon: Shield,
      title: "Cryptographic Privacy",
      description: "Advanced cryptographic protocols verify transactions without exposing your wallet or personal information.",
      gradient: "from-[#7C2FE0] to-[#5B21B6]",
    },
    {
      icon: Lock,
      title: "Full Asset Control",
      description: "Your crypto stays in secure escrow under your control. We never access your private keys or funds.",
      gradient: "from-[#6B21A8] to-[#4C1D95]",
    },
    {
      icon: Fingerprint,
      title: "Minimal Data Sharing",
      description: "Share only essential verification data. Prove eligibility without revealing sensitive personal documents.",
      gradient: "from-[#8F37FF] to-[#7C2FE0]",
    },
    {
      icon: CreditCard,
      title: "Digital Wallet Ready",
      description: "Instantly add cards to Apple Pay or Google Pay. Accepted at millions of merchants globally.",
      gradient: "from-[#7C2FE0] to-[#6B21A8]",
    },
    {
      icon: RefreshCw,
      title: "Guaranteed Protection",
      description: "Automatic safeguards ensure your funds are returned if any issue occurs. Complete peace of mind.",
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
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed for users who demand both convenience and complete control over their digital assets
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
    { num: 1, title: "Set your amount", desc: "From $10 to $10,000 per card." },
    { num: 2, title: "Pick your asset", desc: "ETH, SOL, or stablecoins." },
    { num: 3, title: "Secure deposit", desc: "Funds safely held until ready." },
    { num: 4, title: "Privacy verified", desc: "Cryptographic proof validates." },
    { num: 5, title: "Card activated", desc: "Ready for digital wallets." },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-40 bg-[#8F37FF] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <SafeCanvas fallback={<div />} camera={{ position: [0, 0, 10], fov: 50 }} style={{ background: "transparent" }}>
          <MovingGridLines />
        </SafeCanvas>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-white/60 text-sm font-semibold uppercase tracking-wider mb-4">The Process</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Quick & Easy Setup
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            From digital assets to ready-to-spend card in moments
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
            { value: "30s", label: "Card Setup", icon: Zap },
            { value: "150+", label: "Regions", icon: GlobeIcon },
            { value: "$750", label: "Quick Start Limit", icon: Shield },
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
      name: "Starter Card",
      subtitle: "Quick access",
      description: "Get started instantly with basic verification. Perfect for first-time users.",
      fee: "0.65%",
      feeExtra: "+ $1.50",
      features: [
        { text: "Up to $750 limit", included: true },
        { text: "Minimal verification", included: true },
        { text: "Single-use card", included: true },
        { text: "Digital wallet support", included: true },
        { text: "Priority support", included: false },
      ],
      highlighted: false,
      badge: null,
    },
    {
      name: "Premium Card",
      subtitle: "Enhanced access",
      description: "Unlock higher limits with streamlined verification. Ideal for regular users.",
      fee: "0.35%",
      feeExtra: "+ $2.50",
      features: [
        { text: "Up to $7,500 limit", included: true },
        { text: "Standard verification", included: true },
        { text: "Multiple cards", included: true },
        { text: "Digital wallet support", included: true },
        { text: "Priority support", included: true },
      ],
      highlighted: true,
      badge: "Recommended",
    },
    {
      name: "Enterprise",
      subtitle: "Full access",
      description: "Maximum limits with complete onboarding. Built for businesses and power users.",
      fee: "Custom",
      feeExtra: "rates",
      features: [
        { text: "Unlimited limits", included: true },
        { text: "Full verification", included: true },
        { text: "Rechargeable cards", included: true },
        { text: "API integration", included: true },
        { text: "Account manager", included: true },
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
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">Plans</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Simple, Fair Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clear fees with no surprises. You only pay when you generate a card.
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
            <span className="font-medium">$100 card = $100 × 0.65% + $1.50 = </span>
            <span className="font-bold text-[#8F37FF]">$2.15</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PrivacySection() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const privacyFeatures = [
    {
      id: "instant-issuance",
      name: "Rapid Generation (~30s)",
      description: "Virtual cards created in approximately 30 seconds. Deposit crypto securely, receive encrypted details instantly. Ready for Apple Pay and Google Pay immediately.",
      icons: [
        { icon: Zap, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: CreditCard, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Timer, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Smartphone, color: "#8F37FF", bg: "#F3E8FF" },
      ],
    },
    {
      id: "zero-knowledge",
      name: "Cryptographic Verification",
      description: "Advanced cryptographic protocols verify your deposit is valid without exposing wallet addresses or identity. Transparent and auditable for complete trust.",
      icons: [
        { icon: ShieldCheck, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Lock, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: Shield, color: "#8F37FF", bg: "#F3E8FF" },
        { icon: FileCheck, color: "#8F37FF", bg: "#F3E8FF" },
      ],
    },
    {
      id: "non-custodial",
      name: "Self-Custody Architecture",
      description: "Assets remain in secure escrow under your control until activation. We never access your private keys. Automatic refunds if anything fails. Your funds, your control.",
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
            <p className="text-sm text-muted-foreground mb-4">Our Technology</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Complete<br />
              <span className="text-[#8F37FF]">Control.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Maintain full control of your assets until you're ready to spend. Generate virtual cards for worldwide transactions in moments. Click to explore.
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
            <div className="w-full h-full" data-testid="tech-animation">
              <TechAnimation />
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
      question: "How quickly can I start spending?",
      answer: "Card generation takes about 30 seconds. Select your amount, deposit crypto securely, and receive your encrypted card details instantly. Add to your digital wallet right away.",
    },
    {
      question: "Do you ever hold my crypto?",
      answer: "No. Your assets remain in secure escrow under your control until card activation. We never access your private keys. If anything fails, automatic refund mechanisms activate immediately.",
    },
    {
      question: "How does the privacy protection work?",
      answer: "We use cryptographic verification to confirm your deposit without exposing wallet addresses or personal data. All protocols are transparent and verifiable for complete trust.",
    },
    {
      question: "What are the spending limits?",
      answer: "Starter cards allow up to $750 with minimal verification. Premium tier extends to $7,500 with standard verification. Enterprise users get custom unlimited access.",
    },
    {
      question: "Which digital assets can I use?",
      answer: "We support ETH, SOL, USDC and other major tokens across multiple chains. Simple deposit flow for smaller amounts, with optional wallet connection for advanced features.",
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
          <span className="inline-block text-[#8F37FF] text-sm font-semibold uppercase tracking-wider mb-4">Questions</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Common Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to frequently asked questions about our service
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
              <span className="text-2xl font-bold">EtheraPay</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Convert digital assets to spendable virtual cards with advanced privacy protection.
            </p>
            <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-4 py-2 rounded-full inline-flex mb-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>All systems operational</span>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="text-xs text-muted-foreground mb-1 font-medium">Contract Address (CA)</div>
              <div className="flex items-center gap-2">
                <code className="text-xs font-mono text-[#8F37FF] break-all flex-1">9YEdvLHMujfQaroJ1d3h28pPmn21aSxVTrjgqMSR1Qi6</code>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText('9YEdvLHMujfQaroJ1d3h28pPmn21aSxVTrjgqMSR1Qi6');
                  }}
                  className="p-1.5 hover:bg-[#8F37FF]/10 rounded-lg transition-colors flex-shrink-0"
                  title="Copy CA"
                >
                  <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-[#8F37FF]" />
                </button>
              </div>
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
                src={etheraPayLogo} 
                alt="EtheraPay" 
                className="w-12 h-12 rounded-xl"
              />
              <div>
                <span className="font-semibold block">EtheraPay</span>
                <span className="text-sm text-muted-foreground">Virtual Cards</span>
              </div>
            </div>
            <div className="w-20 h-12 bg-gradient-to-r from-[#8F37FF] to-[#6B21A8] rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <a 
            href="https://x.com/EtheraPayIO" 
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
                <span className="text-sm text-muted-foreground">@EtheraPayIO</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 group-hover:text-[#8F37FF] transition-all" />
          </a>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-100">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2026 EtheraPay. All rights reserved.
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
      </main>
      <Footer />
    </div>
  );
}
