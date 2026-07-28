import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Server, Database, ShieldCheck, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Server', path: '/dashboard/server', icon: Server },
  { name: 'DB', path: '/dashboard/database', icon: Database },
  { name: 'Security', path: '/dashboard/security', icon: ShieldCheck },
  { name: 'AI', path: '/dashboard/ai', icon: Bot },
];

export default function BottomNav() {
  const { role } = useAuth();
  
  // Telegram haptic feedback helper
  const tg = window.Telegram?.WebApp;
  
  const handleNavClick = () => {
    if (tg?.HapticFeedback) {
      tg.HapticFeedback.selectionChanged();
    }
  };

  return (
    <nav className="bg-surface fixed bottom-0 left-0 w-full px-2 py-3 flex justify-between items-center border-t border-border z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          end={item.path === '/dashboard'}
          onClick={handleNavClick}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1 w-1/5 transition-all group",
              isActive 
                ? "text-primary transform -translate-y-1 scale-105" 
                : "text-textSecondary hover:text-textPrimary"
            )
          }
        >
          {({ isActive }) => (
            <>
              <item.icon className={cn("w-5 h-5", isActive ? "stroke-primary" : "group-hover:text-textPrimary transition-colors")} />
              <span className="text-[9px] font-medium tracking-wide">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
