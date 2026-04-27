import { AuthProvider } from "./context/AuthContext";
import BarraNavegacao from "./components/BarraNavegacao";
import LoginArea from "./components/LoginArea";

export default function App() {
  return (
    // Provider envolve tudo → libera o contexto global
    <AuthProvider>

      {/* Componente que mostra o usuário */}
      <BarraNavegacao />

      {/* Componente de login/logout */}
      <LoginArea />

    </AuthProvider>
  );
}