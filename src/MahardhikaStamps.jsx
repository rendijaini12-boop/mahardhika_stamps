import { useState } from 'react';

export default function MahardhikaStamps() {
  const [search, setSearch] = useState('');

  const products = [
    '1340', '1355', '1370', '1743', '1755', '1767', '1778', '1791', '2222',
    '2243', '2255', '2267', '2278', '2291', '2626', '2730', '2743', '2755',
    '2767', '2778', '2791', '27103', '3030', '3255', '3267', '3278', '32103',
    '3535', '4040', '4545', '3291', 'Q17', 'Q25', 'Q28', 'Q32', 'Q35', 'Q38',
    'Q40', 'Q42', 'Q45', 'Q51', 'OV35', 'OV45', 'OV51', '4355', '4367', '4378',
    '4391', '43103', '43125', '5355', '5367', '5378', '5391', '53103', '6066',
    '6685', '66103', '78103', '90130'
  ];

  const filtered = products.filter(p => p.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <img src='/mahardhika-logo.png' alt='Logo Mahardhika Stamp\'s' style={{ width: '120px', marginBottom: '10px' }} />
      <h1 style={{ fontSize: '2rem', color: '#1e3a8a' }}>Mahardhika <i>Stamp's</i></h1>
      <p>Pusat Bahan Baku & Gagang Stampel Berkualitas</p>

      <img src='/sample-stampel.jpg' alt='Contoh produk stampel' style={{ width: '200px', borderRadius: '10px', margin: '15px 0' }} />

      <input
        placeholder='Cari kode gagang...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '10px', borderRadius: '10px', border: '1px solid #ccc', marginBottom: '20px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px', maxWidth: '600px', margin: 'auto' }}>
        {filtered.map((code, i) => (
          <div key={i} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '10px' }}>
            <div>Gagang {code}</div>
            <button
              style={{ backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', padding: '5px 10px', marginTop: '8px' }}
              onClick={() => window.open(`https://wa.me/6281284983932?text=Halo%20Duldjaini,%20saya%20ingin%20pesan%20Gagang%20${code}`, '_blank')}
            >
              Hubungi via WhatsApp
            </button>
          </div>
        ))}
      </div>

      <footer style={{ marginTop: '30px', fontSize: '0.9rem', color: '#888' }}>© 2025 Mahardhika Stamp's — Dikelola oleh Duldjaini</footer>
    </div>
  );
}