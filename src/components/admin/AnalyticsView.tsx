import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Smile, 
  Meh, 
  Frown, 
  HelpCircle, 
  Plus, 
  Clock, 
  CheckCircle2, 
  X,
  Sparkles,
  Users,
  MessageSquare,
  Calendar,
  Activity,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Area,
  ComposedChart
} from 'recharts';
import { AnalyticsData, DailyEngagementTrend } from '../../types';

interface AnalyticsViewProps {
  analytics: AnalyticsData;
  timeframe: '30d' | '14d' | '7d';
  onTimeframeChange: (tf: '30d' | '14d' | '7d') => void;
  onAddFaqToKb: (query: string, answer: string, category: string) => Promise<boolean>;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  analytics,
  timeframe,
  onTimeframeChange,
  onAddFaqToKb
}) => {
  const [selectedUnanswered, setSelectedUnanswered] = useState<{ id: string; query: string } | null>(null);
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqCategory, setFaqCategory] = useState('Curriculum');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Line chart interactive metric toggle
  const [activeMetric, setActiveMetric] = useState<'all' | 'queries' | 'users'>('all');

  const timeframeDays = timeframe === '7d' ? 7 : timeframe === '14d' ? 14 : 30;

  // Use real backend trend data directly (never generate or randomize)
  const trendData = useMemo(() => {
    if (analytics.dailyTrends && analytics.dailyTrends.length > 0) {
      return analytics.dailyTrends;
    }
    if (analytics.dailyTrends30d && analytics.dailyTrends30d.length > 0) {
      if (timeframe === '7d') return analytics.dailyTrends30d.slice(-7);
      if (timeframe === '14d') return analytics.dailyTrends30d.slice(-14);
      return analytics.dailyTrends30d;
    }
    return [];
  }, [analytics.dailyTrends, analytics.dailyTrends30d, timeframe]);

  // Aggregate statistics computed strictly from real records
  const stats = useMemo(() => {
    const totalQueries = analytics.totalQueriesInRange ?? trendData.reduce((acc, curr) => acc + curr.queries, 0);
    const activeSessions = analytics.activeSessions ?? analytics.activeUsers ?? 0;

    let peakQueries = analytics.peakDailyQueries ?? 0;
    let peakDate = analytics.peakDailyDate ?? '';
    if (peakQueries === 0 && trendData.length > 0) {
      trendData.forEach(item => {
        if (item.queries > peakQueries) {
          peakQueries = item.queries;
          peakDate = item.date;
        }
      });
    }

    const avgQueries = analytics.avgDailyQueries !== undefined
      ? analytics.avgDailyQueries
      : (trendData.length > 0 ? Number((totalQueries / trendData.length).toFixed(1)) : 0);

    return { totalQueries, activeSessions, peakQueries, peakDate, avgQueries };
  }, [analytics, trendData]);

  const totalFeedback = analytics.userSatisfaction.totalFeedback ?? 0;
  const displayQueryCount = analytics.totalQueriesInRange ?? analytics.totalQueries30d ?? 0;

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUnanswered || !faqAnswer.trim()) return;

    setIsSubmitting(true);
    const success = await onAddFaqToKb(selectedUnanswered.query, faqAnswer, faqCategory);
    setIsSubmitting(false);

    if (success) {
      setSelectedUnanswered(null);
      setFaqAnswer('');
    }
  };

  // Custom styled Recharts tooltip
  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0]?.payload as DailyEngagementTrend | undefined;
      return (
        <div className="bg-slate-900/95 backdrop-blur-md text-white p-3.5 rounded-xl shadow-xl border border-slate-700 text-xs space-y-2 min-w-[190px]">
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
            <span className="font-bold text-slate-200">{label}</span>
            <span className="text-[10px] text-slate-400 font-mono">{dataPoint?.fullDate || ''}</span>
          </div>

          <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
              <div key={`entry-${index}`} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span>{entry.name}</span>
                </span>
                <span className="font-mono font-bold text-white text-sm">
                  {entry.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {dataPoint && (
            <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>Ratio:</span>
              <span className="font-mono text-blue-300 font-semibold">
                {(dataPoint.queries / Math.max(1, dataPoint.activeUsers)).toFixed(2)} queries/student
              </span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-purple-600" />
          Analytics & Query Intelligence Dashboard
        </h2>
        <p className="text-xs md:text-sm text-slate-500">
          User satisfaction metrics, frequent inquiry patterns, and knowledge coverage gaps
        </p>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-semibold text-slate-400 uppercase">{timeframeDays}-Day Query Volume</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
              {displayQueryCount.toLocaleString()}
            </h3>
            {analytics.hasPriorPeriodData ? (
              <span
                className={`text-xs font-bold flex items-center gap-0.5 px-2 py-0.5 rounded-md ${
                  analytics.queriesTrendPercent >= 0
                    ? 'text-emerald-600 bg-emerald-50'
                    : 'text-red-600 bg-red-50'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                {analytics.queriesTrendPercent >= 0 ? '+' : ''}
                {analytics.queriesTrendPercent}%
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                {displayQueryCount > 0 ? 'Current window' : '0%'}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {displayQueryCount > 0
              ? `${analytics.successfulQueries ?? displayQueryCount} succeeded • ${analytics.failedQueries ?? 0} failed/unverified`
              : 'No queries recorded in this period'}
          </p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-semibold text-slate-400 uppercase">Average Latency</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-blue-600 font-['Plus_Jakarta_Sans']">
              {analytics.avgResponseTimeSec}s
            </h3>
            <span className="text-xs font-medium text-slate-500">
              P95: {analytics.p95ResponseTimeSec ?? 0}s
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {displayQueryCount > 0
              ? `Mean across ${displayQueryCount} queries (${analytics.avgLatencyMs ?? Math.round(analytics.avgResponseTimeSec * 1000)}ms)`
              : 'No data available'}
          </p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-semibold text-slate-400 uppercase">User Satisfaction</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-emerald-600 font-['Plus_Jakarta_Sans']">
              {analytics.userSatisfaction.positive}%
            </h3>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                totalFeedback > 0
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-slate-500 bg-slate-100'
              }`}
            >
              {totalFeedback > 0 ? `${totalFeedback} Review${totalFeedback === 1 ? '' : 's'}` : 'No feedback yet'}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {totalFeedback > 0
              ? `${analytics.userSatisfaction.positiveCount ?? 0} positive • ${analytics.userSatisfaction.negativeCount ?? 0} negative reviews`
              : 'Based on student thumbs up/down reviews'}
          </p>
        </div>
      </div>

      {/* Multi-Day User Engagement & Query Frequency Line Chart */}
      <div id="engagement-trend-card" className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                  User Engagement & Query Frequency Trends
                </h3>
                <p className="text-xs text-slate-500">
                  Daily tracking of chatbot inquiries and active sessions over the last {timeframeDays} days
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Chart Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Metric Filter */}
            <div id="metric-filter-group" className="inline-flex rounded-lg bg-slate-100 p-1 text-xs">
              <button
                id="filter-metric-all"
                onClick={() => setActiveMetric('all')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  activeMetric === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Both Metrics
              </button>
              <button
                id="filter-metric-queries"
                onClick={() => setActiveMetric('queries')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  activeMetric === 'queries'
                    ? 'bg-white text-blue-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Queries Only
              </button>
              <button
                id="filter-metric-users"
                onClick={() => setActiveMetric('users')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  activeMetric === 'users'
                    ? 'bg-white text-emerald-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Active Sessions
              </button>
            </div>

            {/* Timeframe Filter */}
            <div id="timeframe-filter-group" className="inline-flex rounded-lg bg-slate-100 p-1 text-xs">
              <button
                id="filter-time-30d"
                onClick={() => onTimeframeChange('30d')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  timeframe === '30d'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                30D
              </button>
              <button
                id="filter-time-14d"
                onClick={() => onTimeframeChange('14d')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  timeframe === '14d'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                14D
              </button>
              <button
                id="filter-time-7d"
                onClick={() => onTimeframeChange('7d')}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  timeframe === '7d'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                7D
              </button>
            </div>
          </div>
        </div>

        {/* Aggregate Stat Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 space-y-0.5">
            <div className="flex items-center justify-between text-blue-600">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Window Queries</span>
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
            <p className="text-xl font-extrabold text-blue-900 font-mono">
              {stats.totalQueries.toLocaleString()}
            </p>
            <p className="text-[10px] text-blue-700/80">Inquiries across {timeframe.toUpperCase()}</p>
          </div>

          <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 space-y-0.5">
            <div className="flex items-center justify-between text-emerald-600">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Active Sessions</span>
              <Users className="w-3.5 h-3.5" />
            </div>
            <p className="text-xl font-extrabold text-emerald-900 font-mono">
              {stats.activeSessions.toLocaleString()}
            </p>
            <p className="text-[10px] text-emerald-700/80">Distinct chat sessions</p>
          </div>

          <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100 space-y-0.5">
            <div className="flex items-center justify-between text-purple-600">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Peak Daily Volume</span>
              <Activity className="w-3.5 h-3.5" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <p className="text-xl font-extrabold text-purple-900 font-mono">{stats.peakQueries}</p>
              <span className="text-[10px] text-purple-700 font-medium">
                {stats.peakQueries > 0 && stats.peakDate ? `on ${stats.peakDate}` : 'No data available'}
              </span>
            </div>
            <p className="text-[10px] text-purple-700/80">Highest single-day spike</p>
          </div>

          <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100 space-y-0.5">
            <div className="flex items-center justify-between text-amber-600">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Daily Velocity</span>
              <Zap className="w-3.5 h-3.5" />
            </div>
            <p className="text-xl font-extrabold text-amber-900 font-mono">
              {stats.avgQueries}
            </p>
            <p className="text-[10px] text-amber-700/80">Inquiries per calendar day</p>
          </div>
        </div>

        {/* Recharts Responsive Line Chart */}
        <div id="trend-line-chart-container" className="w-full h-80 min-h-[320px]">
          {trendData.length === 0 || stats.totalQueries === 0 ? (
            <div className="h-full w-full flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 text-center p-6 space-y-2">
              <BarChart3 className="w-8 h-8 text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">No data available</p>
              <p className="text-xs text-slate-400 max-w-sm">
                No chatbot queries have been recorded during the last {timeframeDays} days. Submit a question in the chat view to track real daily trends.
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trendData} margin={{ top: 10, right: 12, left: -14, bottom: 0 }}>
                <defs>
                  <linearGradient id="queriesGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="usersGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.16} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />

                <XAxis 
                  dataKey="date" 
                  tickLine={false} 
                  axisLine={{ stroke: '#E2E8F0' }} 
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  dy={6}
                />
                <YAxis 
                  allowDecimals={false}
                  tickLine={false} 
                  axisLine={{ stroke: '#E2E8F0' }} 
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  dx={-4}
                />

                <Tooltip content={<CustomChartTooltip />} />

                <Legend 
                  verticalAlign="top" 
                  align="right" 
                  height={32}
                  iconType="circle"
                  wrapperStyle={{ paddingBottom: '8px', fontSize: '12px' }}
                />

                {(activeMetric === 'all' || activeMetric === 'queries') && (
                  <Area 
                    type="monotone" 
                    dataKey="queries" 
                    stroke="none" 
                    fill="url(#queriesGlow)" 
                    legendType="none"
                  />
                )}

                {(activeMetric === 'all' || activeMetric === 'users') && (
                  <Area 
                    type="monotone" 
                    dataKey="activeUsers" 
                    stroke="none" 
                    fill="url(#usersGlow)" 
                    legendType="none"
                  />
                )}

                {(activeMetric === 'all' || activeMetric === 'queries') && (
                  <Line
                    type="monotone"
                    dataKey="queries"
                    name="Query Frequency"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#2563EB', strokeWidth: 1.5, stroke: '#FFFFFF' }}
                    activeDot={{ r: 6, fill: '#1D4ED8', stroke: '#FFFFFF', strokeWidth: 2 }}
                  />
                )}

                {(activeMetric === 'all' || activeMetric === 'users') && (
                  <Line
                    type="monotone"
                    dataKey="activeUsers"
                    name="Active Sessions"
                    stroke="#059669"
                    strokeWidth={2.5}
                    strokeDasharray="4 4"
                    dot={{ r: 3, fill: '#059669', strokeWidth: 1.5, stroke: '#FFFFFF' }}
                    activeDot={{ r: 6, fill: '#047857', stroke: '#FFFFFF', strokeWidth: 2 }}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Contextual Institutional Insight Footer */}
        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
          <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
          <span>
            <strong>Campus Interaction Cycle:</strong> Query volume peaks coincide with CIAT Internal Exam schedules, SAMVIDHA autonomous result publishing, and PAT pre-placement drives.
          </span>
        </div>
      </div>

      {/* Grid: Topic Popularity & User Satisfaction */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topic Popularity (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                Inquiry Topic Distribution
              </h3>
              <p className="text-xs text-slate-500">Top areas of campus inquiries over the last {timeframeDays} days</p>
            </div>
            <span className="text-xs text-slate-400 font-medium">Ranked by volume</span>
          </div>

          <div className="space-y-3 pt-2">
            {analytics.topicPopularity && analytics.topicPopularity.length > 0 ? (
              analytics.topicPopularity.map((topic, idx) => {
                const maxVal = Math.max(...analytics.topicPopularity.map(t => t.count), 1);
                const percent = Math.min(100, Math.round((topic.count / maxVal) * 100));
                return (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{topic.topic}</span>
                      <span className="font-mono text-slate-600">
                        {topic.count} {topic.count === 1 ? 'question' : 'questions'}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          idx === 0
                            ? 'bg-blue-600'
                            : idx === 1
                            ? 'bg-indigo-500'
                            : idx === 2
                            ? 'bg-emerald-500'
                            : idx === 3
                            ? 'bg-purple-500'
                            : 'bg-amber-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-8 text-center text-xs text-slate-400">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* User Satisfaction Breakdown (1 Col) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
              Feedback Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              {totalFeedback > 0
                ? `${totalFeedback} student evaluation${totalFeedback === 1 ? '' : 's'} in last ${timeframeDays}d`
                : 'No feedback data available yet'}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                <Smile className="w-4 h-4 text-emerald-600" />
                <span>Helpful / Accurate ({analytics.userSatisfaction.positiveCount ?? 0})</span>
              </div>
              <span className="text-sm font-extrabold text-emerald-700 font-mono">
                {analytics.userSatisfaction.positive}%
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Meh className="w-4 h-4 text-slate-500" />
                <span>Neutral ({analytics.userSatisfaction.neutralCount ?? 0})</span>
              </div>
              <span className="text-sm font-extrabold text-slate-700 font-mono">
                {analytics.userSatisfaction.neutral}%
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-red-50 border border-red-100">
              <div className="flex items-center gap-2 text-xs font-bold text-red-800">
                <Frown className="w-4 h-4 text-red-600" />
                <span>Needs Clarification ({analytics.userSatisfaction.negativeCount ?? 0})</span>
              </div>
              <span className="text-sm font-extrabold text-red-700 font-mono">
                {analytics.userSatisfaction.negative}%
              </span>
            </div>
          </div>

          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-[11px] text-blue-900 leading-relaxed">
            <strong>Grounding Guarantee:</strong> RAG engine rejects low-confidence answers and defaults to official department desks.
          </div>
        </div>
      </div>

      {/* Unanswered Queries Backlog */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              Unresolved Campus Inquiries Backlog
            </h3>
            <p className="text-xs text-slate-500">Student questions with low vector coverage or failures. Add verified answers directly to knowledge base.</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {analytics.unansweredQuestions && analytics.unansweredQuestions.length > 0 ? (
            analytics.unansweredQuestions.map((q) => (
              <div key={q.id} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                <div className="space-y-0.5">
                  <p className="font-semibold text-slate-800 text-sm">{q.query}</p>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span>Asked {q.count} {q.count === 1 ? 'time' : 'times'}</span>
                    <span>•</span>
                    <span>{q.timeAgo}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedUnanswered(q)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Add to KB</span>
                </button>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              No data available — all tracked inquiries have been answered or resolved.
            </div>
          )}
        </div>
      </div>

      {/* Add Answer Modal */}
      {selectedUnanswered && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                  Add Verified Institutional Answer
                </h3>
              </div>
              <button
                onClick={() => setSelectedUnanswered(null)}
                className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddFaq} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Student Question
                </label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800">
                  {selectedUnanswered.query}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Category
                </label>
                <select
                  value={faqCategory}
                  onChange={(e) => setFaqCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white outline-none"
                >
                  <option value="Curriculum">Curriculum</option>
                  <option value="Regulations">Regulations</option>
                  <option value="Placements">Placements</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Hostel">Hostel & Transport</option>
                  <option value="Examination">Examination</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Official Answer / Resolution *
                </label>
                <textarea
                  required
                  rows={4}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Type verified resolution, date, contact details, or policy..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedUnanswered(null)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !faqAnswer.trim()}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving to Index...' : 'Index FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
