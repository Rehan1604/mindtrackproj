import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, Brain, Target, Star, PlayCircle, Zap } from "lucide-react";
import MetricCard from "../components/MetricCard";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await api.get(`/dashboard/${user.id}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboard();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
      </div>
    );
  }

  const { summary, peakFocus, recommendations, sessions } = data || {};

  // Map backend stats to UI metrics
  const metrics = [
    { 
      title: "Watch Time", 
      value: `${summary?.totalWatchTime || 0}m`, 
      icon: Clock, 
      description: "Total tracked time"
    },
    { 
      title: "Avg Attention", 
      value: `${Math.round(summary?.avgAttention || 0)}%`, 
      icon: Brain, 
      description: "Focus consistency"
    },
    { 
      title: "Sessions", 
      value: summary?.totalSessions || 0, 
      icon: Target, 
      description: "Completed sessions"
    },
    { 
      title: "Peak Focus", 
      value: peakFocus?.score || "--", 
      icon: Star, 
      description: "Max score detected"
    },
  ];

  // Example chart data from sessions or dummy if empty
  const chartData = sessions?.length > 0 
    ? sessions.slice(0, 7).reverse().map(s => ({
        time: new Date(s.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        score: s.attentionScore || 0
      }))
    : [
        { time: "00:00", score: 0 },
        { time: "12:00", score: 0 },
      ];

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
            Focus <span className="text-primary glow-text">Overview</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Welcome back, {user?.name}. Your attention data is live and processed.
          </p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-bold shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all flex items-center gap-3"
        >
          <PlayCircle className="w-6 h-6" />
          Start New Session
        </motion.button>
      </section>

      {/* Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <MetricCard key={i} {...m} />
        ))}
      </section>

      {/* Main Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Focus Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-premium rounded-[2.5rem] p-8 min-h-[400px]"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Attention Flow</h2>
            <div className="flex gap-2 items-center">
              <span className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">Session History</span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px' }}
                  itemStyle={{ color: '#22D3EE' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#22D3EE" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Peak Focus Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-premium rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 animate-pulse" />
          
          <div className="relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-primary/30 flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin" style={{ animationDuration: '3s' }} />
              <Zap className="w-10 h-10 text-primary animate-glow-pulse" />
            </div>
            
            <h2 className="text-2xl font-bold mb-2">Prime Focus Zone</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Your maximum concentration was detected at {peakFocus?.time || "--"}.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 w-full">
              <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Attention Score</span>
              <span className="text-4xl font-black text-primary">{Math.round(peakFocus?.score || 0)}%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Insights List */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-premium rounded-[2.5rem] p-8"
      >
        <h2 className="text-2xl font-bold mb-6">AI Focus Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(recommendations?.length > 0 ? recommendations : [
            { message: "Start your first session to get personalized AI focus tips." }
          ]).map((rec, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                <Brain className="w-4 h-4 text-accent" />
              </div>
              <p className="text-sm font-medium leading-relaxed italic text-muted-foreground">
                "{rec.message}"
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
