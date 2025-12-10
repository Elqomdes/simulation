import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Question, GeneratedData } from './types';

// Excel dosyasını okuma
export function readExcelFile(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const result = e.target?.result;
        if (!result) {
          reject(new Error('Dosya okunamadı'));
          return;
        }
        const data = new Uint8Array(result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
          reject(new Error('Excel dosyası boş veya geçersiz'));
          return;
        }
        
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        if (!firstSheet) {
          reject(new Error('Excel dosyasında geçerli sayfa bulunamadı'));
          return;
        }
        
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        if (!Array.isArray(jsonData)) {
          reject(new Error('Excel verisi okunamadı'));
          return;
        }
        
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

// Excel dosyasına yazma
export function exportToExcel(
  data: GeneratedData[],
  questions: Question[],
  filename: string = 'monte_carlo_simulation.xlsx'
): void {
  if (!data || !Array.isArray(data) || data.length === 0) {
    throw new Error('Dışa aktarılacak veri bulunamadı');
  }
  
  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    throw new Error('Soru tanımları bulunamadı');
  }
  
  // Başlık satırı oluştur
  const headers = questions.map(q => q.label || q.id);
  
  // Veriyi dönüştür
  const rows = data.map(row => {
    const newRow: any = {};
    questions.forEach(q => {
      const value = row[q.id];
      newRow[q.label || q.id] = value === null || value === undefined ? '' : value;
    });
    return newRow;
  });

  // Workbook oluştur
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Simülasyon Verisi');

  // Excel dosyasını oluştur ve indir
  const excelBuffer = XLSX.write(workbook, { 
    bookType: 'xlsx', 
    type: 'array',
    cellStyles: true
  });
  
  const blob = new Blob([excelBuffer], { 
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
  });
  
  saveAs(blob, filename);
}

// Excel'den soru yapısını tespit etme
export function detectQuestionStructure(data: any[]): Question[] {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return [];
  }

  const firstRow = data[0];
  if (!firstRow || typeof firstRow !== 'object') {
    return [];
  }

  const questions: Question[] = [];
  const columns = Object.keys(firstRow);
  
  if (columns.length === 0) {
    return [];
  }

  columns.forEach((col) => {
    if (!col || typeof col !== 'string') {
      return;
    }
    
    const values = data
      .map(row => {
        if (!row || row[col] === null || row[col] === undefined) {
          return null;
        }
        return String(row[col]).trim();
      })
      .filter((val): val is string => val !== '' && val !== null && val !== undefined);

    if (values.length === 0) {
      return;
    }

    const uniqueValues = Array.from(new Set(values));
    const numericValues = uniqueValues.filter(v => !isNaN(Number(v)) && v !== '');

    let question: Question;

    // Sayısal değerlere göre tespit
    if (numericValues.length === uniqueValues.length) {
      const nums = numericValues.map(Number).sort((a, b) => a - b);
      const min = nums[0];
      const max = nums[nums.length - 1];

      // Likert 5'li tespiti: 1-5 arası değerler varsa ve min=1, max=5 ise
      // Tek bir değer bile olsa, eğer 1-5 aralığındaysa Likert 5'li olarak kabul et
      if (min >= 1 && max <= 5 && min === 1 && max === 5) {
        question = {
          id: col,
          label: col,
          type: 'likert5'
        };
      } else if (min >= 1 && max <= 5 && nums.length <= 5) {
        // 1-5 aralığında ama tüm değerler yoksa, yine Likert 5'li olarak kabul et
        question = {
          id: col,
          label: col,
          type: 'likert5'
        };
      } else if (min === 1 && max === 3 && nums.length === 3) {
        question = {
          id: col,
          label: col,
          type: 'likert3'
        };
      } else if (min >= 1 && max <= 3 && nums.length <= 3) {
        // 1-3 aralığında ama tüm değerler yoksa, yine Likert 3'lü olarak kabul et
        question = {
          id: col,
          label: col,
          type: 'likert3'
        };
      } else {
        question = {
          id: col,
          label: col,
          type: 'multicategory',
          categories: uniqueValues
        };
      }
    } else if (uniqueValues.length === 2) {
      // İkili değişken
      question = {
        id: col,
        label: col,
        type: 'binary',
        categories: uniqueValues
      };
    } else {
      // Çok kategorili
      question = {
        id: col,
        label: col,
        type: 'multicategory',
        categories: uniqueValues
      };
    }

    questions.push(question);
  });

  return questions;
}

