import './App.css';
import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import { ImageCard } from "./components/ImageCard";

function App() {

  const [imagens, setImagens] = useState<
    { src: string; legenda: string }[]
  >(() => {
    const dadosSalvos = localStorage.getItem("imagens");
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  const [url, setUrl] = useState("");
  const [legenda, setLegenda] = useState("");

  function adicionarImagem() {
    if (!url || !legenda) return;

    const novaImagem = { src: url, legenda };
    setImagens([...imagens, novaImagem]);

    setUrl("");
    setLegenda("");
  }

  // 🔥 salva automaticamente no navegador
  useEffect(() => {
    localStorage.setItem("imagens", JSON.stringify(imagens));
  }, [imagens]);

  return (
    <div className="container">
      
      <h1>📝 Lista de Tarefas</h1>

      <div className="card">
        <TodoList />
      </div>

      <h1>🖼️ Galeria de Imagens</h1>

      {/* Formulário */}
      <div className="form">
        <input
          type="text"
          placeholder="URL da imagem"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <input
          type="text"
          placeholder="Legenda"
          value={legenda}
          onChange={(e) => setLegenda(e.target.value)}
        />

        <button onClick={adicionarImagem}>
          Adicionar
        </button>
      </div>

      {/* Galeria */}
      <div className="grid">
        {imagens.map((img, index) => (
          <ImageCard
            key={index}
            src={img.src}
            legenda={img.legenda}
          />
        ))}
      </div>

    </div>
  );
}

export default App;