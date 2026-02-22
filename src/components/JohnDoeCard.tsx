import { motion } from 'framer-motion';

interface JohnDoeCardProps {
    delay?: number;
    rotation?: number;
    className?: string;
}

export default function JohnDoeCard({ delay = 0.3, rotation = -2, className = '' }: JohnDoeCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: 'easeOut' }}
            whileHover={{ scale: 1.05, zIndex: 20 }}
            style={{ rotate: rotation }}
            className={`
        bg-brand-purple/70 backdrop-blur-sm border border-white/60
        rounded-2xl shadow-xl px-4 py-3 w-52 cursor-pointer ${className}
      `}
        >
            <div className="flex items-start gap-3">
                {/* Orange accent bar */}
                <div className="w-1 h-full min-h-[3.5rem] rounded-full bg-brand-orange flex-shrink-0 mt-0.5" />

                {/* Avatar */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md bg-amber-700 flex items-center justify-center">
                    <span className="text-white text-lg font-bold select-none">J</span>
                </div>

                {/* Text content */}
                <div className="flex-1 min-w-0">
                    <p className="text-brand-dark font-bold text-sm leading-tight">John Doe – Portal</p>
                    <p className="text-brand-dark/70 text-xs mt-1 leading-snug">
                        Hey! Could you please review a document for me?
                    </p>
                    <p className="text-brand-dark/50 text-[10px] mt-1.5 font-medium">MAT-2233 · 2 h ago</p>
                </div>
            </div>
        </motion.div>
    );
}
