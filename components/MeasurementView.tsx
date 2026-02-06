import React, { useState } from 'react';
import { Calculator, Info, TrendingUp } from 'lucide-react';

export const MeasurementView: React.FC = () => {
  // Z-Score Calculator State
  const [rawScore, setRawScore] = useState<string>('');
  const [mean, setMean] = useState<string>('');
  const [stdDev, setStdDev] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const calculateZScore = () => {
    const x = parseFloat(rawScore);
    const m = parseFloat(mean);
    const s = parseFloat(stdDev);

    if (!isNaN(x) && !isNaN(m) && !isNaN(s) && s !== 0) {
      const z = (x - m) / s;
      setResult(z);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-2 font-serif">القياس النفسي</h2>
        <p className="text-slate-500">أدوات وتطبيقات إحصائية في علم النفس</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Z-Score Calculator */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Calculator size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-800">حاسبة الدرجة المعيارية (Z-Score)</h3>
              <p className="text-xs text-slate-500">تستخدم لتحديد موقع الدرجة بالنسبة للمتوسط</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الدرجة الخام (X)</label>
              <input 
                type="number" 
                value={rawScore}
                onChange={(e) => setRawScore(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="أدخل الدرجة..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">المتوسط (M)</label>
                <input 
                  type="number" 
                  value={mean}
                  onChange={(e) => setMean(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">الانحراف المعياري (SD)</label>
                <input 
                  type="number" 
                  value={stdDev}
                  onChange={(e) => setStdDev(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="1"
                />
              </div>
            </div>

            <button 
              onClick={calculateZScore}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              احسب النتيجة
            </button>

            {result !== null && (
              <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 text-center animate-in fade-in slide-in-from-top-2">
                <span className="text-sm text-blue-600 block mb-1">الدرجة المعيارية</span>
                <span className="text-3xl font-bold text-blue-800" dir="ltr">Z = {result.toFixed(2)}</span>
                <p className="text-xs text-blue-500 mt-2">
                  {result > 0 ? "أعلى من المتوسط" : result < 0 ? "أقل من المتوسط" : "مساوٍ للمتوسط"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <Info size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-800">مفاهيم القياس</h3>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p><strong className="text-slate-800">الصدق (Validity):</strong> أن يقيس الاختبار ما وضع لقياسه فعلاً.</p>
              <p><strong className="text-slate-800">الثبات (Reliability):</strong> أن يعطي الاختبار نتائج متسقة عند إعادته.</p>
              <p><strong className="text-slate-800">الموضوعية (Objectivity):</strong> عدم تأثر النتائج بشخصية المصحح.</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-lg mb-2">المنحنى الاعتدالي</h3>
                <p className="text-indigo-100 text-sm leading-relaxed opacity-90">
                  تتوزع معظم السمات النفسية توزيعاً اعتدالياً، حيث يتمركز 68% من الأفراد بين -1 و +1 انحراف معياري حول المتوسط.
                </p>
              </div>
              <TrendingUp className="w-12 h-12 opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
