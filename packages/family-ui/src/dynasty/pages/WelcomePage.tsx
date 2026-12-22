/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function WelcomePage(): React.ReactElement {
  const roles = [
    { id: 'emperor', name: '皇帝', desc: '天子' },
    { id: 'prince', name: '太子', desc: '储君' },
    { id: 'zhongshu', name: '中书', desc: '草拟' },
    { id: 'menxia', name: '门下', desc: '审议' },
    { id: 'shangshu', name: '尚书', desc: '派发' },
    { id: 'ministries', name: '六部', desc: '执行' },
  ];

  return (
    <div className="fixed inset-0 bg-[var(--color-bg-primary)] overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[var(--color-accent-gold)]/50 to-transparent"></div>

      <div className="absolute top-0 w-full h-[180px] bg-[url('https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc4MTMxNjU3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-10 mix-blend-screen" />
      <div className="absolute bottom-0 w-full h-[200px] bg-[url('https://images.unsplash.com/flagged/photo-1565950978347-ba1cb53b0fef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwY2hpbmVzZSUyMGFyY2hpdGVjdHVyZSUyMG5pZ2h0fGVufDF8fHx8MTc4MTMxNjU5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-10 mix-blend-screen" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-14 h-14 mb-6 text-[var(--color-accent-gold)] flex items-center justify-center">
          <div className="w-full h-full border-4 border-[var(--color-accent-vermillion)] flex items-center justify-center rounded-sm">
            <span className="text-[var(--color-accent-vermillion)] font-serif font-bold text-2xl">
              受命
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-accent-gold)] tracking-[0.2em] mb-4 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
          三省六部 · 敕令
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] font-sans tracking-widest mb-16">
          言启千行代码 · 语枢万物智能
        </p>

        <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
          {roles.map((role, idx) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + idx * 0.1 }}
            >
              <Link
                to="/ai-family/dynasty/court"
                className="group flex flex-col items-center justify-center w-32 h-16 rounded bg-[var(--color-bg-secondary)] border border-transparent hover:border-[var(--color-accent-gold)] transition-all hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(212,175,55,0.15)]"
              >
                <span className="text-[var(--color-text-primary)] font-medium text-sm group-hover:text-[var(--color-accent-gold)] transition-colors">
                  {role.name}
                </span>
                <span className="text-xs text-[var(--color-text-secondary)] mt-1">{role.desc}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 text-xs text-[var(--color-text-secondary)] font-light tracking-widest"
      >
        紫微城 · 洛阳
      </motion.div>
    </div>
  );
}
