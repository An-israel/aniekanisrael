import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/integrations/supabase/client';
import { Briefcase, Mic2, BookOpen, Image, Plus } from 'lucide-react';

interface Stats {
  portfolioCount: number;
  speakingCount: number;
  resourcesCount: number;
  imagesCount: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    portfolioCount: 0,
    speakingCount: 0,
    resourcesCount: 0,
    imagesCount: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [portfolio, speaking, resources, images] = await Promise.all([
      supabase.from('portfolio_projects').select('id', { count: 'exact', head: true }),
      supabase.from('speaking_events').select('id', { count: 'exact', head: true }),
      supabase.from('resources').select('id', { count: 'exact', head: true }),
      supabase.from('site_images').select('id', { count: 'exact', head: true }),
    ]);

    setStats({
      portfolioCount: portfolio.count || 0,
      speakingCount: speaking.count || 0,
      resourcesCount: resources.count || 0,
      imagesCount: images.count || 0,
    });
  };

  const statCards = [
    { label: 'Portfolio Projects', count: stats.portfolioCount, icon: Briefcase, path: '/admin/portfolio', color: 'bg-green-500/10 text-green-600' },
    { label: 'Speaking Events', count: stats.speakingCount, icon: Mic2, path: '/admin/speaking', color: 'bg-yellow-500/10 text-yellow-600' },
    { label: 'Resources', count: stats.resourcesCount, icon: BookOpen, path: '/admin/resources', color: 'bg-blue-500/10 text-blue-600' },
    { label: 'Site Images', count: stats.imagesCount, icon: Image, path: '/admin/images', color: 'bg-purple-500/10 text-purple-600' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to your admin panel. Manage your site content here.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <Link
              key={stat.path}
              to={stat.path}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.count}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/admin/portfolio?new=true"
              className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium text-foreground">Add Project</span>
            </Link>
            <Link
              to="/admin/speaking?new=true"
              className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium text-foreground">Add Event</span>
            </Link>
            <Link
              to="/admin/resources?new=true"
              className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium text-foreground">Add Resource</span>
            </Link>
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <span className="text-lg">🌐</span>
              </div>
              <span className="font-medium text-foreground">View Live Site</span>
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
