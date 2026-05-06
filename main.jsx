import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Plus, Trash2, ClipboardList, Download, CheckCircle2 } from 'lucide-react';
import './style.css';

const STORAGE_KEY = 'immersion_tecnicos_v2';
const seed = [
  { id: crypto.randomUUID(), nome: 'João Silva', funcao: 'Técnico de Som', telefone: '(11) 99999-0000', rg: '00.000.000-0', cpf: '000.000.000-00', selecionado: false },
  { id: crypto.randomUUID(), nome: 'Maria Souza', funcao: 'Iluminação', telefone: '(11) 98888-0000', rg: '11.111.111-1', cpf: '111.111.111-11', selecionado: false }
];

function loadTecnicos() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || seed; } catch { return seed; }
}

function App() {
  const [tecnicos, setTecnicos] = useState(loadTecnicos);
  const [busca, setBusca] = useState('');
  const [form, setForm] = useState({ nome: '', funcao: '', telefone: '', rg: '', cpf: '' });

  const salvar = (lista) => { setTecnicos(lista); localStorage.setItem(STORAGE_KEY, JSON.stringify(lista)); };
  const filtrados = useMemo(() => tecnicos.filter(t => `${t.nome} ${t.funcao} ${t.cpf} ${t.rg}`.toLowerCase().includes(busca.toLowerCase())), [tecnicos, busca]);
  const selecionados = tecnicos.filter(t => t.selecionado);

  function adicionar(e) {
    e.preventDefault();
    if (!form.nome.trim()) return;
    salvar([{ id: crypto.randomUUID(), selecionado: false, ...form }, ...tecnicos]);
    setForm({ nome: '', funcao: '', telefone: '', rg: '', cpf: '' });
  }

  function toggle(id) { salvar(tecnicos.map(t => t.id === id ? { ...t, selecionado: !t.selecionado } : t)); }
  function remover(id) { salvar(tecnicos.filter(t => t.id !== id)); }

  function gerarLista() {
    const data = new Date().toLocaleDateString('pt-BR');
    const linhas = selecionados.map((t, i) => `${i + 1}. ${t.nome} | ${t.funcao} | Tel: ${t.telefone} | RG: ${t.rg} | CPF: ${t.cpf}`).join('\n');
    const texto = `IMMERSION SOM ILUMINAÇÃO E IMAGEM\nLista de técnicos para evento\nData: ${data}\n\n${linhas || 'Nenhum técnico selecionado.'}`;
    navigator.clipboard.writeText(texto);
    alert('Lista copiada. Agora é só colar no WhatsApp, e-mail ou documento.');
  }

  return <main>
    <section className="hero">
      <img src="/logo.jpg" alt="Immersion" className="logo" />
      <div>
        <p className="eyebrow">App Premium</p>
        <h1>Immersion Eventos</h1>
        <p>Cadastre técnicos, selecione a equipe e gere a lista com RG e CPF para enviar ao cliente.</p>
      </div>
    </section>

    <section className="panel stats">
      <div><strong>{tecnicos.length}</strong><span>técnicos cadastrados</span></div>
      <div><strong>{selecionados.length}</strong><span>selecionados</span></div>
      <button onClick={gerarLista} className="primary"><ClipboardList size={18}/> Gerar lista</button>
    </section>

    <section className="grid">
      <form className="panel form" onSubmit={adicionar}>
        <h2><Plus size={20}/> Novo técnico</h2>
        {['nome','funcao','telefone','rg','cpf'].map(c => <input key={c} placeholder={c.toUpperCase()} value={form[c]} onChange={e => setForm({...form, [c]: e.target.value})} />)}
        <button className="primary" type="submit">Adicionar cadastro</button>
      </form>

      <section className="panel list">
        <div className="search"><Search size={18}/><input placeholder="Buscar por nome, função, RG ou CPF" value={busca} onChange={e => setBusca(e.target.value)} /></div>
        {filtrados.map(t => <article key={t.id} className={t.selecionado ? 'card selected' : 'card'}>
          <button className="check" onClick={() => toggle(t.id)}>{t.selecionado ? <CheckCircle2/> : 'Selecionar'}</button>
          <div><h3>{t.nome}</h3><p>{t.funcao}</p><small>Tel: {t.telefone} · RG: {t.rg} · CPF: {t.cpf}</small></div>
          <button className="ghost" onClick={() => remover(t.id)}><Trash2 size={17}/></button>
        </article>)}
      </section>
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
