"use client";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function BarraNavegacao() {
  
  // Pegamos os dados do contexto
  const context = useContext(AuthContext);

  // Segurança: garante que está dentro do Provider
  if (!context) {
    throw new Error("Barra precisa estar dentro do Provider");
  }

  // Extraímos os dados necessários
  const { usuario, estaLogado } = context;

  return (
    <div className="navbar">
      
      {/* Se estiver logado, mostra nome. Senão, mostra Visitante */}
      <h3 >
        {estaLogado ? `Bem-vindo, ${usuario}` : "Visitante"}
      </h3>

    </div>
  );
}