import React from 'react';
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { BambooIcon } from "../components/ui/Icons";

export function PlaceholderPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = (path: string) => {
    if (path.includes('honors')) return '凌烟阁 · 勋章殿';
    if (path.includes('skills')) return '尚书省 · 技法库';
    if (path.includes('workflow')) return '门下省 · 律令格式';
    if (path.includes('bridge')) return '天津桥 · 跨域星桥';
    if (path.includes('hr')) return '吏部 · 官谱名册';
    if (path.includes('department')) return '六部 · 职司公府';
    return '未央宫 · 建设中';
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-[#1A142A] border-2 border-[var(--color-accent-gold)]/30 rounded-xl p-12 text-center shadow-[0_0_50px_rgba(212,175,55,0.05)] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-accent-gold)]/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-accent-gold)]/50 to-transparent"></div>
        
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center mb-8 opacity-50"
        >
          <BambooIcon className="w-24 h-24 text-[var(--color-accent-gold)]" />
        </motion.div>

        <h1 className="text-3xl font-serif text-[var(--color-accent-gold)] mb-4">
          {getPageTitle(location.pathname)}
        </h1>
        
        <p className="text-[var(--color-text-secondary)] font-serif text-lg leading-loose mb-10 max-w-lg mx-auto">
          工部巧匠正在连夜修缮此殿。<br />
          飞檐斗拱尚未合拢，请诸位上官移步他处暂歇，<br />
          静候来日紫微城金碧辉煌之时。
        </p>

        <div className="flex justify-center gap-6">
          <button 
            onClick={() => navigate('/court')}
            className="px-6 py-2.5 bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] font-medium font-serif rounded shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:bg-[#E5C158] transition-all hover:scale-105"
          >
            起驾回朝 (大盘)
          </button>
          <button 
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)]/50 font-medium font-serif rounded hover:bg-[var(--color-accent-gold)]/10 transition-all"
          >
            原路退回
          </button>
        </div>
      </motion.div>
    </div>
  );
}
