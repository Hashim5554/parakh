import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Moon, Sun } from 'lucide-react';
import { ThemeId } from '../types/parakh';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  layoutId?: string;
  compact?: boolean;
}

const ITEMS: {
  id: ThemeId;
  label: string;
  title: string;
  icon: React.FC<{ className?: string }>;
  activeColor: string;
}[] = [
  {
    id: 'midnight',
    label: 'Dark',
    title: 'Midnight Trust (Dark)',
    icon: Moon,
    activeColor: '#38BDF8',
  },
  {
    id: 'daylight',
    label: 'Light',
    title: 'Lab Daylight (Light)',
    icon: Sun,
    activeColor: '#0284C7',
  },
  {
    id: 'amber',
    label: 'Amber',
    title: 'Campus Amber Editorial',
    icon: Flame,
    activeColor: '#EA580C',
  },
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  theme,
  onThemeChange,
  layoutId = 'parakh-theme-pill',
  compact = false,
}) => {
  return (
    <div
      className="relative inline-flex items-center gap-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 shadow-sm backdrop-blur-md"
      role="group"
      aria-label="Choose color theme"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const active = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onThemeChange(item.id)}
            title={item.title}
            aria-label={item.title}
            aria-pressed={active}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full transition-colors duration-200 cursor-pointer ${
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs'
            } font-semibold ${
              active
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] shadow-sm"
                style={{
                  boxShadow: `0 0 18px -4px var(--accent-verify-glow)`,
                }}
              />
            )}
            <span
              style={active ? { color: item.activeColor } : undefined}
              className="inline-flex items-center"
            >
              <Icon
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  active ? 'scale-110' : ''
                }`}
              />
            </span>
            <span className={compact ? 'inline' : 'hidden xl:inline'}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
