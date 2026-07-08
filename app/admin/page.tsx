import Link from 'next/link';
import { Activity, BookOpenText, Database, ShieldCheck, UserRound } from 'lucide-react';
import { requireAdmin } from '@/lib/auth/guards';
import { getAdminOverview } from '@/lib/auth/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function formatDate(value?: string): string {
  if (!value) return '尚無';
  return new Date(value).toLocaleString('zh-TW');
}

export default async function AdminPage() {
  const admin = await requireAdmin();
  const overview = await getAdminOverview();
  const userById = new Map(overview.users.map(user => [user.id, user]));
  const statsByUser = overview.users.map(user => ({
    user,
    readings: overview.readings.filter(reading => reading.userId === user.id).length,
    journals: overview.journals.filter(journal => journal.userId === user.id).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/5 pb-6">
        <div className="space-y-2">
          <span className="text-[10px] tracking-[0.2em] text-mystic-gold uppercase font-serif flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Admin Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif text-moon-ivory text-glow">
            後台管理
          </h1>
          <p className="text-xs text-moon-ivory/60 leading-relaxed max-w-2xl">
            目前登入管理者：{admin.name}。此頁直接讀取伺服器端資料層，只有 admin 角色可進入。
          </p>
        </div>

        <Link
          href="/history"
          className="px-4 py-2 rounded-xl text-xs font-bold font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all inline-flex items-center justify-center gap-2"
        >
          <BookOpenText className="w-4 h-4" />
          返回占卜紀錄
        </Link>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '使用者', value: overview.users.length, icon: UserRound },
          { label: '占卜紀錄', value: overview.readings.length, icon: BookOpenText },
          { label: '反思日誌', value: overview.journals.length, icon: Database },
          { label: '活動紀錄', value: overview.activity.length, icon: Activity },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="glass-panel rounded-2xl p-5 border border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-moon-ivory/50 font-serif">{item.label}</span>
                <Icon className="w-4 h-4 text-mystic-gold" />
              </div>
              <p className="text-3xl font-serif text-mystic-gold mt-3">{item.value}</p>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h2 className="text-sm font-bold font-serif text-mystic-gold">使用者與使用量</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-moon-ivory/40 border-b border-white/5">
                <tr>
                  <th className="px-5 py-3 font-medium">使用者</th>
                  <th className="px-5 py-3 font-medium">角色</th>
                  <th className="px-5 py-3 font-medium">占卜</th>
                  <th className="px-5 py-3 font-medium">日誌</th>
                  <th className="px-5 py-3 font-medium">最後登入</th>
                </tr>
              </thead>
              <tbody>
                {statsByUser.map(({ user, readings, journals }) => (
                  <tr key={user.id} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3">
                      <div className="space-y-0.5">
                        <p className="font-bold text-moon-ivory">{user.name}</p>
                        <p className="text-moon-ivory/40">{user.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-2 py-1 rounded-md border border-mystic-gold/20 text-mystic-gold bg-mystic-gold/5">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-moon-ivory/70">{readings}</td>
                    <td className="px-5 py-3 text-moon-ivory/70">{journals}</td>
                    <td className="px-5 py-3 text-moon-ivory/50">{formatDate(user.lastLoginAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h2 className="text-sm font-bold font-serif text-mystic-gold">近期活動</h2>
          </div>
          <div className="divide-y divide-white/5 max-h-[520px] overflow-y-auto">
            {overview.activity.length > 0 ? (
              overview.activity.slice(0, 16).map(entry => {
                const user = entry.userId ? userById.get(entry.userId) : null;
                return (
                  <div key={entry.id} className="px-5 py-3 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-moon-ivory">{entry.action}</span>
                      <span className="text-[10px] text-moon-ivory/40 shrink-0">
                        {formatDate(entry.createdAt)}
                      </span>
                    </div>
                    <p className="text-[11px] text-moon-ivory/45">
                      {user ? `${user.name} / ${user.email}` : '系統'}
                    </p>
                  </div>
                );
              })
            ) : (
              <p className="px-5 py-10 text-center text-xs text-moon-ivory/40">尚無活動紀錄</p>
            )}
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h2 className="text-sm font-bold font-serif text-mystic-gold">近期占卜紀錄</h2>
        </div>
        <div className="divide-y divide-white/5">
          {overview.readings.slice(0, 12).map(reading => {
            const owner = reading.userId ? userById.get(reading.userId) : null;
            return (
              <div key={reading.id} className="px-5 py-4 space-y-1">
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-serif text-moon-ivory truncate">「 {reading.question} 」</p>
                  <p className="text-[11px] text-moon-ivory/45">
                    {owner?.email || '未知使用者'} ｜ {reading.spreadId} ｜ {formatDate(reading.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
          {overview.readings.length === 0 && (
            <p className="px-5 py-10 text-center text-xs text-moon-ivory/40">尚無占卜紀錄</p>
          )}
        </div>
      </section>
    </div>
  );
}
