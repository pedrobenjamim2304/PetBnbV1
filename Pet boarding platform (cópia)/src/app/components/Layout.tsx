import React from "react"
import { Outlet, Link, useLocation } from "react-router"
import { Dog, Search, MessageSquare, Home } from "lucide-react"
import { Toaster } from "sonner"
import { Button } from "./ui/Button"

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Toaster position="top-center" richColors />

      {/* Desktop Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 text-rose-500 hover:opacity-80 transition-opacity">
            <Dog className="w-8 h-8" />
            <span className="text-2xl font-bold tracking-tight">Pet Stay</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${isActive('/') && !isActive('/hosting') ? 'text-rose-500' : 'text-slate-700'}`}
            >
              Início
            </Link>
            <Link
              to="/search"
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${isActive('/search') ? 'text-rose-500' : 'text-slate-700'}`}
            >
              Buscar
            </Link>
            <Link
              to="/hosting"
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${isActive('/hosting') ? 'text-rose-500' : 'text-slate-700'}`}
            >
              Seja um anfitrião
            </Link>
            <Link
              to="/chat"
              className={`text-sm font-medium transition-colors hover:text-rose-500 relative ${isActive('/chat') ? 'text-rose-500' : 'text-slate-700'}`}
            >
              Mensagens
              <span className="absolute -top-1 -right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                Entrar
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="sm" className="bg-rose-500 hover:bg-rose-600 text-white">
                Cadastrar
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Dog className="w-6 h-6 text-rose-500" />
                <span className="text-xl font-bold">Pet Stay</span>
              </div>
              <p className="text-slate-400 text-sm">
                Um lar longe de casa para seu melhor amigo.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/about" className="hover:text-white transition-colors">Sobre nós</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Carreiras</Link></li>
                <li><Link to="/press" className="hover:text-white transition-colors">Imprensa</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/help" className="hover:text-white transition-colors">Central de ajuda</Link></li>
                <li><Link to="/safety" className="hover:text-white transition-colors">Segurança</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contato</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Hospedar</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/hosting" className="hover:text-white transition-colors">Seja um anfitrião</Link></li>
                <li><Link to="/resources" className="hover:text-white transition-colors">Recursos</Link></li>
                <li><Link to="/community" className="hover:text-white transition-colors">Comunidade</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
            © 2026 Pet Stay. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}