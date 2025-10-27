import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Cadastro() {
  return (
    <div className="container">
      <h1 className="titulo">CADASTRO</h1>

      <label className="label">NOME:</label>
      <input type="text" className="input" />

      <label className="label">E-MAIL:</label>
      <input type="email" className="input" />

      <label className="label">CPF:</label>
      <input type="text" className="input" />

      <div className="linha-dupla">
        <div>
          <label className="label">USUÁRIO:</label>
          <input type="text" className="input pequeno" />
        </div>
        <div>
          <label className="label">SENHA:</label>
          <input type="password" className="input pequeno" />
        </div>
      </div>

      <button className="botao">CADASTRAR</button>

      <p className="subtitulo">LOGAR COM</p>
      {/* achei umas imagens mó boas nesse site que ajuda devs */}
      <div className="icones">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="facebook" />
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="google" />
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" alt="apple" />
      </div>

      <p className="texto-final">
        JÁ TEM CONTA? <Link to="/" className="link-aux">Logar</Link>
      </p>
    </div>
  );
}

export default Cadastro;
