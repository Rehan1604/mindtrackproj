import { motion } from "framer-motion";

export default function MetricCard({ title, value, icon: Icon, description, trend, trendValue }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-premium rounded-3xl p-6 relative group overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Icon className="w-6 h-6" />
          </div>
          {trend && (
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${
              trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
            }`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}%
            </span>
          )}
        </div>

        <h3 className="text-muted-foreground text-sm font-medium uppercase tracking-wider mb-1">
          {title}
        </h3>
        
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tracking-tight glow-text">
            {value}
          </span>
          {description && (
            <span className="text-xs text-muted-foreground italic">
              {description}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
