import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Maximize2, X, Send, Mic, Trash2 } from "lucide-react";

export function AIAssistantHub() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("对话");
  const [messages, setMessages] = useState([
    { id: 1, type: "user", text: "查看集群状态" },
    { id: 2, type: "assistant", role: "天枢", text: "【圣旨】\n朕已阅。着中书省即刻草拟方案，门下省严加审议\n— 天子御批" }
  ]);
  const [input, setInput] = useState("");

  const roles = ["帝", "太", "中", "门", "尚", "户", "礼", "兵", "刑", "工", "吏", "早"];
  const tabs = ["对话", "命令", "提示词", "配置"];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), type: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        type: "assistant", 
        role: "天枢", 
        text: "臣已收到旨意，正在处理中..." 
      }]);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 w-14 h-14 rounded bg-gradient-to-br from-[var(--color-accent-gold)] to-[#8B7322] shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center justify-center cursor-pointer group z-50 hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-all"
            title="王朝助理"
          >
            <span className="text-2xl">✨</span>
            <div className="absolute top-0 right-0 w-3 h-3 bg-[#4A7065] border-2 border-[var(--color-bg-primary)] rounded-full"></div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-8 w-[520px] h-[680px] bg-[var(--color-bg-primary)]/95 backdrop-blur-xl border border-[var(--color-accent-gold)]/30 rounded-lg shadow-[0_0_60px_rgba(212,175,55,0.1)] flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="h-[52px] border-b border-[var(--color-accent-gold)]/20 flex items-center justify-between px-4 bg-[#1A1F2E]">
              <div className="flex items-center gap-3">
                <span className="text-xl">🔶</span>
                <div>
                  <h3 className="font-serif text-[var(--color-accent-gold)] font-bold text-sm">天枢 · Navigator</h3>
                  <p className="text-[10px] text-[var(--color-text-secondary)]">Model: GPT-4o · 全局调度就绪 · 4命令</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                <button className="hover:text-[var(--color-accent-gold)] transition-colors p-1"><Trash2 size={16} /></button>
                <button className="hover:text-[var(--color-accent-gold)] transition-colors p-1"><Maximize2 size={16} /></button>
                <button onClick={() => setIsOpen(false)} className="hover:text-[var(--color-accent-gold)] transition-colors p-1"><X size={16} /></button>
              </div>
            </div>

            {/* Roles Bar */}
            <div className="h-10 border-b border-[var(--color-accent-gold)]/10 flex items-center px-2 gap-2 overflow-x-auto hide-scrollbar bg-[#1A1F2E]/50">
              {roles.map(role => (
                <button key={role} className="w-8 h-8 shrink-0 rounded flex items-center justify-center bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 text-xs font-serif hover:bg-[var(--color-accent-gold)]/10 hover:border-[var(--color-accent-gold)]/50 transition-all">
                  {role}
                </button>
              ))}
            </div>

            {/* Tabs */}
            <div className="h-9 flex border-b border-[var(--color-accent-gold)]/10 px-4 gap-6 bg-[#1A1F2E]/30">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs h-full border-b-2 transition-colors ${activeTab === tab ? 'border-[var(--color-accent-gold)] text-[var(--color-accent-gold)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.type === 'user' ? (
                    <div className="bg-[var(--color-accent-gold)]/10 border border-[var(--color-accent-gold)]/20 text-[var(--color-text-primary)] px-4 py-3 rounded-2xl rounded-br-none max-w-[85%] text-sm">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-text-secondary)]/30 text-[var(--color-text-primary)] px-4 py-3 rounded-2xl rounded-bl-none max-w-[85%] text-sm relative">
                      <div className="text-[var(--color-accent-gold)] text-xs font-serif mb-1 flex items-center gap-1">
                        <span className="w-4 h-4 rounded-full bg-[var(--color-bg-primary)] flex items-center justify-center text-[10px]">✨</span>
                        {msg.role}
                      </div>
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      <div className="mt-2 flex justify-end">
                        <button className="text-[10px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] flex items-center gap-1 bg-[var(--color-bg-primary)] px-2 py-1 rounded">
                          📋 复制
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="h-14 border-t border-[var(--color-accent-gold)]/20 flex items-center px-3 gap-2 bg-[#1A1F2E]">
              <button className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] p-2 transition-colors">
                <Mic size={18} />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入旨意... (Enter发送)"
                className="flex-1 bg-transparent text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-secondary)]"
              />
              <button 
                onClick={handleSend}
                className="bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] px-4 py-1.5 rounded text-sm font-medium hover:bg-[#E5C158] transition-colors flex items-center gap-1"
              >
                发送
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
