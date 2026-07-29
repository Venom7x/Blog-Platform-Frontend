import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, FileText, CheckCircle2, FileEdit, FolderTree, MessageSquare, Heart } from 'lucide-react';
import { adminService } from '@/services/adminService';
import { categoryService } from '@/services/categoryService';
import StatCard from '@/components/admin/StatCard';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';

const PIE_COLORS = ['#3366ff', '#94b8ff'];

export default function Dashboard() {
  const { data: stats, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => adminService.getDashboardStats(),
  });

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: () => categoryService.getAll() });

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState message="Couldn't load dashboard stats." onRetry={refetch} />;

  const statusData = [
    { name: 'Published', value: stats.publishedPosts },
    { name: 'Draft', value: stats.draftPosts },
  ];

  const categoryData = (categories || [])
    .map((c) => ({ name: c.name, posts: c.postCount }))
    .sort((a, b) => b.posts - a.posts)
    .slice(0, 8);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} icon={Users} />
        <StatCard label="Total Posts" value={stats.totalPosts} icon={FileText} />
        <StatCard label="Published Posts" value={stats.publishedPosts} icon={CheckCircle2} accent="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30" />
        <StatCard label="Draft Posts" value={stats.draftPosts} icon={FileEdit} accent="text-amber-500 bg-amber-50 dark:bg-amber-900/30" />
        <StatCard label="Categories" value={stats.totalCategories} icon={FolderTree} />
        <StatCard label="Comments" value={stats.totalComments} icon={MessageSquare} />
        <StatCard label="Likes" value={stats.totalLikes} icon={Heart} accent="text-red-500 bg-red-50 dark:bg-red-900/30" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-4 font-semibold">Posts by category</h2>
          {categoryData.length === 0 ? (
            <p className="py-10 text-center text-sm text-gray-400">No category data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="posts" fill="#3366ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card p-6">
          <h2 className="mb-4 font-semibold">Published vs. draft</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
                {statusData.map((_, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        Note: the backend currently exposes aggregate totals only (no time-series analytics endpoint), so
        &quot;posts per month&quot; / &quot;user growth&quot; charts aren&apos;t shown here — add a history-tracking endpoint server-side to enable them.
      </p>
    </div>
  );
}
