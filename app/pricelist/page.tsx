// app/pricelist/page.tsx
import Link from 'next/link'

export const metadata = {
  title: 'Daftar Harga - Adiya Printex',
  description: 'Daftar harga lengkap Digital Sublime dan Manual Screen Printing.',
}

export default function PricelistPage() {
  const maxWidth = { maxWidth: '1280px', margin: '0 auto' }

  const digitalSublime = [
    { fabric: 'HIJAB POLY PE', moq: 5, price: 45000, unit: 'pcs', note: 'Per pcs 110x110 cm' },
    { fabric: 'HIJAB VOAL SIGNATURE', moq: 5, price: 65000, unit: 'pcs', note: 'Per pcs 110x110 cm' },
    { fabric: 'BSY / BESWAY', moq: 5, price: 70000, unit: 'm²', note: 'Per meter persegi' },
    { fabric: 'DOBBY', moq: 5, price: 75000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'TOYOBO', moq: 5, price: 67000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'ERO GOLDEN', moq: 5, price: 70000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'OXFORD', moq: 5, price: 75000, unit: 'm', note: 'Per meter lari' },
  ]

  const cetakManual = [
    { fabric: 'HIJAB VOAL', moq: 200, price: 40000, unit: 'pcs', note: 'Per pcs 110x110 cm' },
    { fabric: 'KATUN RAYON', moq: 200, price: 40000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'PRIMA', moq: 200, price: 44000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'POPLIN', moq: 200, price: 50000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'BERKOLISIMA', moq: 200, price: 55000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'PRIMIS', moq: 200, price: 57000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'DOLBY', moq: 200, price: 58000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'SATIN', moq: 200, price: 58000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'POLINO', moq: 200, price: 44000, unit: 'm', note: 'Per meter lari' },
    { fabric: 'SANWOS', moq: 200, price: 44000, unit: 'm', note: 'Per meter lari' },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f7f5' }}>
      {/* HEADER */}
      <header style={{
        backgroundColor: '#1a3a52',
        color: '#ffffff',
        padding: '48px 20px'
      }}>
        <div style={maxWidth}>
          <Link href="/" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '24px',
            color: '#f5e6d3',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: '500'
          }}>
            ← Kembali
          </Link>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 16px 0'
          }}>Daftar Harga</h1>
          <p style={{
            fontSize: '18px',
            color: '#f5e6d3',
            margin: 0
          }}>Transparansi harga pabrik langsung. Hubungi kami untuk quote terbaik!</p>
        </div>
      </header>

      {/* CONTENT */}
      <div style={{
        ...maxWidth,
        padding: '60px 20px'
      }}>
        {/* DIGITAL SUBLIME SECTION */}
        <section style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#1a3a52',
              margin: '0 0 12px 0'
            }}>✨ Digital Sublime</h2>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0
            }}>Printing cepat dengan hasil warna tajam</p>
          </div>

          {/* TABLE */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#1a3a52', color: '#ffffff' }}>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Jenis Kain</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>MOQ</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Harga</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Unit</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>Catatan</th>
                  </tr>
                </thead>
                <tbody>
                  {digitalSublime.map((item, idx) => (
                    <tr key={idx} style={{
                      borderBottom: '1px solid #e5e7eb',
                      backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f9fafb'
                    }}>
                      <td style={{
                        padding: '16px',
                        fontWeight: 'bold',
                        color: '#1a3a52',
                        fontSize: '14px',
                        borderRight: '1px solid #e5e7eb'
                      }}>{item.fabric}</td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        borderRight: '1px solid #e5e7eb'
                      }}>
                        <span style={{
                          backgroundColor: 'rgba(201, 168, 118, 0.1)',
                          color: '#1a3a52',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          display: 'inline-block'
                        }}>
                          {item.moq}
                        </span>
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        color: '#c9a876',
                        borderRight: '1px solid #e5e7eb'
                      }}>
                        Rp {item.price.toLocaleString('id-ID')}
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#6b7280',
                        borderRight: '1px solid #e5e7eb'
                      }}>{item.unit}</td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MANUAL SCREEN PRINTING SECTION */}
        <section style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#1a3a52',
              margin: '0 0 12px 0'
            }}>🎨 Manual Screen Printing</h2>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0
            }}>Cetak tradisional dengan tinta meresap dalam - tahan lama</p>
          </div>

          {/* TABLE */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#1a3a52', color: '#ffffff' }}>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Jenis Kain</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>MOQ</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Harga</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      borderRight: '1px solid #e5e7eb'
                    }}>Unit</th>
                    <th style={{
                      padding: '16px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>Catatan</th>
                  </tr>
                </thead>
                <tbody>
                  {cetakManual.map((item, idx) => (
                    <tr key={idx} style={{
                      borderBottom: '1px solid #e5e7eb',
                      backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f9fafb'
                    }}>
                      <td style={{
                        padding: '16px',
                        fontWeight: 'bold',
                        color: '#1a3a52',
                        fontSize: '14px',
                        borderRight: '1px solid #e5e7eb'
                      }}>{item.fabric}</td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        borderRight: '1px solid #e5e7eb'
                      }}>
                        <span style={{
                          backgroundColor: 'rgba(201, 168, 118, 0.1)',
                          color: '#1a3a52',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          display: 'inline-block'
                        }}>
                          {item.moq}m
                        </span>
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        color: '#c9a876',
                        borderRight: '1px solid #e5e7eb'
                      }}>
                        Rp {item.price.toLocaleString('id-ID')}
                      </td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#6b7280',
                        borderRight: '1px solid #e5e7eb'
                      }}>{item.unit}</td>
                      <td style={{
                        padding: '16px',
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          backgroundImage: 'linear-gradient(to right, #1a3a52, #2a4a62)',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '48px 32px',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 0 24px 0'
          }}>Butuh Quote untuk Pesanan Anda?</h2>
          <a href="https://wa.me/6281142111?text=Halo%20Adiya%20Printex%21%20Saya%20mau%20tanya%20quote%20untuk%20order%20cetak%20kain." target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block',
            backgroundColor: '#25d366',
            color: '#ffffff',
            padding: '16px 32px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '16px',
            textDecoration: 'none',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
          }}>
            💬 Chat WhatsApp Sekarang
          </a>
        </section>
      </div>
    </div>
  )
}
