import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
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
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import etheraPayLogo from "@assets/Frame_1171275056_1767537137073.png";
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

function DashboardSidebar() {
  const [location] = useLocation();
  const { setOpenMobile, isMobile } = useSidebar();
  const { user, logout } = useAuth();

  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const zkIdShort = user?.zkId ? `${user.zkId.slice(0, 10)}...` : "User";

  return (
    <Sidebar className="border-r border-gray-100 bg-white">
      <SidebarHeader className="p-4 border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2" data-testid="link-dashboard-logo">
          <img 
            src={etheraPayLogo} 
            alt="EtheraPay" 
            className="w-8 h-8 rounded-full"
          />
          <span className="font-semibold text-gray-900">EtheraPay</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url || 
                  (item.url !== "/dashboard" && location.startsWith(item.url));
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={isActive ? "bg-[#8F37FF]/10 text-[#8F37FF] hover:bg-[#8F37FF]/15" : "hover:bg-gray-50"}
                    >
                      <Link 
                        href={item.url} 
                        onClick={handleNavClick}
                        data-testid={`link-${item.title.toLowerCase()}`}
                      >
                        <item.icon className={`w-4 h-4 ${isActive ? "text-[#8F37FF]" : ""}`} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-gray-100">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-2 px-2 hover:bg-gray-50" data-testid="button-user-menu">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-[#8F37FF] text-white text-sm">
                  <KeyRound className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-medium truncate text-gray-900" data-testid="text-user-zkid">{zkIdShort}</p>
                <p className="text-xs text-gray-500">Basic Plan</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <div className="px-2 py-1.5 text-xs text-gray-500">
              <span className="font-medium">ZK ID:</span>
              <p className="font-mono text-[10px] break-all mt-0.5">{user?.zkId}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" onClick={handleNavClick} data-testid="menu-item-profile">
                <Settings className="w-4 h-4 mr-2" />
                Account Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600" onClick={handleLogout} data-testid="menu-item-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function DashboardHeader({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  
  return (
    <div className="flex-1 flex flex-col">
      <header className="h-16 border-b border-gray-100 bg-white flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <SidebarTrigger data-testid="button-sidebar-toggle" className="text-gray-600 hover:text-[#8F37FF]" />
          <h1 className="text-lg font-semibold hidden sm:block text-gray-900" data-testid="text-page-title">
            {menuItems.find(item => 
              item.url === location || 
              (item.url !== "/dashboard" && location.startsWith(item.url))
            )?.title || "Dashboard"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-gray-600 hover:text-[#8F37FF] hover:bg-[#8F37FF]/10" data-testid="button-notifications">
            <Bell className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-4 md:p-6 bg-gray-50">
        {children}
      </main>
    </div>
  );
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3.5rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex min-h-screen w-full bg-gray-50">
        <DashboardSidebar />
        <DashboardHeader>{children}</DashboardHeader>
      </div>
    </SidebarProvider>
  );
}
