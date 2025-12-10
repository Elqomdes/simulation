'use client';

import { Question } from '@/lib/types';
import { X, Plus } from 'lucide-react';
import { useState } from 'react';

interface QuestionEditorProps {
  questions: Question[];
  onQuestionsChange: (questions: Question[]) => void;
}

export default function QuestionEditor({ questions, onQuestionsChange }: QuestionEditorProps) {
  const addQuestion = () => {
    const newQuestion: Question = {
      id: `q${Date.now()}`,
      label: '',
      type: 'likert5'
    };
    onQuestionsChange([...questions, newQuestion]);
  };

  const removeQuestion = (id: string) => {
    onQuestionsChange(questions.filter(q => q.id !== id));
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    onQuestionsChange(
      questions.map(q => q.id === id ? { ...q, ...updates } : q)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Anket Maddeleri</h3>
        <button
          onClick={addQuestion}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={16} />
          Madde Ekle
        </button>
      </div>

      <div className="space-y-3">
        {questions.map((question) => (
          <div key={question.id} className="p-4 border rounded-lg bg-white">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Madde Etiketi
                  </label>
                  <input
                    type="text"
                    value={question.label}
                    onChange={(e) => updateQuestion(question.id, { label: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Örn: Yaşam Memnuniyeti"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Madde Tipi
                  </label>
                  <select
                    value={question.type}
                    onChange={(e) => updateQuestion(question.id, { type: e.target.value as Question['type'] })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="likert5">Likert 5&apos;li</option>
                    <option value="likert3">Likert 3&apos;lü</option>
                    <option value="binary">İkili (Evet/Hayır)</option>
                    <option value="multicategory">Çok Kategorili</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => removeQuestion(question.id)}
                className="ml-3 p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            {question.type === 'multicategory' && (
              <div className="mt-3">
                <label className="block text-sm font-medium mb-1">
                  Kategoriler (virgülle ayırın)
                </label>
                <input
                  type="text"
                  value={question.categories?.join(', ') || ''}
                  onChange={(e) => {
                    const categories = e.target.value
                      .split(',')
                      .map(c => c.trim())
                      .filter(c => c !== '');
                    updateQuestion(question.id, { 
                      categories: categories.length > 0 ? categories : undefined 
                    });
                  }}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Örn: Düşük, Orta, Yüksek"
                />
                {question.categories && question.categories.length === 0 && (
                  <p className="mt-1 text-sm text-red-600">
                    En az bir kategori girmelisiniz
                  </p>
                )}
              </div>
            )}
          </div>
        ))}

        {questions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Henüz madde eklenmedi. &quot;Madde Ekle&quot; butonuna tıklayarak başlayın.
          </div>
        )}
      </div>
    </div>
  );
}

