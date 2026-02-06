import React, { useState } from 'react';
import { SYLLABUS } from '../constants';
import { ChevronDown, ChevronUp, Book, Target, Key, FileText } from 'lucide-react';

export const LecturesView: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="space-y-6 pb-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2 font-serif">منهج علم النفس الدينامي</h2>
        <p className="text-slate-500">استعراض شامل للمحاضرات والمفاهيم الأساسية</p>
      </div>

      <div className="grid gap-4">
        {SYLLABUS.map((lecture) => (
          <div 
            key={lecture.id}
            className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${
              expandedId === lecture.id ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500/20' : 'border-slate-200 hover:border-indigo-300'
            }`}
          >
            <button
              onClick={() => setExpandedId(expandedId === lecture.id ? null : lecture.id)}
              className="w-full flex items-center justify-between p-5 text-right"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${
                  expandedId === lecture.id ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {lecture.id}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{lecture.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1">{lecture.description}</p>
                </div>
              </div>
              {expandedId === lecture.id ? <ChevronUp className="text-indigo-500" /> : <ChevronDown className="text-slate-400" />}
            </button>

            {expandedId === lecture.id && (
              <div className="px-5 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-2 text-indigo-600 font-bold">
                        <FileText size={18} />
                        <h4>شرح العنوان</h4>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-sm">{lecture.titleExplanation}</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-2 text-emerald-600 font-bold">
                        <Target size={18} />
                        <h4>أهداف المحاضرة</h4>
                      </div>
                      <ul className="space-y-2">
                        {lecture.goals.map((goal, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-2 text-amber-600 font-bold">
                        <Key size={18} />
                        <h4>المفاهيم المفتاحية</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {lecture.keyConcepts.map((concept, idx) => (
                          <span key={idx} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full border border-amber-100">
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-2 mb-2 text-purple-600 font-bold">
                        <Book size={18} />
                        <h4>مصطلحات هامة</h4>
                      </div>
                      <div className="space-y-3">
                        {lecture.glossary.slice(0, 2).map((term, idx) => (
                          <div key={idx} className="text-sm border-b border-slate-50 last:border-0 pb-2 last:pb-0">
                            <div className="flex justify-between items-baseline mb-1">
                              <span className="font-bold text-slate-800">{term.term}</span>
                              <span className="text-xs font-mono text-purple-500 bg-purple-50 px-1 rounded">{term.termEn}</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed">{term.definition}</p>
                          </div>
                        ))}
                        {lecture.glossary.length > 2 && (
                          <p className="text-xs text-center text-purple-500 italic mt-2">المزيد في قسم المصطلحات...</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
