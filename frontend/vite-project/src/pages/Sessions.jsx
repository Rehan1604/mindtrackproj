import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Calendar, Timer, Activity, ExternalLink } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Sessions() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await api.get(`/sessions/user/${user.id}`);
        setSessions(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchSessions();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <section>
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
            Focus <span className="text-primary glow-text">Library</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Revisit your deepest focus moments and analyze your learning journey.
          </p>
        </motion.div>
      </section>

      {/* Sessions Timeline */}
      <div className="relative">
        {/* Timeline Path */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

        <div className="space-y-10">
          {sessions.length > 0 ? (
            sessions.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative md:pl-20 group"
              >
                {/* Timeline Indicator */}
                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary group-hover:scale-150 transition-all hidden md:block z-10" />

                <div className="glass-premium rounded-[2rem] p-6 grid grid-cols-1 lg:grid-cols-4 gap-8 hover:bg-white/[0.08] transition-all">
                  {/* Thumbnail (Mock for now, as backend doesn't store thumbnails yet) */}
                  <div className="relative rounded-2xl overflow-hidden aspect-video">
                    <img 
                      src={`https://img.youtube.com/vi/${session.video?.youtubeId || "dQw4w9WgXcQ"}/maxresdefault.jpg`} 
                      alt={session.video?.title || "Video Session"}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="lg:col-span-2 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-primary mb-2 font-bold uppercase tracking-widest">
                      <Calendar className="w-3 h-3" />
                      {new Date(session.createdAt).toLocaleDateString()}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 line-clamp-2 leading-tight">
                      {session.video?.title || "Youtube Session"}
                    </h3>
                    
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Timer className="w-4 h-4" />
                        {session.watchTime || 0} mins
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Activity className="w-4 h-4" />
                        Focus Completion: {Math.round((session.completion || 0) * 100)}%
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="flex flex-col items-center justify-center lg:border-l border-white/10">
                    <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Attention Score</span>
                    <span className="text-5xl font-black text-primary glow-text">{Math.round(session.attentionScore || 0)}%</span>
                    <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-white transition-colors">
                      Detailed Report <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 glass-premium rounded-[2rem]">
              <p className="text-muted-foreground">No sessions found. Start your first session to see it here!</p>
            </div>
          )}
        </div>
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-8">
        <button className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 text-muted-foreground font-medium transition-all">
          Explore Archive
        </button>
      </div>
    </div>
  );
}
