import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { GlowLine, MobileNavIndicator, PageTransitionWrapper } from "@/components/ui/svg-animations";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  CreditCard,
  ArrowLeftRight,
  Plus,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  KeyRound,
  Shield,
  Menu,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
const nexafinLogo = "/nexafin-logo.png";
import { useAuth } from "@/hooks/use-auth";

const menuItems = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Cards", url: "/dashboard/cards", icon: CreditCard },
  { title: "Transactions", url: "/dashboard/transactions", icon: ArrowLeftRight },
  { title: "Top Up", url: "/dashboard/topup", icon: Plus },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        exit={{ x: -300 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="absolute left-0 top-0 bottom-0 w-72 bg-[#0a0a0a] border-r border-white/10"
      >
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-white/10">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <img src={nexafinLogo} alt="Nexa.Fin" className="w-8 h-8" />
                <span className="font-bold text-[#D9FF9A]">Nexa.Fin</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-white/50 hover:text-white">
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = location === item.url || 
                (item.url !== "/dashboard" && location.startsWith(item.url));
              return (
                <Link key={item.title} href={item.url}>
                  <motion.div
                    onClick={onClose}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                      isActive 
                        ? "bg-[#D9FF9A] text-black" 
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${isActive ? "text-black" : ""}`} />
                    <span className="font-medium">{item.title}</span>
                    {isActive && <MobileNavIndicator className="absolute bottom-0 left-4 right-4" />}
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-4 py-3 mb-3 rounded-xl bg-white/5">
              <div className="w-10 h-10 rounded-full bg-[#D9FF9A] flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-black" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#D9FF9A] truncate">{user?.zkId?.slice(0, 12)}...</p>
                <p className="text-xs text-white/40">Basic Plan</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-3 text-white/60 hover:text-[#D9FF9A] hover:bg-[#D9FF9A]/10"
              onClick={() => logout()}
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BottomNav() {
  const [location] = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
      <div className="mx-4 mb-4 pb-safe">
        <div className="bg-[#111]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl safe-area-bottom">
          <div className="flex items-center justify-between">
            {menuItems.slice(0, 5).map((item) => {
              const isActive = location === item.url || 
                (item.url !== "/dashboard" && location.startsWith(item.url));
              return (
                <Link key={item.title} href={item.url} className="flex-1 min-w-0">
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className={`flex flex-col items-center gap-1 px-1 py-2 mx-0.5 rounded-xl transition-all ${
                      isActive 
                        ? "bg-[#D9FF9A] text-black" 
                        : "text-white/40"
                    }`}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-[10px] font-medium truncate max-w-full">{item.title}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function DesktopSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const zkIdShort = user?.zkId ? `${user.zkId.slice(0, 10)}...` : "User";

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-[#0a0a0a] border-r border-white/10">
      <div className="p-5 border-b border-white/10 relative overflow-hidden">
        <GlowLine className="bottom-0" />
        <Link href="/" className="flex items-center gap-2 relative z-10">
          <img src={nexafinLogo} alt="Nexa.Fin" className="w-8 h-8" />
          <span className="font-bold text-lg text-[#D9FF9A]">Nexa.Fin</span>
        </Link>
      </div>

      <div className="mx-4 my-4 p-3 rounded-xl bg-[#D9FF9A]/5 border border-[#D9FF9A]/20">
        <div className="flex items-center gap-2 text-[#D9FF9A]">
          <Shield className="w-4 h-4" />
          <span className="text-xs font-medium">Privacy Mode Active</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = location === item.url || 
            (item.url !== "/dashboard" && location.startsWith(item.url));
          return (
            <Link key={item.title} href={item.url}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? "bg-[#D9FF9A] text-black shadow-lg shadow-[#D9FF9A]/20" 
                    : "text-white/50 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-black" : ""}`} />
                <span className="font-medium">{item.title}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-black"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 relative">
        <GlowLine className="top-0" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-3 px-3 py-6 hover:bg-white/5 text-white rounded-xl"
            >
              <Avatar className="w-10 h-10 border-2 border-[#D9FF9A]">
                <AvatarFallback className="bg-[#D9FF9A] text-black">
                  <KeyRound className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-semibold truncate text-[#D9FF9A]">{zkIdShort}</p>
                <p className="text-xs text-white/40">Basic Plan</p>
              </div>
              <ChevronDown className="w-4 h-4 text-white/40 flex-shrink-0" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56 bg-[#111] border-white/10 rounded-xl">
            <div className="px-3 py-2">
              <p className="text-xs text-white/40 mb-1">ZK Identity</p>
              <p className="font-mono text-[10px] text-[#D9FF9A] break-all">{user?.zkId}</p>
            </div>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem asChild className="text-white/60 hover:text-[#D9FF9A] focus:bg-white/5 rounded-lg mx-1">
              <Link href="/dashboard/settings">
                <Settings className="w-4 h-4 mr-2" />
                Account Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem 
              className="text-[#D9FF9A] focus:bg-[#D9FF9A]/10 rounded-lg mx-1" 
              onClick={() => logout()}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}

function DashboardHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const [location] = useLocation();
  
  const currentPage = menuItems.find(item => 
    item.url === location || 
    (item.url !== "/dashboard" && location.startsWith(item.url))
  );

  return (
    <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onMenuClick}
            className="lg:hidden text-white/50 hover:text-white hover:bg-white/5"
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="lg:hidden flex items-center gap-2">
            <img src={nexafinLogo} alt="Nexa.Fin" className="w-7 h-7" />
            <span className="font-bold text-[#D9FF9A]">Nexa.Fin</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-3">
            {currentPage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                key={currentPage.title}
                className="flex items-center gap-2"
              >
                <currentPage.icon className="w-5 h-5 text-[#D9FF9A]" />
                <h1 className="text-lg font-semibold text-white">{currentPage.title}</h1>
              </motion.div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative text-white/50 hover:text-white hover:bg-white/5"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D9FF9A]" />
          </Button>
        </div>
      </div>
    </header>
  );
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-black">
      <DesktopSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader onMenuClick={() => setMobileNavOpen(true)} />
        
        <main className="flex-1 overflow-auto p-4 md:p-6 pb-24 lg:pb-6 bg-[#050505]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      <BottomNav />

      <AnimatePresence>
        {mobileNavOpen && <MobileNav onClose={() => setMobileNavOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
