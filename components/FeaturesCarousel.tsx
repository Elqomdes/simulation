'use client';

import { useState, useEffect } from 'react';
import { FileSpreadsheet, BarChart3, Zap, Shield, Download, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: <FileSpreadsheet className="w-12 h-12" />,
    title: 'Excel Entegrasyonu',
    description: 'Mevcut anket verilerinizi Excel formatında yükleyin ve otomatik analiz edin. Sistem otomatik olarak soru yapılarını tespit eder ve dağılımları hesaplar.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <BarChart3 className="w-12 h-12" />,
    title: 'Ampirik Dağılım Analizi',
    description: 'Yüklenen verilerinizin gerçek dağılımlarını görselleştirin ve analiz edin. Her kategori için frekans ve yüzde dağılımlarını görün.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: 'Hızlı Simülasyon',
    description: 'Monte-Carlo yöntemiyle binlerce gözlem için anında simülasyon yapın. Seed kontrolü ile tekrarlanabilir sonuçlar üretin.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: 'Akademik Standartlar',
    description: 'Tezler ve akademik araştırmalar için güvenilir ve tekrarlanabilir sonuçlar. Modern istatistiksel metodolojiler kullanılır.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: <Download className="w-12 h-12" />,
    title: 'Kolay Export',
    description: 'Sonuçları SPSS, R, Python ve STATA ile uyumlu Excel formatında indirin. UTF-8 uyumlu, sorunsuz açılabilir format.',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: <TrendingUp className="w-12 h-12" />,
    title: 'Gelişmiş Ayarlar',
    description: 'Örneklem büyüklüğü, eksik veri oranı ve seed kontrolü ile tam kontrol. İstediğiniz parametreleri ayarlayın.',
    color: 'from-pink-500 to-rose-500'
  }
];

export default function FeaturesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % features.length);
    }, 4000); // 4 saniyede bir değiş

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000); // 10 saniye sonra tekrar otomatik başlat
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative w-full">
      {/* Carousel Container */}
      <div className="relative overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="min-w-full px-4"
            >
              <div className={`bg-gradient-to-br ${feature.color} rounded-2xl p-8 md:p-12 text-white shadow-2xl`}>
                <div className="max-w-4xl mx-auto text-center">
                  <div className="flex justify-center mb-6">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110 z-10"
        aria-label="Önceki özellik"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110 z-10"
        aria-label="Sonraki özellik"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 gap-2">
        {features.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-3 bg-blue-600'
                : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Özellik ${index + 1}`}
          />
        ))}
      </div>

      {/* Feature Counter */}
      <div className="text-center mt-4 text-gray-600">
        <span className="text-sm font-medium">
          {currentIndex + 1} / {features.length}
        </span>
      </div>
    </div>
  );
}

