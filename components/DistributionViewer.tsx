'use client';

import { Question, EmpiricalDistribution } from '@/lib/types';
import { calculateEmpiricalDistribution } from '@/lib/monteCarlo';

interface DistributionViewerProps {
  questions: Question[];
  data: any[];
}

export default function DistributionViewer({ questions, data }: DistributionViewerProps) {
  if (!data || data.length === 0 || !questions || questions.length === 0) {
    return null;
  }

  const getCategories = (question: Question): string[] => {
    switch (question.type) {
      case 'likert5':
        return ['1', '2', '3', '4', '5'];
      case 'likert3':
        return ['1', '2', '3'];
      case 'binary':
        return question.categories && question.categories.length === 2 
          ? question.categories 
          : ['Evet', 'Hayır'];
      case 'multicategory':
        return question.categories || [];
      default:
        return [];
    }
  };

  const getDistribution = (question: Question): EmpiricalDistribution | null => {
    const categories = getCategories(question);
    if (categories.length === 0) return null;
    
    try {
      return calculateEmpiricalDistribution(data, question.id, categories);
    } catch {
      return null;
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Yüklenen Verinin Dağılımları</h3>
      <div className="space-y-4">
        {questions.map((question) => {
          const dist = getDistribution(question);
          if (!dist) return null;

          const maxFreq = Math.max(...dist.probabilities.map((p, i) => {
            const freq = Math.round(p * data.length);
            return freq;
          }));

          return (
            <div key={question.id} className="p-4 border rounded-lg bg-white">
              <div className="mb-3">
                <h4 className="font-medium text-gray-900">{question.label || question.id}</h4>
                <p className="text-sm text-gray-500">
                  Toplam {data.length} gözlem • {question.type === 'likert5' && 'Likert 5&apos;li'}
                  {question.type === 'likert3' && 'Likert 3&apos;lü'}
                  {question.type === 'binary' && 'İkili'}
                  {question.type === 'multicategory' && `Çok Kategorili`}
                </p>
              </div>
              
              <div className="space-y-2">
                {dist.categories.map((cat, index) => {
                  const prob = dist.probabilities[index];
                  const freq = Math.round(prob * data.length);
                  const percentage = (prob * 100).toFixed(1);
                  const barWidth = maxFreq > 0 ? (freq / maxFreq) * 100 : 0;

                  return (
                    <div key={cat} className="flex items-center gap-3">
                      <div className="w-20 text-sm font-medium text-gray-700">
                        {cat}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                            <div
                              className="bg-blue-600 h-full rounded-full transition-all"
                              style={{ width: `${barWidth}%` }}
                            />
                          </div>
                          <div className="w-24 text-right text-sm text-gray-600">
                            {freq} ({percentage}%)
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

