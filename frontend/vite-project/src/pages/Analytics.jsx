import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Info, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

const COLORS = ["#22D3EE", "#818CF8", "#F43F5E", "#FB923C"];

export default function Analytics() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get(`/dashboard/${user.id}`); // Using dashboard data for global analytics overview
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchAnalytics();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
      </div>
    );
  }

  const { summary, sessions, peakFocus } = data || {};

  // Map session history to trend data
  const trendData = sessions?.length > 0 
    ? sessions.slice(0, 7).reverse().map(s => ({
        day: new Date(s.createdAt).toLocaleDateString([], { weekday: 'short' }),
        score: s.attentionScore || 0
      }))
    : [{ day: "N/A", score: 0 }];

  // Mock engagement data based on available categories in videos
  const categories = sessions?.reduce((acc, s) => {
    const cat = s.video?.category || "Neutral";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {}) || {};

  const engagementData = Object.keys(categories).map((cat, i) => ({
    category: cat,
    value: categories[cat],
    color: COLORS[i % COLORS.length]
  }));

  return (
    <div className="space-y-12">
      {/* Header */}
      <section>
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
            Attention <span className="text-primary glow-text">Insights</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Deep dive into your behavioral patterns and interaction trends.
          </p>
        </motion.div>
      </section>

      {/* Main Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Trend */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-premium rounded-[2.5rem] p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <TrendingUp className="text-primary" />
              Focus Trend
            </h2>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis dataKey="day" stroke="#64748B" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" tickLine={false} axisLine={false} />
                <Tooltip 
                   cursor={{fill: 'rgba(255,255,255,0.05)'}}
                   contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px' }}
                />
                <Bar dataKey="score" fill="#22D3EE" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Content Distribution */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-premium rounded-[2.5rem] p-8 flex flex-col"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Sparkles className="text-accent" />
            Content Domain
          </h2>
          
          <div className="flex-grow flex items-center justify-center">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={engagementData.length > 0 ? engagementData : [{ category: "No Data", value: 1, color: "#1E293B" }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {engagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
             {engagementData.map((item, i) => (
               <div key={i} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                 <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.category}</span>
               </div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* Insight Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Info, title: "Cognitive Load", value: summary?.avgAttention > 80 ? "High" : "Optimal", desc: "Your brain remains engaged during long sessions." },
          { icon: AlertCircle, title: "Peak Time", value: peakFocus?.time || "--", desc: "Maximum focus usually achieved at this hour." },
          { icon: TrendingUp, title: "Drift Points", value: sessions?.length > 0 ? sessions[0].watchTime + "m" : "--", desc: "Longest continuous attention stretch recorded." }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + (i * 0.1) }}
            className="glass-premium rounded-[2rem] p-6 text-center border-t-4 border-primary/20"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 mx-auto flex items-center justify-center mb-4">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-muted-foreground text-sm uppercase tracking-widest mb-1">{stat.title}</h3>
            <p className="text-3xl font-black mb-2">{stat.value}</p>
            <p className="text-xs text-muted-foreground italic">{stat.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
