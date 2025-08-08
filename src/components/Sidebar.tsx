"use client"

interface SidebarProps {
  activePage: string
  setActivePage: (page: string) => void
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "agenda", label: "Agenda", icon: "📅" },
  { id: "pacientes", label: "Pacientes", icon: "👤" },
  { id: "fichas", label: "Fichas Clínicas", icon: "📝" },
  { id: "planos", label: "Planos Terapêuticos", icon: "🎯" },
  { id: "relatorios", label: "Relatórios", icon: "📈" },
  { id: "configuracoes", label: "Configurações", icon: "⚙️" },
]

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <nav className="fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 p-6 overflow-y-auto z-40">
      <ul className="space-y-1">
        {menuItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                activePage === item.id
                  ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span className="text-lg w-5 text-center">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
