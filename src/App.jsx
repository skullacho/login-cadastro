import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="titulo">LOGIN</h1>

      <label className="label">USUÁRIO:</label>
      <input type="text" className="input" />

      <label className="label">SENHA:</label>
      <input type="password" className="input" />

      <div className="linha-opcoes">
        <label className="checkbox">
          <input type="checkbox" /> Manter conectado
        </label>
        <a href="#" className="link-aux">esqueceu a senha?</a>
      </div>

      <button className="botao">ENTRAR</button>

      <p className="subtitulo">LOGAR COM</p>
      <div className="icones">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="facebook" />
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="google" />
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" alt="apple" />
      </div>

      <p className="texto-final">
        NÃO TEM CONTA? <Link to="/cadastro" className="link-aux">Inscrever-se</Link>
      </p>
    </div>
  );
}

export default App;
