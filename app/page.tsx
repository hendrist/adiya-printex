import Image from 'next/image'
import Link from 'next/link'

export default function Homepage() {
  const maxWidth = { maxWidth: '1280px', margin: '0 auto' }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* HEADER */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <nav style={{
          ...maxWidth,
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          {/* Logo & Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '48px', height: '48px', position: 'relative', flexShrink: 0 }}>
              <Image 
                src="/logo.png" 
                alt="Adiya Printex Logo" 
                width={48}
                height={48}
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
            <div>
              <h1 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#1a3a52',
                margin: 0
              }}>Adiya Printex</h1>
              <p style={{
                fontSize: '12px',
                color: '#c9a876',
                fontWeight: '600',
                margin: '4px 0 0 0'
              }}>Custom Print Kain & Hijab</p>
            </div>
          </div>

          {/* Nav Links */}
          <div style={{
            display: 'none',
            '@media (minWidth: 768px)': { display: 'flex' },
            gap: '32px',
            alignItems: 'center'
          }}>
            <a href="#layanan" style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              textDecoration: 'none'
            }}>Layanan</a>
            <a href="/pricelist" style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              textDecoration: 'none'
            }}>Daftar Harga</a>
            <a href="#galeri" style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              textDecoration: 'none'
            }}>Galeri</a>
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/6281142111?text=Halo%20Adiya%20Printex%21%20Saya%20ingin%20tanya%20tentang%20layanan%20cetak%20kain."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: '#25d366',
              color: '#ffffff',
              padding: '8px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '14px',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            💬 WhatsApp
          </a>
        </nav>
      </header>

      {/* HERO SECTION - WHITE BACKGROUND */}
      <section style={{
        backgroundColor: '#ffffff',
        color: '#1a3a52',
        padding: '80px 20px',
        textAlign: 'center',
        borderBottom: '2px solid #f8f7f5'
      }}>
        <div style={maxWidth}>
          <p style={{
            color: '#c9a876',
            fontWeight: 'bold',
            fontSize: '18px',
            margin: '0 0 16px 0',
            letterSpacing: '1px'
          }}>🎨 SOLUSI CETAK KAIN PREMIUM</p>
          
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            margin: '0 0 16px 0',
            lineHeight: '1.2',
            color: '#1a3a52'
          }}>
            Custom Print Kain & Hijab
          </h2>

          <h3 style={{
            color: '#c9a876',
            fontSize: '36px',
            fontWeight: 'bold',
            margin: '0 0 32px 0'
          }}>
            Dari 5 Pcs
          </h3>

          <p style={{
            fontSize: '18px',
            color: '#374151',
            maxWidth: '700px',
            margin: '0 auto 32px',
            lineHeight: '1.6'
          }}>
            Cetak motif impian Anda dengan kualitas premium. Digital Sublime untuk hasil tajam atau Manual Screen Printing untuk durabilitas maksimal. Harga terjangkau, hasil berkualitas.
          </p>

          {/* Value Props */}
          <div style={{ marginBottom: '32px', textAlign: 'left', maxWidth: '600px', margin: '32px auto' }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px', flexShrink: 0, color: '#25d366' }}>✓</span>
              <span style={{ color: '#374151', fontSize: '16px', fontWeight: '500' }}>Minimum Order Rendah (Dari 5 pcs)</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px', flexShrink: 0, color: '#25d366' }}>✓</span>
              <span style={{ color: '#374151', fontSize: '16px', fontWeight: '500' }}>Garansi Kualitas (Warna Tajam & Tahan Lama)</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px', flexShrink: 0, color: '#25d366' }}>✓</span>
              <span style={{ color: '#374151', fontSize: '16px', fontWeight: '500' }}>Proses Cepat (5-14 hari kerja)</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#layanan" style={{
              backgroundColor: '#c9a876',
              color: '#ffffff',
              padding: '12px 32px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(201, 168, 118, 0.3)'
            }}>
              Lihat Layanan
            </a>
            <a href="https://wa.me/6281142111" target="_blank" rel="noopener noreferrer" style={{
              backgroundColor: '#1a3a52',
              color: '#ffffff',
              padding: '12px 32px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(26, 58, 82, 0.3)'
            }}>
              Hubungi Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="layanan" style={{
        padding: '80px 20px',
        backgroundColor: '#f8f7f5'
      }}>
        <div style={maxWidth}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p style={{
              color: '#c9a876',
              fontWeight: 'bold',
              fontSize: '18px',
              margin: '0 0 16px 0'
            }}>LAYANAN KAMI</p>
            <h2 style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#1a3a52',
              margin: '0 0 16px 0'
            }}>Dua Metode Cetak Premium</h2>
            <p style={{
              color: '#374151',
              fontSize: '18px',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Pilih metode cetak yang sesuai kebutuhan Anda.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px'
          }}>
            {/* Digital Sublime */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '2px solid #c9a876'
            }}>
              <div style={{
                backgroundImage: 'linear-gradient(to right, #1a3a52, #2a4a62)',
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '72px'
              }}>✨</div>
              <div style={{ padding: '32px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#1a3a52',
                  margin: '0 0 24px 0'
                }}>Digital Sublime</h3>
                
                <div style={{ marginBottom: '32px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>MOQ: 5 pcs</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Cetak dari 5 pcs saja</p>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>Waktu: 5-7 hari kerja</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Proses cepat</p>
                  </div>
                  <div>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>Hasil: Warna tajam & smooth</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Gradasi sempurna</p>
                  </div>
                </div>

                <a href="/pricelist" style={{
                  display: 'block',
                  width: '100%',
                  backgroundColor: '#1a3a52',
                  color: '#ffffff',
                  padding: '12px',
                  textAlign: 'center',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  Lihat Harga & Bahan →
                </a>
              </div>
            </div>

            {/* Manual Screen Printing */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '2px solid #c9a876'
            }}>
              <div style={{
                backgroundImage: 'linear-gradient(to right, #1a3a52, #2a4a62)',
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '72px'
              }}>🎨</div>
              <div style={{ padding: '32px' }}>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#1a3a52',
                  margin: '0 0 24px 0'
                }}>Manual Screen Printing</h3>
                
                <div style={{ marginBottom: '32px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>MOQ: 200 meter</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Order dalam jumlah besar</p>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>Waktu: 7-14 hari kerja</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Tergantung kompleksitas</p>
                  </div>
                  <div>
                    <p style={{ fontWeight: 'bold', color: '#1a3a52', margin: '0 0 4px 0' }}>Hasil: Tinta meresap, tahan lama</p>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Durabilitas maksimal</p>
                  </div>
                </div>

                <a href="/pricelist" style={{
                  display: 'block',
                  width: '100%',
                  backgroundColor: '#1a3a52',
                  color: '#ffffff',
                  padding: '12px',
                  textAlign: 'center',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  Lihat Harga & Bahan →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{
        padding: '80px 20px',
        backgroundColor: '#ffffff'
      }}>
        <div style={maxWidth}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p style={{
              color: '#c9a876',
              fontWeight: 'bold',
              fontSize: '18px',
              margin: '0 0 16px 0'
            }}>KEUNGGULAN KAMI</p>
            <h2 style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#1a3a52',
              margin: 0
            }}>Mengapa Pilih Adiya Printex?</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}>
            {[
              { icon: '🎯', title: 'MoQ Rendah', desc: 'Cetak dari 5 pcs saja. Cocok untuk bisnis kecil atau coba design baru.' },
              { icon: '⚡', title: 'Cepat & Handal', desc: 'Proses produksi efisien, delivery tepat waktu, garansi kualitas.' },
              { icon: '💰', title: 'Harga Kompetitif', desc: 'Harga pabrik langsung, tidak ada markup. Semakin banyak, semakin hemat.' },
              { icon: '🎨', title: 'Design Custom', desc: 'Cetak desain Anda sendiri atau minta konsultasi gratis dari tim kami.' },
              { icon: '🏆', title: 'Kualitas Premium', desc: 'Bahan pilihan dengan PE tinggi, warna tahan lama, finishing rapi.' },
              { icon: '📍', title: 'Lokal Makassar', desc: 'Berbasis Makassar, layanan personal, support langsung via WhatsApp.' },
            ].map((item, idx) => (
              <div key={idx} style={{
                backgroundColor: '#f8f7f5',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>{item.icon}</div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#1a3a52',
                  margin: '0 0 12px 0'
                }}>{item.title}</h3>
                <p style={{
                  color: '#374151',
                  fontSize: '14px',
                  lineHeight: '1.6',
                  margin: 0
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{
        backgroundColor: '#1a3a52',
        color: '#ffffff',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 24px 0'
          }}>Siap Cetak Motif Impian Anda?</h2>
          
          <p style={{
            fontSize: '18px',
            color: '#e8d7c8',
            marginBottom: '32px',
            lineHeight: '1.6'
          }}>
            Hubungi kami sekarang untuk konsultasi gratis. Tim kami siap membantu mewujudkan ide cetak Anda.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
            <a href="https://wa.me/6281142111" target="_blank" rel="noopener noreferrer" style={{
              backgroundColor: '#25d366',
              color: '#ffffff',
              padding: '16px 32px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}>
              💬 Chat WhatsApp Sekarang
            </a>
            <a href="/pricelist" style={{
              backgroundColor: '#c9a876',
              color: '#1a3a52',
              padding: '16px 32px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}>
              📋 Lihat Daftar Harga
            </a>
          </div>

          <div style={{
            paddingTop: '32px',
            borderTop: '1px solid rgba(255,255,255,0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '14px', color: '#e8d7c8' }}>
              📍 Jl. Dg Siradju Lr 2, Bara Baraya Utara, Makassar<br/>
              📱 +62 811-421-111<br/>
              ⏰ Buka Senin-Sabtu, 08:00-17:00 WITA
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        backgroundColor: '#0f2539',
        color: '#e8d7c8',
        padding: '48px 20px',
        borderTop: '4px solid #c9a876'
      }}>
        <div style={maxWidth}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            marginBottom: '32px'
          }}>
            <div>
              <h4 style={{ fontWeight: 'bold', color: '#ffffff', marginBottom: '16px', fontSize: '16px' }}>Adiya Printex</h4>
              <p style={{ fontSize: '14px', margin: 0 }}>Custom Print Kain & Hijab Makassar</p>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', color: '#ffffff', marginBottom: '16px', fontSize: '16px' }}>Layanan</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li><a href="#layanan" style={{ color: '#e8d7c8', textDecoration: 'none', fontSize: '14px' }}>Digital Sublime</a></li>
                <li><a href="#layanan" style={{ color: '#e8d7c8', textDecoration: 'none', fontSize: '14px' }}>Manual Screen Printing</a></li>
                <li><a href="/pricelist" style={{ color: '#e8d7c8', textDecoration: 'none', fontSize: '14px' }}>Daftar Harga</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', color: '#ffffff', marginBottom: '16px', fontSize: '16px' }}>Hubungi Kami</h4>
              <p style={{ fontSize: '14px', margin: 0 }}>📱 +62 811-421-111<br/>📍 Makassar, Indonesia</p>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(232, 215, 200, 0.2)',
            paddingTop: '32px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '14px', margin: 0 }}>&copy; 2026 Adiya Printex. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
