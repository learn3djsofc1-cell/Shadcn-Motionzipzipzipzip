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
  Coins,
  TrendingUp,
  Star,
  Check,
  MessageCircle,
  Mail,
  Twitter,
  Send,
} from "lucide-react";
import { useState, useEffect, useRef, ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import swyftpayLogo from "@assets/Frame_1171275086_1768219853618.png";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

function BlueGlow({ position = "center", intensity = "medium" }: { position?: "center" | "top" | "bottom" | "left" | "right" | "top-right" | "top-left" | "bottom-right" | "bottom-left"; intensity?: "low" | "medium" | "high" }) {
  const positionClasses = {
    "center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "top": "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "bottom": "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    "left": "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
    "right": "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
    "top-right": "top-0 right-0 translate-x-1/4 -translate-y-1/4",
    "top-left": "top-0 left-0 -translate-x-1/4 -translate-y-1/4",
    "bottom-right": "bottom-0 right-0 translate-x-1/4 translate-y-1/4",
    "bottom-left": "bottom-0 left-0 -translate-x-1/4 translate-y-1/4",
  };
  
  const intensityClasses = {
    "low": "opacity-20",
    "medium": "opacity-40",
    "high": "opacity-60",
  };

  return (
    <div 
      className={`absolute ${positionClasses[position]} ${intensityClasses[intensity]} w-[600px] h-[600px] md:w-[800px] md:h-[800px] pointer-events-none`}
      style={{
        background: "radial-gradient(circle, rgba(99,102,241,0.8) 0%, rgba(99,102,241,0.4) 25%, rgba(99,102,241,0.1) 50%, transparent 70%)",
        filter: "blur(60px)",
      }}
    />
  );
}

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
    <div className="w-full h-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6366f1]/5 via-white to-[#6366f1]/10">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-20 h-20 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#6366f1]/5 backdrop-blur-sm border border-[#6366f1]/30"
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
              {i === 0 && <Shield className="w-8 h-8 text-[#6366f1]" />}
              {i === 1 && <Lock className="w-8 h-8 text-[#6366f1]" />}
              {i === 2 && <Zap className="w-8 h-8 text-[#6366f1]" />}
              {i === 3 && <CreditCard className="w-8 h-8 text-[#6366f1]" />}
              {i === 4 && <KeyRound className="w-8 h-8 text-[#6366f1]" />}
              {i === 5 && <Wallet className="w-8 h-8 text-[#6366f1]" />}
            </div>
          </motion.div>
        ))}

        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <motion.line
            x1="25%" y1="35%" x2="55%" y2="35%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="55%" y1="35%" x2="85%" y2="35%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="25%" y1="70%" x2="55%" y2="70%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="55%" y1="70%" x2="85%" y2="70%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="40%" y1="35%" x2="40%" y2="70%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 0.7, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.line
            x1="70%" y1="35%" x2="70%" y2="70%"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1.2, repeat: Infinity, repeatType: "reverse" }}
          />
        </svg>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#6366f1]/20"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-2 h-2 bg-[#6366f1] rounded-full animate-pulse" />
          <span className="text-sm font-medium text-[#6366f1]">ZK Proof Verified</span>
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
          ? "bg-black border-b border-border shadow-sm" 
          : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <img 
              src={swyftpayLogo} 
              alt="SwyftPay" 
              className="w-8 h-8 rounded-full"
            />
            <span className={`text-lg font-semibold transition-colors ${
              isScrolled ? "text-foreground" : "text-[#DFDFD6]"
            }`}>SwyftPay</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`text-sm transition-colors ${
              isScrolled ? "text-[#98989F] hover:text-foreground" : "text-[#DFDFD6] hover:text-[#DFDFD6]"
            }`} data-testid="link-features">Features</a>
            <a href="#how-it-works" className={`text-sm transition-colors ${
              isScrolled ? "text-[#98989F] hover:text-foreground" : "text-[#DFDFD6] hover:text-[#DFDFD6]"
            }`} data-testid="link-how-it-works">How It Works</a>
            <a href="#pricing" className={`text-sm transition-colors ${
              isScrolled ? "text-[#98989F] hover:text-foreground" : "text-[#DFDFD6] hover:text-[#DFDFD6]"
            }`} data-testid="link-pricing">Pricing</a>
            <a href="#faq" className={`text-sm transition-colors ${
              isScrolled ? "text-[#98989F] hover:text-foreground" : "text-[#DFDFD6] hover:text-[#DFDFD6]"
            }`} data-testid="link-faq">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button 
                size="sm" 
                variant="ghost"
                className={isScrolled 
                  ? "text-foreground" 
                  : "text-[#DFDFD6] hover:bg-black/10"
                } 
                data-testid="button-login"
              >
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button 
                size="sm" 
                className="bg-[#6366f1] text-black hover:bg-[#4f46e5]" 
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
            className={`md:hidden ${isScrolled ? "" : "text-[#DFDFD6] hover:bg-black/10"}`}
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
            className="md:hidden absolute top-full left-0 right-0 mx-4 mt-2 p-4 rounded-xl bg-black shadow-xl border border-white/10"
          >
            <div className="flex flex-col gap-1">
              <a 
                href="#features" 
                className="text-[#98989F] hover:text-[#6366f1] hover:bg-[#6366f1]/10 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-features-mobile"
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="text-[#98989F] hover:text-[#6366f1] hover:bg-[#6366f1]/10 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-how-it-works-mobile"
              >
                How It Works
              </a>
              <a 
                href="#pricing" 
                className="text-[#98989F] hover:text-[#6366f1] hover:bg-[#6366f1]/10 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-pricing-mobile"
              >
                Pricing
              </a>
              <a 
                href="#faq" 
                className="text-[#98989F] hover:text-[#6366f1] hover:bg-[#6366f1]/10 px-4 py-3 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)} 
                data-testid="link-faq-mobile"
              >
                FAQ
              </a>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10">
                <Link href="/signup">
                  <Button className="w-full bg-[#6366f1] text-[#DFDFD6] hover:bg-[#4f46e5]" data-testid="button-get-started-mobile">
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
      color="#6366f1"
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
        fallback={<div className="absolute inset-0 bg-black" />}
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
    <section className="relative min-h-screen bg-black overflow-hidden">
      <MovingLinesBackground />
      <BlueGlow position="center" intensity="high" />
      
      <div className="absolute inset-0 bg-gradient-to-b from-[#6366f1]/5 via-transparent to-black/50" />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
              <motion.div
                initial="initial"
                animate="animate"
                variants={staggerContainer}
                className="lg:col-span-7 text-left"
              >
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-3 bg-[#6366f1]/10 border border-[#6366f1]/30 rounded-full px-5 py-2.5 mb-8"
                >
                  <div className="w-2 h-2 bg-[#6366f1] rounded-full animate-pulse" />
                  <span className="text-[#6366f1] text-sm font-semibold">Live on Solana & Ethereum</span>
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8 text-[#DFDFD6]"
                >
                  Spend Crypto
                  <br />
                  <span className="text-[#6366f1] inline-block mt-2">Anywhere.</span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="text-xl md:text-2xl text-[#98989F] leading-relaxed mb-10 max-w-xl"
                >
                  Transform digital assets into virtual cards with complete privacy. Self-custody until you spend.
                </motion.p>

                <motion.div
                  variants={fadeInUp}
                  className="flex flex-col sm:flex-row items-start gap-4"
                >
                  <Link href="/signup">
                    <Button size="lg" className="text-lg px-10 py-7 bg-[#6366f1] text-black font-semibold hover:bg-[#4f46e5] shadow-2xl shadow-[#6366f1]/30 rounded-2xl" data-testid="button-hero-cta">
                      Get Started
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  className="mt-6 flex items-center gap-3 bg-black/50 border border-[#6366f1]/30 rounded-xl px-4 py-3"
                >
                  <span className="text-[#6366f1] text-sm font-semibold">CA:</span>
                  <code className="text-[#DFDFD6] text-sm font-mono">Gz4FzgL8q7iR13HvdHpnM2i3ZtbMh5gh2kRYp3UCUbNz</code>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("Gz4FzgL8q7iR13HvdHpnM2i3ZtbMh5gh2kRYp3UCUbNz");
                    }}
                    className="text-[#6366f1] hover:text-[#4f46e5] transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 100, rotateY: -15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="lg:col-span-5 hidden lg:block"
              >
                <div className="relative perspective-1000">
                  <motion.div
                    animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, 2, 0, -2, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="w-full aspect-[1.6/1] bg-gradient-to-br from-[#6366f1]/20 to-[#6366f1]/5 backdrop-blur-xl rounded-3xl border border-[#6366f1]/30 p-8 shadow-2xl shadow-[#6366f1]/10">
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-16 h-10 bg-gradient-to-r from-[#6366f1] to-[#4338ca] rounded-lg" />
                        <div className="text-[#98989F] text-sm font-mono tracking-wider">VIRTUAL</div>
                      </div>
                      <div className="text-[#98989F] font-mono text-2xl tracking-[0.3em] mb-6">
                        •••• •••• •••• 4242
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-white/30 text-xs mb-1">CARDHOLDER</div>
                          <div className="text-[#DFDFD6] text-lg font-medium">SWYFTPAY USER</div>
                        </div>
                        <div className="text-right">
                          <div className="text-white/30 text-xs mb-1">EXPIRES</div>
                          <div className="text-[#DFDFD6] text-lg font-medium">12/28</div>
                        </div>
                      </div>
                    </div>
                    
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#6366f1] rounded-2xl flex items-center justify-center shadow-xl shadow-[#6366f1]/30"
                    >
                      <Zap className="w-10 h-10 text-black" />
                    </motion.div>
                    
                    <motion.div
                      animate={{ y: [0, 15, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute -top-4 -left-4 w-16 h-16 bg-white/10 backdrop-blur rounded-2xl border border-white/20 flex items-center justify-center"
                    >
                      <Shield className="w-8 h-8 text-[#6366f1]" />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="border-t border-white/10 bg-white/[0.02]"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-[#6366f1]">10K</div>
                <div className="text-sm text-[#98989F] mt-1">Volume Processed</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-[#DFDFD6]">8</div>
                <div className="text-sm text-[#98989F] mt-1">Regions Active</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-[#DFDFD6]">30s</div>
                <div className="text-sm text-[#98989F] mt-1">Avg. Setup</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const bentoItems = [
    { icon: Shield, label: "Privacy First", desc: "Zero-knowledge verification", span: "col-span-2 row-span-2", size: "large" },
    { icon: Zap, label: "Instant", desc: "30 second setup", span: "col-span-1", size: "small" },
    { icon: Lock, label: "Self-Custody", desc: "Your keys", span: "col-span-1", size: "small" },
    { icon: GlobeIcon, label: "Global", desc: "8 regions", span: "col-span-1", size: "small" },
    { icon: CreditCard, label: "Multi-Network", desc: "ETH & SOL", span: "col-span-1", size: "small" },
  ];

  return (
    <section id="features" className="py-32 md:py-48 bg-black relative overflow-hidden">
      <BlueGlow position="top-right" intensity="medium" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#6366f1]/10 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <span className="inline-flex items-center gap-2 text-[#6366f1] text-sm font-semibold uppercase tracking-wider mb-6">
              <div className="w-8 h-[2px] bg-[#6366f1]" />
              Why SwyftPay
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-[1.05]" data-testid="text-about-headline">
              Your Crypto,
              <br />
              <span className="text-[#6366f1]">Your Rules</span>
            </h2>
            <p className="text-xl text-[#98989F] leading-relaxed mb-10">
              Self-custody meets everyday spending. Convert crypto to virtual cards without exposing your identity.
            </p>
            
            <Link href="/signup">
              <Button size="lg" className="px-8 py-6 bg-[#6366f1] text-black font-semibold hover:bg-[#4f46e5] rounded-xl">
                Start Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-2 gap-4">
              {bentoItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`${item.span} ${item.size === 'large' ? 'p-8' : 'p-6'} bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur rounded-3xl border border-white/10 hover:border-[#6366f1]/40 transition-all cursor-pointer group`}
                >
                  <div className={`${item.size === 'large' ? 'w-16 h-16 mb-6' : 'w-12 h-12 mb-4'} bg-[#6366f1] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className={`${item.size === 'large' ? 'w-8 h-8' : 'w-6 h-6'} text-black`} />
                  </div>
                  <h3 className={`${item.size === 'large' ? 'text-2xl mb-3' : 'text-lg mb-2'} font-bold text-white`}>{item.label}</h3>
                  <p className={`${item.size === 'large' ? 'text-lg' : 'text-sm'} text-[#98989F]`}>{item.desc}</p>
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
    { icon: Zap, title: "Rapid Card Generation", description: "Generate virtual cards on-demand within seconds. Encrypted delivery ensures only you see the card details.", size: "large" },
    { icon: Shield, title: "Cryptographic Privacy", description: "Advanced protocols verify transactions without exposing your wallet.", size: "small" },
    { icon: Lock, title: "Full Asset Control", description: "Your crypto stays in secure escrow under your control.", size: "small" },
    { icon: Fingerprint, title: "Minimal Data Sharing", description: "Share only essential verification data. Prove eligibility without revealing documents.", size: "medium" },
    { icon: CreditCard, title: "Digital Wallet Ready", description: "Instantly add cards to Apple Pay or Google Pay.", size: "medium" },
    { icon: RefreshCw, title: "Guaranteed Protection", description: "Automatic safeguards ensure your funds are returned if any issue occurs.", size: "small" },
  ];

  return (
    <section className="py-32 md:py-48 bg-[#050505] relative overflow-hidden">
      <BlueGlow position="bottom-left" intensity="medium" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-[#6366f1]/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[#6366f1] text-sm font-semibold uppercase tracking-wider mb-4">
              <div className="w-8 h-[2px] bg-[#6366f1]" />
              Capabilities
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Built for <span className="text-[#6366f1]">Power Users</span>
            </h2>
          </div>
          <p className="text-lg text-[#98989F] max-w-md">
            Every feature designed for convenience and complete control over your digital assets
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative rounded-3xl overflow-hidden ${feature.size === 'large' ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''} ${feature.size === 'medium' ? 'lg:col-span-1' : ''}`}
              data-testid={`card-feature-${index}`}
            >
              <div className={`${feature.size === 'large' ? 'p-10 h-full min-h-[320px]' : 'p-8'} bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-[#6366f1]/30 rounded-3xl transition-all duration-300 h-full flex flex-col`}>
                <div className="w-14 h-14 bg-[#6366f1] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className={`${feature.size === 'large' ? 'text-2xl' : 'text-xl'} font-bold mb-4 text-white`} data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-[#98989F] leading-relaxed flex-1" data-testid={`text-feature-desc-${index}`}>
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[#6366f1] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const steps = [
    { num: 1, title: "Choose Amount", desc: "$10 to $10,000", icon: CreditCard },
    { num: 2, title: "Select Asset", desc: "ETH, SOL, USDC", icon: Coins },
    { num: 3, title: "Secure Deposit", desc: "Self-custody escrow", icon: Lock },
    { num: 4, title: "Verify Privacy", desc: "ZK proof validation", icon: Shield },
    { num: 5, title: "Card Ready", desc: "Instant activation", icon: Zap },
  ];

  return (
    <section id="how-it-works" className="py-32 md:py-48 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[#6366f1]" />
      <BlueGlow position="center" intensity="high" />
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.03)_25%,rgba(0,0,0,0.03)_50%,transparent_50%,transparent_75%,rgba(0,0,0,0.03)_75%)] bg-[length:60px_60px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 text-black/60 text-sm font-semibold uppercase tracking-wider mb-6">
            <div className="w-8 h-[2px] bg-black/40" />
            The Process
            <div className="w-8 h-[2px] bg-black/40" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black mb-6">
            From Crypto to Card
          </h2>
          <p className="text-xl text-black/60 max-w-2xl mx-auto">
            Five simple steps to financial freedom
          </p>
        </motion.div>

        <div className="relative mb-20">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-black/20 -translate-y-1/2" />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                <div className="bg-black rounded-3xl p-6 text-center transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-black/30 h-full">
                  <div className="w-16 h-16 bg-[#6366f1] rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8 text-black" />
                  </div>
                  <div className="text-[#6366f1] text-sm font-bold mb-2">Step {step.num}</div>
                  <h4 className="text-[#DFDFD6] text-lg font-bold mb-2">{step.title}</h4>
                  <p className="text-[#98989F] text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { value: "30", suffix: "s", label: "Average Setup Time", icon: Zap },
            { value: "8", suffix: "", label: "Active Regions", icon: GlobeIcon },
            { value: "$10K", suffix: "", label: "Maximum Card Limit", icon: TrendingUp },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-black/80 backdrop-blur rounded-3xl p-8 text-center border border-black/50"
              data-testid={`stat-${index}`}
            >
              <div className="w-14 h-14 bg-[#6366f1] rounded-2xl flex items-center justify-center mx-auto mb-5">
                <stat.icon className="w-7 h-7 text-black" />
              </div>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-5xl md:text-6xl font-bold text-[#DFDFD6]" data-testid={`text-stat-value-${index}`}>{stat.value}</span>
                <span className="text-3xl font-bold text-[#6366f1]">{stat.suffix}</span>
              </div>
              <div className="text-[#98989F] font-medium" data-testid={`text-stat-label-${index}`}>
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
      name: "Starter",
      fee: "0.65%",
      feeExtra: "+ $1.50",
      limit: "$750",
      features: ["Minimal verification", "Single-use card", "Digital wallet ready", "Standard support"],
      highlighted: false,
    },
    {
      name: "Premium",
      fee: "0.35%",
      feeExtra: "+ $2.50",
      limit: "$7,500",
      features: ["Standard verification", "Multiple cards", "Priority support", "Lower fees"],
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      fee: "Custom",
      feeExtra: "",
      limit: "Unlimited",
      features: ["Full verification", "Rechargeable cards", "API access", "Dedicated manager"],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-32 md:py-48 bg-[#050505] relative overflow-hidden">
      <BlueGlow position="center" intensity="medium" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#6366f1]/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 text-[#6366f1] text-sm font-semibold uppercase tracking-wider mb-6">
            <div className="w-8 h-[2px] bg-[#6366f1]" />
            Pricing
            <div className="w-8 h-[2px] bg-[#6366f1]" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Pay Only When You <span className="text-[#6366f1]">Convert</span>
          </h2>
          <p className="text-xl text-[#98989F] max-w-2xl mx-auto">
            No subscriptions. No hidden fees. Simple per-card pricing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: tier.highlighted ? 1.02 : 1.03 }}
              className={`relative rounded-3xl overflow-hidden ${
                tier.highlighted 
                  ? "bg-[#6366f1] md:scale-105 md:-my-4 shadow-2xl shadow-[#6366f1]/20" 
                  : "bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10"
              }`}
              data-testid={`card-pricing-${tier.name.toLowerCase()}`}
            >
              {tier.badge && (
                <div className="absolute top-4 right-4">
                  <span className="bg-black text-[#6366f1] text-xs font-bold px-3 py-1.5 rounded-full">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className={`p-8 ${tier.highlighted ? 'pt-12' : ''}`}>
                <h3 className={`text-2xl font-bold mb-6 ${tier.highlighted ? 'text-black' : 'text-[#DFDFD6]'}`}>
                  {tier.name}
                </h3>
                
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-5xl font-bold ${tier.highlighted ? 'text-black' : 'text-[#DFDFD6]'}`}>
                      {tier.fee}
                    </span>
                    {tier.feeExtra && (
                      <span className={`text-lg ${tier.highlighted ? 'text-black/60' : 'text-[#98989F]'}`}>
                        {tier.feeExtra}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mt-2 ${tier.highlighted ? 'text-black/60' : 'text-[#98989F]'}`}>
                    per card • up to {tier.limit}
                  </p>
                </div>

                <div className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 ${tier.highlighted ? 'text-black' : 'text-[#6366f1]'}`} />
                      <span className={`text-sm ${tier.highlighted ? 'text-black/80' : 'text-[#98989F]'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Link href="/signup">
                  <Button 
                    size="lg"
                    className={`w-full py-6 rounded-2xl font-semibold ${
                      tier.highlighted 
                        ? "bg-black text-[#6366f1] hover:bg-black/90" 
                        : "bg-[#6366f1] text-black hover:bg-[#4f46e5]"
                    }`}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <div className="bg-white/5 backdrop-blur rounded-2xl px-8 py-4 border border-white/10 inline-flex items-center gap-4 flex-wrap justify-center">
            <span className="text-[#98989F]">Example:</span>
            <span className="text-[#DFDFD6]">$100 card</span>
            <span className="text-white/30">→</span>
            <span className="text-[#DFDFD6]">$100 × 0.65% + $1.50</span>
            <span className="text-white/30">=</span>
            <span className="text-[#6366f1] font-bold text-lg">$2.15 total</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PrivacySection() {
  const privacyFeatures = [
    { icon: Zap, title: "Instant Generation", desc: "Cards ready in ~30 seconds" },
    { icon: Shield, title: "ZK Verification", desc: "Privacy-preserving proofs" },
    { icon: Lock, title: "Self-Custody", desc: "You control your keys" },
    { icon: RefreshCw, title: "Auto Refunds", desc: "Guaranteed protection" },
    { icon: Smartphone, title: "Digital Wallets", desc: "Apple Pay & Google Pay" },
    { icon: GlobeIcon, title: "Global Access", desc: "8 regions supported" },
  ];

  return (
    <section id="privacy" className="py-32 md:py-48 bg-black relative overflow-hidden">
      <BlueGlow position="right" intensity="medium" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1]/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-[#6366f1] text-sm font-semibold uppercase tracking-wider mb-6">
              <div className="w-8 h-[2px] bg-[#6366f1]" />
              Technology
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-[1.05]">
              Privacy By
              <br />
              <span className="text-[#6366f1]">Design</span>
            </h2>
            <p className="text-xl text-[#98989F] leading-relaxed mb-10 max-w-lg">
              Advanced cryptographic protocols protect your identity while enabling seamless spending worldwide.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {privacyFeatures.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 p-4 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-[#6366f1]/20 transition-colors group"
                >
                  <div className="w-10 h-10 bg-[#6366f1] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#DFDFD6] text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-[#98989F]">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-lg mx-auto">
              <TechAnimation />
            </div>
            
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-[#6366f1] rounded-2xl p-4 shadow-xl shadow-[#6366f1]/20"
            >
              <ShieldCheck className="w-8 h-8 text-black" />
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/20"
            >
              <Lock className="w-8 h-8 text-[#6366f1]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    { q: "How fast can I get a card?", a: "About 30 seconds. Select amount, deposit crypto, receive encrypted card details instantly." },
    { q: "Do you hold my crypto?", a: "Never. Assets stay in secure escrow under your control until card activation. Automatic refunds if anything fails." },
    { q: "How does privacy work?", a: "ZK proofs verify your deposit without exposing wallet addresses or identity. Transparent and auditable." },
    { q: "What are the limits?", a: "Starter: $750, Premium: $7,500, Enterprise: Custom unlimited. Higher tiers require more verification." },
    { q: "Which crypto is supported?", a: "ETH, SOL, USDC and major tokens across multiple chains. Simple deposit for all amounts." },
  ];

  return (
    <section id="faq" className="py-32 md:py-48 bg-[#050505] relative overflow-hidden">
      <BlueGlow position="bottom" intensity="medium" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#6366f1]/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <span className="inline-flex items-center gap-2 text-[#6366f1] text-sm font-semibold uppercase tracking-wider mb-6">
              <div className="w-8 h-[2px] bg-[#6366f1]" />
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Got <span className="text-[#6366f1]">Questions?</span>
            </h2>
            <p className="text-lg text-[#98989F] mb-8">
              Everything you need to know about SwyftPay
            </p>
            
            <div className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] rounded-3xl p-6 border border-white/10">
              <MessageCircle className="w-10 h-10 text-[#6366f1] mb-4" />
              <h4 className="font-bold text-[#DFDFD6] mb-2">Still have questions?</h4>
              <p className="text-sm text-[#98989F] mb-4">Our team is here to help you get started</p>
              <a href="https://x.com/GetSwyftPay" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-[#6366f1] text-black hover:bg-[#4f46e5] rounded-xl">
                  Contact Us
                </Button>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="border-none bg-gradient-to-br from-white/[0.06] to-white/[0.02] rounded-2xl overflow-hidden"
                  >
                    <AccordionTrigger className="text-left hover:no-underline px-6 py-5 [&[data-state=open]]:bg-[#6366f1]/10" data-testid={`accordion-faq-${index}`}>
                      <div className="flex items-center gap-4 flex-1">
                        <span className="text-[#6366f1] font-bold text-lg">0{index + 1}</span>
                        <span className="font-semibold text-[#DFDFD6]">{faq.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-[#98989F] px-6 pb-5 pl-16 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 relative overflow-hidden">
      <BlueGlow position="top-left" intensity="low" />
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <img src={swyftpayLogo} alt="SwyftPay" className="w-12 h-12 rounded-xl" />
              <span className="text-2xl font-bold text-[#DFDFD6]">SwyftPay</span>
            </div>
            <p className="text-[#98989F] mb-6 max-w-sm">
              Convert digital assets to spendable virtual cards with complete privacy. Self-custody until you spend.
            </p>
            
            <div className="inline-flex items-center gap-2 bg-[#6366f1]/10 text-[#6366f1] px-4 py-2 rounded-full text-sm">
              <div className="w-2 h-2 rounded-full bg-[#6366f1] animate-pulse" />
              All systems operational
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-[#DFDFD6] mb-4">Product</h4>
                <ul className="space-y-3">
                  {["Starter Card", "Premium Card", "Enterprise", "API Docs"].map(link => (
                    <li key={link}><a href="#" className="text-sm text-[#98989F] hover:text-[#6366f1] transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-[#DFDFD6] mb-4">Company</h4>
                <ul className="space-y-3">
                  {["About", "Careers", "Blog", "Press Kit"].map(link => (
                    <li key={link}><a href="#" className="text-sm text-[#98989F] hover:text-[#6366f1] transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-[#DFDFD6] mb-4">Resources</h4>
                <ul className="space-y-3">
                  {["How It Works", "ZK Technology", "Security", "FAQ"].map(link => (
                    <li key={link}><a href="#" className="text-sm text-[#98989F] hover:text-[#6366f1] transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-[#DFDFD6] mb-4">Legal</h4>
                <ul className="space-y-3">
                  {["Privacy", "Terms", "Cookies", "Compliance"].map(link => (
                    <li key={link}><a href="#" className="text-sm text-[#98989F] hover:text-[#6366f1] transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a href="https://x.com/GetSwyftPay" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#6366f1]/10 transition-colors group">
              <svg className="w-5 h-5 text-[#98989F] group-hover:text-[#6366f1]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
          
          <p className="text-sm text-[#98989F]">
            © 2026 SwyftPay. All rights reserved.
          </p>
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
