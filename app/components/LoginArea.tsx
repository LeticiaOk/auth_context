"use client";

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function LoginArea() {
  
  // Pegamos o contexto global
  const context = useContext(AuthContext);

  // Estado local apenas para o input
  const [nome, setNome] = useState("");

  // Segurança: garante uso dentro do Provider
  if (!context) {
    throw new Error("LoginArea precisa estar dentro do Provider");
  }

  // Pegamos funções e estado do contexto
  const { estaLogado, login, logout } = context;

  return (
    <div className="login-container">

      {/* Se NÃO estiver logado */}
      {!estaLogado ? (
        <>
          {/* Input para digitar o nome */}
          <input
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)} // atualiza o estado local
          />

          {/* Botão de login */}
          <button className="btn-login" onClick={() => login(nome)}>
            Entrar
          </button>
        </>
      ) : (
        /* Se estiver logado */
        <button className="btn-logout" onClick={logout}>
          Sair da conta
        </button>
      )}

    </div>
  );
}