import { Question, SimulationConfig, EmpiricalDistribution, GeneratedData } from './types';

// Seed kontrollü rastgele sayı üretici
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
}

// Kategorik dağılımdan örnekleme
function sampleFromCategorical(
  probabilities: number[],
  categories: string[],
  random: SeededRandom
): string {
  // Boş kontrolü
  if (categories.length === 0) {
    throw new Error('Kategoriler boş olamaz');
  }
  
  if (probabilities.length !== categories.length) {
    throw new Error('Olasılık ve kategori sayıları eşit olmalıdır');
  }
  
  // Olasılıkları normalize et (toplam 1 olmalı)
  const total = probabilities.reduce((sum, p) => sum + p, 0);
  const normalizedProbabilities = total > 0 
    ? probabilities.map(p => p / total)
    : probabilities.map(() => 1 / probabilities.length);
  
  const rand = random.next();
  let cumulative = 0;
  
  for (let i = 0; i < normalizedProbabilities.length; i++) {
    cumulative += normalizedProbabilities[i];
    if (rand <= cumulative) {
      return categories[i];
    }
  }
  
  return categories[categories.length - 1];
}

// Likert 5'li için varsayılan dağılım (eşit olasılık)
function getLikert5Distribution(): { probabilities: number[], categories: string[] } {
  return {
    probabilities: [0.2, 0.2, 0.2, 0.2, 0.2],
    categories: ['1', '2', '3', '4', '5']
  };
}

// Likert 3'lü için varsayılan dağılım (eşit olasılık)
function getLikert3Distribution(): { probabilities: number[], categories: string[] } {
  return {
    probabilities: [1/3, 1/3, 1/3],
    categories: ['1', '2', '3']
  };
}

// İkili (Binary) için varsayılan dağılım (eşit olasılık)
function getBinaryDistribution(): { probabilities: number[], categories: string[] } {
  return {
    probabilities: [0.5, 0.5],
    categories: ['Evet', 'Hayır']
  };
}

// Ampirik veriden dağılım hesaplama
export function calculateEmpiricalDistribution(
  data: any[],
  questionId: string,
  categories: string[]
): EmpiricalDistribution {
  const frequencies: { [key: string]: number } = {};
  let total = 0;

  // Kategorileri başlat
  categories.forEach(cat => {
    frequencies[cat] = 0;
  });

  // Frekansları hesapla
  data.forEach(row => {
    if (!row || row[questionId] === null || row[questionId] === undefined) {
      return;
    }
    const value = String(row[questionId]).trim();
    if (value !== '' && frequencies.hasOwnProperty(value)) {
      frequencies[value]++;
      total++;
    }
  });

  // Olasılıkları hesapla
  // Eğer tüm değerler aynıysa (tek bir değer varsa), 
  // olasılıkları biraz yumuşat (smoothing) ki simülasyon çeşitlilik göstersin
  const hasOnlyOneValue = Object.values(frequencies).filter(f => f > 0).length === 1;
  
  const probabilities = categories.map(cat => {
    if (total === 0 || categories.length === 0) {
      return 1 / Math.max(categories.length, 1);
    }
    
    const baseProb = frequencies[cat] / total;
    
    // Eğer sadece tek bir değer varsa, Laplace smoothing uygula
    // Bu, simülasyonun çeşitlilik göstermesini sağlar
    if (hasOnlyOneValue && categories.length > 1) {
      // Laplace smoothing: (count + alpha) / (total + alpha * num_categories)
      // alpha = 0.1 kullanarak hafif bir smoothing yap
      const alpha = 0.1;
      const smoothedCount = frequencies[cat] + alpha;
      const smoothedTotal = total + (alpha * categories.length);
      return smoothedCount / smoothedTotal;
    }
    
    return baseProb;
  });

  return {
    questionId,
    probabilities,
    categories
  };
}

// Tek bir gözlem üret
function generateObservation(
  question: Question,
  empiricalDistributions: Map<string, EmpiricalDistribution>,
  config: SimulationConfig,
  random: SeededRandom
): string | number | null {
  // Eksik veri kontrolü
  if (config.missingDataRate > 0 && random.next() < config.missingDataRate) {
    return null;
  }

  let distribution: { probabilities: number[], categories: string[] };

  if (config.useEmpiricalDistribution && empiricalDistributions.has(question.id)) {
    // AMPİRİK DAĞILIM MODU: Yüklenen verinin dağılımını kullan
    const empDist = empiricalDistributions.get(question.id)!;
    if (!empDist || !empDist.categories || empDist.categories.length === 0) {
      throw new Error(`Soru ${question.id} için geçersiz ampirik dağılım`);
    }
    distribution = {
      probabilities: empDist.probabilities,
      categories: empDist.categories
    };
  } else {
    // YÖNSÜZ DAĞILIM MODU: Soru tipine göre eşit olasılıklı dağılım kullan
    // Bu modda yüklenen verinin dağılımı dikkate alınmaz, sadece soru tipi kullanılır
    switch (question.type) {
      case 'likert5':
        // Likert 5'li için her zaman 1-5 arası eşit dağılım
        distribution = getLikert5Distribution();
        break;
      case 'likert3':
        // Likert 3'lü için her zaman 1-3 arası eşit dağılım
        distribution = getLikert3Distribution();
        break;
      case 'binary':
        // Excel'den okunan binary sorular için gerçek kategorileri kullan ama eşit olasılık
        if (question.categories && question.categories.length === 2) {
          distribution = {
            probabilities: [0.5, 0.5],
            categories: question.categories
          };
        } else {
          distribution = getBinaryDistribution();
        }
        break;
      case 'multicategory':
        // Çok kategorili sorular için eşit olasılık
        if (question.categories && question.categories.length > 0) {
          const equalProb = 1 / question.categories.length;
          distribution = {
            probabilities: question.categories.map(() => equalProb),
            categories: question.categories
          };
        } else {
          distribution = getBinaryDistribution();
        }
        break;
      default:
        distribution = getBinaryDistribution();
    }
  }

  // Dağılım kontrolü
  if (!distribution || !distribution.categories || distribution.categories.length === 0) {
    throw new Error(`Soru ${question.id} için geçersiz dağılım`);
  }

  const value = sampleFromCategorical(
    distribution.probabilities,
    distribution.categories,
    random
  );

  // Sayısal değerlere dönüştür (eğer mümkünse)
  const numValue = Number(value);
  if (!isNaN(numValue) && value === String(numValue)) {
    return numValue;
  }

  return value;
}

// Monte-Carlo simülasyonu
export function runMonteCarloSimulation(
  questions: Question[],
  empiricalDistributions: Map<string, EmpiricalDistribution>,
  config: SimulationConfig
): GeneratedData[] {
  const random = config.seed !== undefined 
    ? new SeededRandom(config.seed)
    : new SeededRandom(Math.floor(Math.random() * 1000000));

  const results: GeneratedData[] = [];

  for (let i = 0; i < config.sampleSize; i++) {
    const observation: GeneratedData = {};
    
    questions.forEach(question => {
      observation[question.id] = generateObservation(
        question,
        empiricalDistributions,
        config,
        random
      );
    });

    results.push(observation);
  }

  return results;
}

