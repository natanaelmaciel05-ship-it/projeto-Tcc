"use client"

import { useState } from "react"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import Dashboard from "./components/pages/Dashboard"
import Agenda from "./components/pages/Agenda"
import Pacientes from "./components/pages/Pacientes"
import FichasClinicas from "./components/pages/FichasClinicas"
import PlanosTerapeuticos from "./components/pages/PlanosTerapeuticos"
import Relatorios from "./components/pages/Relatorios"
import Configuracoes from "./components/pages/Configuracoes"

function App() {
  const [activePage, setActivePage] = useState("dashboard")
  const [searchQuery, setSearchQuery] = useState("")

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />
      case "agenda":
        return <Agenda />
      case "pacientes":
        return <Pacientes searchQuery={searchQuery} />
      case "fichas":
        return <FichasClinicas />
      case "planos":
        return <PlanosTerapeuticos />
      case "relatorios":
        return <Relatorios />
      case "configuracoes":
        return <Configuracoes />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="ml-64 mt-16 p-8 min-h-screen">{renderPage()}</main>
    </div>
  )
}

export default App
