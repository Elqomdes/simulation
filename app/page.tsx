'use client';

import Link from 'next/link';
import { ArrowRight, Users, Database, BarChart3 } from 'lucide-react';
import FeaturesCarousel from '@/components/FeaturesCarousel';

export default function Home() {

  const questionTypes = [
    { name: 'Likert 5&apos;li', color: 'bg-blue-100 text-blue-800' },
    { name: 'Likert 3&apos;lü', color: 'bg-green-100 text-green-800' },
    { name: 'İkili (Evet/Hayır)', color: 'bg-purple-100 text-purple-800' },
    { name: 'Çok Kategorili', color: 'bg-orange-100 text-orange-800' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Monte-Carlo
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Anket Veri Simülasyon
              </span>
              Platformu
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Akademik araştırmalar, tezler ve ölçek geliştirme süreçleri için 
              güvenilir Monte-Carlo tabanlı anket veri üretim ve simülasyon platformu
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/simulasyon"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
              >
                Simülasyona Başla
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a
                href="#ozellikler"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 border border-gray-200"
              >
                Özellikleri Keşfet
              </a>
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="mt-16 flex justify-center">
            <div className="relative w-full max-w-4xl">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Database className="w-10 h-10 text-blue-600" />
                      <span className="text-2xl font-bold text-blue-600">500+</span>
                    </div>
                    <p className="text-sm text-gray-600">Gözlem</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <BarChart3 className="w-10 h-10 text-purple-600" />
                      <span className="text-2xl font-bold text-purple-600">%95</span>
                    </div>
                    <p className="text-sm text-gray-600">Doğruluk</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Users className="w-10 h-10 text-green-600" />
                      <span className="text-2xl font-bold text-green-600">1000+</span>
                    </div>
                    <p className="text-sm text-gray-600">Simülasyon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="ozellikler" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Güçlü Özellikler
            </h2>
            <p className="text-xl text-gray-600">
              Akademik araştırmalarınız için ihtiyacınız olan her şey
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <FeaturesCarousel />
          </div>
        </div>
      </section>

      {/* Question Types Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Desteklenen Anket Tipleri
            </h2>
            <p className="text-xl text-gray-600">
              Tüm popüler anket formatlarını destekliyoruz
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {questionTypes.map((type, index) => (
              <span
                key={index}
                className={`px-6 py-3 rounded-full font-medium ${type.color} shadow-md`}
              >
                {type.name}
              </span>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Manuel Tanımlama
                </h3>
                <p className="text-gray-600 mb-4">
                  Anket maddelerinizi manuel olarak tanımlayın ve özelleştirin.
                  Likert ölçekleri, ikili sorular ve çok kategorili maddeler için tam destek.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Esnek madde tanımlama
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Özel kategori desteği
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Anında önizleme
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Excel Yükleme
                </h3>
                <p className="text-gray-600 mb-4">
                  Mevcut anket verilerinizi Excel formatında yükleyin.
                  Sistem otomatik olarak soru yapılarını tespit eder ve dağılımları analiz eder.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Otomatik yapı tespiti
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Dağılım görselleştirme
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Ampirik simülasyon
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Hemen Simülasyona Başlayın
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Akademik araştırmalarınız için güvenilir Monte-Carlo simülasyonları oluşturun
          </p>
          <Link
            href="/simulasyon"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            Simülasyona Başla
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-4">
              Monte-Carlo Anket Veri Simülasyon Platformu
            </h3>
            <p className="mb-4">
              Akademik araştırmalar için güvenilir veri simülasyon çözümü
            </p>
            <p className="text-sm">
              © 2024 Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
