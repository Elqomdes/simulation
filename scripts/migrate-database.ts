import { Client } from 'pg';
import * as fs from 'fs';
import * as path from 'path';

const connectionString = 'postgresql://postgres:M.emre9638*@db.bywhwigyhwtxwwoyuhtw.supabase.co:5432/postgres';

async function migrateDatabase() {
  const client = new Client({
    connectionString: connectionString,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('Supabase veritabanına bağlanılıyor...');
    await client.connect();
    console.log('✓ Bağlantı başarılı!');

    // SQL dosyasını oku
    const sqlPath = path.join(process.cwd(), 'supabase', 'schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');

    console.log('Veritabanı şeması oluşturuluyor...');
    
    // SQL'i çalıştır
    await client.query(sql);
    
    console.log('✓ Tablo ve indeksler başarıyla oluşturuldu!');

    // Tabloyu kontrol et
    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'simulation_results'
    `);

    if (result.rows.length > 0) {
      console.log('✓ simulation_results tablosu başarıyla oluşturuldu!');
      
      // Tablo yapısını göster
      const columns = await client.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = 'simulation_results'
        ORDER BY ordinal_position
      `);
      
      console.log('\nTablo yapısı:');
      columns.rows.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type} (${col.is_nullable === 'YES' ? 'nullable' : 'not null'})`);
      });
    }

  } catch (error) {
    console.error('Hata:', error);
    throw error;
  } finally {
    await client.end();
    console.log('\nBağlantı kapatıldı.');
  }
}

migrateDatabase()
  .then(() => {
    console.log('\n✓ Veritabanı migrasyonu tamamlandı!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Migrasyon hatası:', error);
    process.exit(1);
  });

