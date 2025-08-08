"use client"

import { useState } from "react"

export default function Configuracoes() {
  const [formData, setFormData] = useState({
    name: "Dr. Carlos Mendes",
    email: "carlos.mendes@email.com",
    phone: "(11) 99999-0000",
    emailNotifications: true,
    appointmentReminders: false,
    autoBackup: true,
    darkMode: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    console.log("Configurações salvas:", formData)
    alert("Configurações salvas com sucesso!")
  }

  const ToggleSwitch = ({
    checked,
    onChange,
    label,
  }: { checked: boolean; onChange: (value: boolean) => void; label: string }) => (
    <label className="flex items-center gap-3 cursor-pointer">
      <div className="relative">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
        <div className={`w-11 h-6 rounded-full transition-colors ${checked ? "bg-blue-500" : "bg-gray-300"}`}>
          <div
            className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform transform ${checked ? "translate-x-5" : "translate-x-0.5"} mt-0.5`}
          />
        </div>
      </div>
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
      </div>

      <div className="max-w-2xl space-y-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Informações Pessoais</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nome do Terapeuta</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Preferências</h3>
          <div className="space-y-4">
            <ToggleSwitch
              checked={formData.emailNotifications}
              onChange={(value) => handleInputChange("emailNotifications", value)}
              label="Notificações por email"
            />
            <ToggleSwitch
              checked={formData.appointmentReminders}
              onChange={(value) => handleInputChange("appointmentReminders", value)}
              label="Lembretes de consulta"
            />
            <ToggleSwitch
              checked={formData.autoBackup}
              onChange={(value) => handleInputChange("autoBackup", value)}
              label="Backup automático"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Aparência</h3>
          <ToggleSwitch
            checked={formData.darkMode}
            onChange={(value) => handleInputChange("darkMode", value)}
            label="Modo escuro"
          />
        </div>

        <div className="flex gap-4 justify-end">
          <button className="px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm"
          >
            Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  )
}
