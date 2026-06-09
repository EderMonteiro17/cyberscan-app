import { useState } from 'react'

interface ScanResult {
  filename: string;
  safe: boolean;
  score: number;
  message: string;
}

function App() {
  const [filename, setFilename] = useState('')
  const [fileSize, setFileSize] = useState(1000)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [loading, setLoading] = useState(false)

  const handleScanReal = async () => {
    if (!filename) {
      alert('Por favor, introduz o nome de um ficheiro!')
      return
    }
    
    setLoading(true)
    setResult(null)

    try {
      // ⚠️ ATENÇÃO: Substitui o URL abaixo pelo link real que o teu Laravel Herd gerou!
      const URL_DO_LARAVEL = 'http://backend.test/api/secure-scan';

      const response = await fetch(URL_DO_LARAVEL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          filename: filename,
          file_size_kb: fileSize
        })
      })

      if (!response.ok) {
        throw new Error('Erro na resposta do servidor Laravel')
      }

      const data = await response.json()
      
      // Mapeia a resposta que veio do Python, passou pelo Laravel e chegou aqui
      setResult({
        filename: data.filename,
        safe: data.safe,
        score: data.score,
        message: data.message
      })

    } catch (error) {
      console.error('Erro de ligação:', error)
      alert('Não foi possível ligar ao Laravel. Verifica se o Herd está ativo!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, sans-serif', backgroundColor: '#121214', color: '#e1e1e6', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ color: '#04d361', marginBottom: '5px' }}>🛡️ CyberScan Dashboard</h1>
        <p style={{ color: '#a8a8b3', margin: 0 }}>Interface Real Integrada — TypeScript & Laravel & FastAPI</p>
      </header>

      <main style={{ background: '#202024', padding: '30px', borderRadius: '8px', width: '100%', maxWidth: '450px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Nome do Ficheiro Suspeito:</label>
          <input type="text" value={filename} onChange={(e) => setFilename(e.target.value)} placeholder="exemplo: malware_test.exe" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #323238', backgroundColor: '#121214', color: '#fff', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Tamanho Estimado ({fileSize} KB):</label>
          <input type="range" min="100" max="10000" step="100" value={fileSize} onChange={(e) => setFileSize(Number(e.target.value))} style={{ width: '100%', accentColor: '#04d361' }} />
        </div>

        <button onClick={handleScanReal} disabled={loading} style={{ width: '100%', padding: '14px', borderRadius: '4px', border: 'none', backgroundColor: '#04d361', color: '#000', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', transition: 'background 0.2s' }}>
          {loading ? 'A comunicar com o ecossistema...' : 'Enviar para Análise Real'}
        </button>

        {result && (
          <div style={{ marginTop: '25px', padding: '20px', borderRadius: '6px', backgroundColor: result.safe ? '#1c352d' : '#3c1e1e', border: `1px solid ${result.safe ? '#04d361' : '#f75a68'}` }}>
            <h3 style={{ margin: '0 0 10px 0', color: result.safe ? '#04d361' : '#f75a68' }}>
              {result.safe ? '✅ Ficheiro Seguro' : '❌ Perigo Detetado'}
            </h3>
            <p style={{ margin: '5px 0' }}><strong>Ficheiro:</strong> {result.filename}</p>
            <p style={{ margin: '5px 0' }}><strong>Score de Confiança:</strong> {result.score}/100</p>
            <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#e1e1e6' }}>{result.message}</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App