import React, { useState, useEffect } from 'react';
import { Cloud } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { user } = useAuth();
  const [time, setTime] = useState(new Date());

  // Get Telegram username if available
  const tg = window.Telegram?.WebApp;
  const tgUsername = tg?.initDataUnsafe?.user?.first_name || user?.username || 'Admin';

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-surface sticky top-0 z-50 px-4 py-3 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm">
          <Cloud className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-lg leading-none tracking-tight text-textPrimary">RedCloud</span>
          <div className="text-[10px] text-textSecondary font-mono mt-0.5">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-textSecondary">{tgUsername}</span>
        </div>
        <span className="text-[9px] text-success font-semibold mt-0.5">SECURE CONNECTION</span>
      </div>
    </header>
  );
}
