import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RefreshCw } from 'lucide-react';

// Sample quiz data (ideally this would come from constants or AI generation)
const SAMPLE_QUIZ = [
  {
    id: 1,
    question: "أي من مكونات الجهاز النفسي يعمل وفق مبدأ اللذة؟",
    options: ["الأنا (Ego)", "الهو (Id)", "الأنا الأعلى (Superego)", "الشعور"],
    correct: 1,
    explanation: "الهو هو الجزء الفطري البدائي الذي يطلب الإشباع الفوري للغرائز دون اعتبار للواقع."
  },
  {
    id: 2,
    question: "ما هي الآلية الدفاعية التي يتم فيها تحويل الطاقة الغريزية إلى أنشطة اجتماعية مفيدة؟",
    options: ["الكبت", "الإسقاط", "الإعلاء / التسامي", "النكوص"],
    correct: 2,
    explanation: "التسامي هو أرقى آليات الدفاع حيث تتحول الطاقة إلى إبداع أو عمل مفيد."
  },
  {
    id: 3,
    question: "ما المقصود بمفهوم 'الثبات' في القياس النفسي؟",
    options: ["أن يقيس الاختبار ما وضع له", "استقرار النتائج عند إعادة التطبيق", "سهولة تطبيق الاختبار", "شمولية الاختبار"],
    correct: 1,
    explanation: "الثبات يعني أن يعطي الاختبار نتائج متقاربة إذا أعيد تطبيقه على نفس الأفراد في ظروف مماثلة."
  }
];

export const QuizView: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const checkAnswer = () => {
    setShowResult(true);
    if (selectedOption === SAMPLE_QUIZ[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < SAMPLE_QUIZ.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">أحسنت!</h2>
          <p className="text-slate-500 mb-6">لقد أتممت الاختبار القصير</p>
          
          <div className="text-4xl font-bold text-indigo-600 mb-8">
            {score} / {SAMPLE_QUIZ.length}
          </div>

          <button 
            onClick={resetQuiz}
            className="flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors"
          >
            <RefreshCw size={18} />
            <span>إعادة الاختبار</span>
          </button>
        </div>
      </div>
    );
  }

  const question = SAMPLE_QUIZ[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-slate-800 font-serif">اختبر معلوماتك</h2>
        <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          سؤال {currentQuestion + 1} من {SAMPLE_QUIZ.length}
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <p className="text-lg font-medium text-slate-800 leading-relaxed">
            {question.question}
          </p>
        </div>

        <div className="p-6 space-y-3">
          {question.options.map((option, idx) => {
            let itemClass = "w-full p-4 rounded-xl border-2 text-right transition-all flex items-center justify-between ";
            
            if (showResult) {
              if (idx === question.correct) {
                itemClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
              } else if (idx === selectedOption) {
                itemClass += "border-red-500 bg-red-50 text-red-700";
              } else {
                itemClass += "border-slate-100 text-slate-400 opacity-50";
              }
            } else {
              if (selectedOption === idx) {
                itemClass += "border-indigo-500 bg-indigo-50 text-indigo-700";
              } else {
                itemClass += "border-slate-100 hover:border-indigo-200 hover:bg-slate-50 text-slate-700";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={showResult}
                className={itemClass}
              >
                <span>{option}</span>
                {showResult && idx === question.correct && <CheckCircle2 size={20} className="text-emerald-500" />}
                {showResult && idx === selectedOption && idx !== question.correct && <XCircle size={20} className="text-red-500" />}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="bg-slate-50 p-6 border-t border-slate-100 animate-in slide-in-from-bottom-2">
            <div className="flex gap-3">
              <HelpCircle className="text-indigo-500 shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-bold text-slate-800 mb-1">توضيح الإجابة</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
          {!showResult ? (
            <button
              onClick={checkAnswer}
              disabled={selectedOption === null}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-lg font-medium transition-colors"
            >
              تحقق من الإجابة
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              {currentQuestion < SAMPLE_QUIZ.length - 1 ? 'السؤال التالي' : 'إنهاء الاختبار'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
