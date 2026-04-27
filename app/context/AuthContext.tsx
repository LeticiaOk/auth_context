"use client"; // necessário no Next.js para usar hooks no client

import { createContext, useState } from "react";

// Definimos o formato (contrato) do nosso contexto
interface AuthContextProps {
  usuario: string | null; // nome do usuário ou null se deslogado
  estaLogado: boolean; // indica se está logado ou não
  login: (nome: string) => void; // função para logar
  logout: () => void; // função para deslogar
}

// Criamos o contexto global (começa como undefined)
export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

// Criamos o Provider que vai envolver a aplicação
export function AuthProvider({ children }: { children: React.ReactNode }) {
  
  // Estado que guarda o usuário logado
  const [usuario, setUsuario] = useState<string | null>(null);

  // Função de login → salva o nome do usuário
  function login(nome: string) {
    setUsuario(nome);
  }

  // Função de logout → remove o usuário
  function logout() {
    setUsuario(null);
  }

  return (
    // Aqui disponibilizamos os dados para toda a aplicação
    <AuthContext.Provider
      value={{
        usuario, // nome do usuário
        estaLogado: !!usuario, // transforma em boolean (true/false)
        login, // função login
        logout, // função logout
      }}
    >
      {children} {/* componentes filhos terão acesso ao contexto */}
    </AuthContext.Provider>
  );
}