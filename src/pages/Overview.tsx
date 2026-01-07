import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowDownLeft,
  ArrowUpRight,
  MessageSquare,
  Clock,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { mockDashboardMetrics, Channel } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';

const channelColors: Record<Channel, string> = {
  whatsapp: 'hsl(142, 70%, 45%)',
  instagram: 'hsl(326, 78%, 55%)',
  facebook: 'hsl(221, 44%, 41%)',
  email: 'hsl(220, 14%, 46%)',
  website: 'hsl(234, 89%, 63%)',
};

const channelLabels: Record<Channel, string> = {
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  facebook: 'Facebook',
  email: 'Email',
  website: 'Website',
};

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ComponentType<{ className?: string }>;
  subtitle?: string;
}

function MetricCard({ title, value, change, icon: Icon, subtitle }: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card className="metric-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold font-display">{value}</div>
        {change !== undefined && (
          <p className={`text-xs flex items-center gap-1 mt-1 ${isPositive ? 'text-success' : 'text-destructive'}`}>
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {isPositive ? '+' : ''}{change}% from last period
          </p>
        )}
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </CardContent>
    </Card>
  );
}

export default function OverviewPage() {
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d'>('7d');
  const metrics = mockDashboardMetrics;

  // Generate chart data
  const chartData = useMemo(() => {
    const days = dateRange === 'today' ? 24 : dateRange === '7d' ? 7 : 30;
    return Array.from({ length: days }, (_, i) => {
      const label = dateRange === 'today' 
        ? `${i}:00`
        : new Date(Date.now() - (days - 1 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      return {
        name: label,
        inbound: Math.floor(Math.random() * 50 + 20),
        outbound: Math.floor(Math.random() * 40 + 15),
      };
    });
  }, [dateRange]);

  // Channel breakdown for pie chart
  const pieData = useMemo(() => {
    return Object.entries(metrics.channelBreakdown).map(([channel, data]) => ({
      name: channelLabels[channel as Channel],
      value: data.inbound + data.outbound,
      color: channelColors[channel as Channel],
    }));
  }, [metrics]);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Overview</h1>
          <p className="text-muted-foreground mt-1">Monitor your messaging performance</p>
        </div>
        <Tabs value={dateRange} onValueChange={(v) => setDateRange(v as typeof dateRange)}>
          <TabsList>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="7d">7 Days</TabsTrigger>
            <TabsTrigger value="30d">30 Days</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Inbound Messages"
          value={metrics.inboundMessages}
          change={12}
          icon={ArrowDownLeft}
        />
        <MetricCard
          title="Outbound Messages"
          value={metrics.outboundMessages}
          change={8}
          icon={ArrowUpRight}
        />
        <MetricCard
          title="New Conversations"
          value={metrics.newConversations}
          change={-5}
          icon={MessageSquare}
        />
        <MetricCard
          title="Avg. Response Time"
          value={`${metrics.avgFirstResponseTime}m`}
          change={-15}
          icon={Clock}
          subtitle={`Median: ${metrics.medianFirstResponseTime}m`}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Message Volume Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Message Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="inboundGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(234, 89%, 63%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(234, 89%, 63%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="outboundGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="inbound"
                    stroke="hsl(234, 89%, 63%)"
                    strokeWidth={2}
                    fill="url(#inboundGradient)"
                    name="Inbound"
                  />
                  <Area
                    type="monotone"
                    dataKey="outbound"
                    stroke="hsl(172, 66%, 50%)"
                    strokeWidth={2}
                    fill="url(#outboundGradient)"
                    name="Outbound"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Channel Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">By Channel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {pieData.map((channel) => (
                <div key={channel.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: channel.color }}
                    />
                    <span>{channel.name}</span>
                  </div>
                  <span className="font-medium">{channel.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Open Conversations */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Open Conversations</CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            <p>{metrics.openConversations} conversations need attention</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
