import React, { useState, useMemo } from 'react';
import { SYLLABUS } from '../constants';
import { Search, BookA } from 'lucide-react';

export const GlossaryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Flatten all glossary terms into a single array
  const allTerms = useMemo(() => {
    return SYLLABUS.flatMap(lecture => lecture.glossary.map(term => ({
      ...term,
      lectureTitle: lecture.title
    })));
  }, []);

  const filteredTerms = allTerms.filter(term => 
    term.term.includes(searchTerm) || 
    term.termEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.definition.includes(searchTerm)
  );

  return (
    <div className="space-y-6 pb-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2 font-serif">قاموس المصطلحات</h2>
        <p className="text-slate-500">مرجع شامل لمصطلحات علم النفس الدينامي</p>
      </div>

      <div className="relative max-w-xl mx-auto mb-8">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث عن مصطلح (عربي أو إنجليزي)..."
          className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
        />
        <Search className="absolute right-4 top-3.5 text-slate-400 w-5 h-5" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTerms.length > 0 ? (
          filteredTerms.map((term, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-slate-800 group-hover:text-indigo-700 transition-colors">{term.term}</h3>
                <span className="text-xs font-mono font-medium text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">
                  {term.termEn}
                </span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                {term.definition}
              </p>
              <div className="pt-3 border-t border-slate-50 flex items-center gap-2 text-xs text-slate-400">
                <BookA size={14} />
                <span>{term.lectureTitle}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-slate-400">
            <p>لا توجد نتائج مطابقة لبحثك.</p>
          </div>
        )}
      </div>
    </div>
  );
};
