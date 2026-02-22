import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

type CardColor = 'blue' | 'orange' | 'dark' | 'purple';

interface FloatingCardProps {
    color: CardColor;
    rotation: number;
    icon: LucideIcon;
    label: string;
    animationClass?: string;
    delay?: number;
    className?: string;
}

const colorMap: Record<CardColor, string> = {
    blue: 'bg-brand-blue text-white',
    orange: 'bg-brand-orange text-white',
    dark: 'bg-brand-dark text-white',
    purple: 'bg-brand-purple text-brand-dark',
};

const iconBgMap: Record<CardColor, string> = {
    blue: 'bg-white/20',
    orange: 'bg-white/20',
    dark: 'bg-white/10',
    purple: 'bg-brand-dark/20',
};

export default function FloatingCard({
    color,
    rotation,
    icon: Icon,
    label,
    delay = 0,
    className = '',
}: FloatingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: 'easeOut' }}
            whileHover={{ scale: 1.07, zIndex: 20 }}
            style={{ rotate: rotation }}
            className={`
        inline-flex items-center gap-3 px-5 py-3.5
        rounded-full shadow-xl cursor-pointer select-none
        ${colorMap[color]} ${className}
      `}
        >
            <span className={`flex items-center justify-center w-9 h-9 rounded-full ${iconBgMap[color]}`}>
                <Icon size={20} strokeWidth={1.8} />
            </span>
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">{label}</span>
        </motion.div>
    );
}
