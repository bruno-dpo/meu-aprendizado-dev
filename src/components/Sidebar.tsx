import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PawPrint,
  Heart,
  SearchCheck,
  Home,
  Package,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/animais', icon: PawPrint, label: 'Animais Resgatados' },
  { to: '/adocao', icon: Heart, label: 'Adoção' },
  { to: '/reunificacao', icon: SearchCheck, label: 'Reunificação' },
  { to: '/abrigos', icon: Home, label: 'Abrigos' },
  { to: '/recursos', icon: Package, label: 'Recursos' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col min-h-screen fixed top-0 left-0 z-40">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-xl">
            🐾
          </div>
          <div>
            <p className="font-bold text-slate-800 leading-tight">Abrigo RS</p>
            <p className="text-xs text-slate-400 leading-tight">
              Proteção Animal
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-emerald-50 rounded-xl p-4">
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            Situação de Emergência
          </p>
          <p className="text-xs text-emerald-600">
            Enchentes RS – Maio 2024
          </p>
          <p className="text-xs text-emerald-600 mt-1">
            Sistema de gestão de animais resgatados
          </p>
        </div>
      </div>
    </aside>
  );
}
