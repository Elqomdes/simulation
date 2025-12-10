'use client';

import { useState } from 'react';
import { Question, SimulationConfig, GeneratedData, EmpiricalDistribution } from '@/lib/types';
import { readExcelFile, exportToExcel, detectQuestionStructure } from '@/lib/excelUtils';
import { runMonteCarloSimulation, calculateEmpiricalDistribution } from '@/lib/monteCarlo';
import QuestionEditor from '@/components/QuestionEditor';
import DataTable from '@/components/DataTable';
import DistributionViewer from '@/components/DistributionViewer';
import { Upload, Download, Play, FileText, BarChart3, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SimulationPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [uploadedData, setUploadedData] = useState<any[]>([]);
  const [generatedData, setGeneratedData] = useState<GeneratedData[]>([]);
  const [config, setConfig] = useState<SimulationConfig>({
    sampleSize: 200,
    missingDataRate: 0,
    seed: undefined,
    useEmpiricalDistribution: false
  });
  const [useEmpirical, setUseEmpirical] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'manual' | 'upload'>('manual');
  const [showDistributions, setShowDistributions] = useState<boolean>(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const data = await readExcelFile(file);
      setUploadedData(data);
      
      // Soru yapısını otomatik tespit et
      const detectedQuestions = detectQuestionStructure(data);
      setQuestions(detectedQuestions);
      setActiveTab('upload');
      
      // Veri yüklendiğinde ampirik dağılım modunu varsayılan olarak aç
      if (data.length > 0 && detectedQuestions.length > 0) {
        setUseEmpirical(true);
        setShowDistributions(true);
      }
    } catch (error) {
      alert('Dosya okunurken hata oluştu: ' + (error as Error).message);
    }
  };

  const handleSimulate = () => {
    if (questions.length === 0) {
      alert('Lütfen en az bir anket maddesi tanımlayın.');
      return;
    }

    // Geçerli soru kontrolü
    const validQuestions = questions.filter(q => q.id && q.type);
    if (validQuestions.length === 0) {
      alert('Geçerli anket maddesi bulunamadı.');
      return;
    }

    // Örneklem büyüklüğü kontrolü
    if (config.sampleSize <= 0 || !Number.isInteger(config.sampleSize)) {
      alert('Örneklem büyüklüğü pozitif bir tam sayı olmalıdır.');
      return;
    }

    // Eksik veri oranı kontrolü
    if (config.missingDataRate < 0 || config.missingDataRate > 1) {
      alert('Eksik veri oranı 0 ile 1 arasında olmalıdır.');
      return;
    }

    try {
      // Ampirik dağılımları hesapla
      const empiricalDistributions = new Map<string, EmpiricalDistribution>();
      
      if (useEmpirical && uploadedData.length > 0) {
        validQuestions.forEach(question => {
          let categories: string[] = [];
          
          switch (question.type) {
            case 'likert5':
              categories = ['1', '2', '3', '4', '5'];
              break;
            case 'likert3':
              categories = ['1', '2', '3'];
              break;
            case 'binary':
              // Excel'den okunan binary sorular için gerçek kategorileri kullan
              if (question.categories && question.categories.length === 2) {
                categories = question.categories;
              } else {
                categories = ['Evet', 'Hayır'];
              }
              break;
            case 'multicategory':
              categories = question.categories || [];
              break;
          }

          if (categories.length > 0) {
            try {
              const empDist = calculateEmpiricalDistribution(
                uploadedData,
                question.id,
                categories
              );
              empiricalDistributions.set(question.id, empDist);
            } catch (error) {
              console.warn(`Soru ${question.id} için ampirik dağılım hesaplanamadı:`, error);
            }
          }
        });
      }

      const finalConfig: SimulationConfig = {
        ...config,
        useEmpiricalDistribution: useEmpirical && uploadedData.length > 0
      };

      const results = runMonteCarloSimulation(
        validQuestions,
        empiricalDistributions,
        finalConfig
      );

      setGeneratedData(results);
    } catch (error) {
      alert('Simülasyon sırasında hata oluştu: ' + (error as Error).message);
      console.error('Simülasyon hatası:', error);
    }
  };

  const handleExport = () => {
    if (generatedData.length === 0) {
      alert('Önce simülasyon çalıştırın.');
      return;
    }
    
    if (questions.length === 0) {
      alert('Soru tanımları bulunamadı.');
      return;
    }
    
    try {
      exportToExcel(generatedData, questions);
    } catch (error) {
      alert('Dosya dışa aktarılırken hata oluştu: ' + (error as Error).message);
      console.error('Export hatası:', error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft size={20} />
            Ana Sayfaya Dön
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Monte-Carlo Anket Veri Simülasyon Platformu
          </h1>
          <p className="text-gray-600">
            Akademik araştırmalar için Monte-Carlo tabanlı anket veri üretim ve simülasyon platformu
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('manual')}
                className={`px-6 py-3 text-sm font-medium ${
                  activeTab === 'manual'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="inline mr-2" size={16} />
                Manuel Tanımlama
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`px-6 py-3 text-sm font-medium ${
                  activeTab === 'upload'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Upload className="inline mr-2" size={16} />
                Excel Yükle
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'manual' && (
              <QuestionEditor questions={questions} onQuestionsChange={setQuestions} />
            )}

            {activeTab === 'upload' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Excel Dosyası Yükle
                  </label>
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileUpload}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>

                {uploadedData.length > 0 && (
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <p className="text-green-800">
                        ✓ {uploadedData.length} satır veri yüklendi. {questions.length} madde tespit edildi.
                      </p>
                      <button
                        onClick={() => setShowDistributions(!showDistributions)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                      >
                        <BarChart3 size={16} />
                        {showDistributions ? 'Dağılımları Gizle' : 'Dağılımları Göster'}
                      </button>
                    </div>
                  </div>
                )}

                {showDistributions && uploadedData.length > 0 && questions.length > 0 && (
                  <div className="mt-4">
                    <DistributionViewer questions={questions} data={uploadedData} />
                  </div>
                )}

                {questions.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold mb-3">Tespit Edilen Maddeler</h3>
                    <div className="space-y-2">
                      {questions.map((q) => (
                        <div key={q.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between">
                            <span className="font-medium">{q.label || q.id}</span>
                            <span className="text-sm text-gray-600">
                              {q.type === 'likert5' && 'Likert 5&apos;li'}
                              {q.type === 'likert3' && 'Likert 3&apos;lü'}
                              {q.type === 'binary' && 'İkili'}
                              {q.type === 'multicategory' && `Çok Kategorili (${q.categories?.length || 0})`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Simulation Configuration */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Simülasyon Ayarları</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Örneklem Büyüklüğü
              </label>
              <input
                type="number"
                min="1"
                max="1000000"
                value={config.sampleSize}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (!isNaN(value) && value > 0) {
                    setConfig({ ...config, sampleSize: value });
                  }
                }}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Eksik Veri Oranı (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={config.missingDataRate * 100}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  if (!isNaN(value) && value >= 0 && value <= 100) {
                    setConfig({ ...config, missingDataRate: value / 100 });
                  }
                }}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Seed Değeri (Tekrarlanabilirlik için)
              </label>
              <input
                type="number"
                min="0"
                value={config.seed ?? ''}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === '') {
                    setConfig({ ...config, seed: undefined });
                  } else {
                    const numValue = parseInt(value);
                    if (!isNaN(numValue) && numValue >= 0) {
                      setConfig({ ...config, seed: numValue });
                    }
                  }
                }}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Boş bırakılırsa rastgele"
              />
            </div>
          </div>

          {uploadedData.length > 0 && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <div className="mb-3">
                <h3 className="font-semibold text-blue-900 mb-1">Simülasyon Modu Seçimi</h3>
                <p className="text-sm text-blue-700">
                  Yüklenen anket sonuçlarınıza göre simülasyon yapmak için mod seçin
                </p>
              </div>
              
              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-blue-100 transition-colors">
                <input
                  type="radio"
                  checked={useEmpirical}
                  onChange={() => setUseEmpirical(true)}
                  className="w-4 h-4 text-blue-600 mt-1"
                />
                <div className="flex-1">
                  <div className="font-medium text-blue-900">
                    ✓ Ampirik Dağılım Modu (Önerilen)
                  </div>
                  <div className="text-sm text-blue-700 mt-1">
                    Yüklenen verinizdeki gerçek dağılımları kullanarak simülasyon yapılacak. 
                    Her madde için kategorik frekanslar ve olasılık parametreleri hesaplanacak.
                    Bu mod, mevcut anket sonuçlarınıza en yakın simülasyonu üretir.
                  </div>
                  {useEmpirical && (
                    <div className="mt-2 text-xs text-green-700 font-medium">
                      ✓ Bu mod aktif - Simülasyon yüklenen verinizin dağılımlarına göre yapılacak
                    </div>
                  )}
                </div>
              </label>
              
              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-blue-100 transition-colors mt-2">
                <input
                  type="radio"
                  checked={!useEmpirical}
                  onChange={() => setUseEmpirical(false)}
                  className="w-4 h-4 text-blue-600 mt-1"
                />
                <div className="flex-1">
                  <div className="font-medium text-blue-900">
                    Yönsüz Dağılım Modu
                  </div>
                  <div className="text-sm text-blue-700 mt-1">
                    Yalnızca soru türleri tespit edilecek, dağılımlar dikkate alınmayacak.
                    Eşit olasılıklı, tarafsız simülasyon yapılacak.
                  </div>
                </div>
              </label>
            </div>
          )}

          <button
            onClick={handleSimulate}
            className="mt-6 w-full md:w-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <Play size={20} />
            Simülasyonu Çalıştır
          </button>
        </div>

        {/* Results */}
        {generatedData.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-semibold">
                  Simülasyon Sonuçları ({generatedData.length} gözlem)
                </h2>
                {uploadedData.length > 0 && (
                  <p className="text-sm text-gray-600 mt-1">
                    {useEmpirical ? (
                      <span className="text-green-700 font-medium">
                        ✓ Ampirik dağılım modu kullanıldı - Yüklenen verinizin dağılımlarına göre simüle edildi
                      </span>
                    ) : (
                      <span className="text-blue-700">
                        Yönsüz dağılım modu kullanıldı - Eşit olasılıklı simülasyon
                      </span>
                    )}
                  </p>
                )}
              </div>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Download size={16} />
                Excel&apos;e İndir
              </button>
            </div>
            <DataTable data={generatedData} questions={questions} />
          </div>
        )}
      </div>
    </main>
  );
}

