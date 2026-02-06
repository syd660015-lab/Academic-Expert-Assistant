import React, { useState } from 'react';
import { AppView } from '../types';
import { 
  MessageSquare, 
  BookOpen, 
  Ruler, 
  BrainCircuit, 
  Library, 
  Gamepad2, 
  Menu, 
  X,
  GraduationCap
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: AppView.CHAT, label: 'المساعد الذكي', icon: MessageSquare },
    { id: AppView.LECTURES, label: 'المحاضرات', icon: BookOpen },
    { id: AppView.MEASUREMENT, label: 'القياس النفسي', icon: Ruler },
    { id: AppView.QUIZ, label: 'اختبارات', icon: BrainCircuit },
    { id: AppView.GLOSSARY, label: 'المصطلحات', icon: Library },
    { id: AppView.GAMES, label: 'ألعاب تعليمية', icon: Gamepad2 },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans text-slate-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-indigo-600" />
          <h1 className="font-bold text-lg text-slate-800">المساعد الأكاديمي</h1>
        </div>
        <button onClick={toggleSidebar} className="p-2 hover:bg-slate-100 rounded-lg">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 right-0 z-30 w-64 bg-white border-l border-slate-200 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-100 hidden md:flex items-center gap-3">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800">المساعد الأكاديمي</h1>
            <p className="text-xs text-slate-500">د. أحمد حمدي عاشور</p>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white text-center">
            <p className="text-sm font-medium opacity-90">جامعة العريش</p>
            <p className="text-xs opacity-75 mt-1">كلية الآداب</p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] md:h-screen bg-slate-50/50">
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
