'use client';

import { GeneratedData } from '@/lib/types';
import { Question } from '@/lib/types';

interface DataTableProps {
  data: GeneratedData[];
  questions: Question[];
}

export default function DataTable({ data, questions }: DataTableProps) {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Henüz veri üretilmedi.
      </div>
    );
  }

  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Soru tanımları bulunamadı.
      </div>
    );
  }

  const displayData = data.slice(0, 100);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-b">
              #
            </th>
            {questions.map((q) => (
              <th
                key={q.id}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-b"
              >
                {q.label || q.id}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {displayData.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900 border-b">
                {index + 1}
              </td>
              {questions.map((q) => {
                const value = row[q.id];
                return (
                  <td
                    key={q.id}
                    className="px-4 py-3 text-sm text-gray-900 border-b"
                  >
                    {value === null || value === undefined ? (
                      <span className="text-gray-400 italic">Eksik</span>
                    ) : (
                      String(value)
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > 100 && (
        <div className="mt-4 text-center text-sm text-gray-500">
          Toplam {data.length} satır gösteriliyor. İlk 100 satır görüntüleniyor.
        </div>
      )}
    </div>
  );
}

