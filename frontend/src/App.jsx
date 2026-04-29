import { useState } from 'react'

function App() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensagem('Enviando...')
    
    try {
      const resposta = await fetch('http://127.0.0.1:8000/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email })
      })

      if (resposta.ok) {
        setMensagem('Lead cadastrado com sucesso!')
        setNome('')
        setEmail('')
      } else {
        setMensagem('Erro ao salvar o Lead.')
      }
    } catch (error) {
      setMensagem('Erro de conexão com o servidor Python.')
    }
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '400px', margin: '0 auto' }}>
      <h2>CRM Lite - TechBrabo</h2>
      <p>Cadastre um novo lead para análise.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Nome completo" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input 
          type="email" 
          placeholder="E-mail profissional" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '10px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px' }}>
          Cadastrar e Analisar
        </button>
      </form>

      {mensagem && <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{mensagem}</p>}
    </div>
  )
}

export default App