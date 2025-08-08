"use client"

import { useState } from "react"

interface Patient {
  id: number
  name: string
  age: number
  phone: string
  email: string
  lastSession: string
  avatar: string
}

interface PacientesProps {
  searchQuery: string
}

export default function Pacientes({ searchQuery }: PacientesProps) {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 1,
      name: "João Santos",
      age: 32,
      phone: "(11) 99999-1111",
      email: "joao.santos@email.com",
      lastSession: "10/01/2024",
      avatar: "👨",
    },
    {
      id: 2,
      name: "Ana Costa",
      age: 28,
      phone: "(11) 99999-2222",
      email: "ana.costa@email.com",
      lastSession: "12/01/2024",
      avatar: "👩",
    },
    {
      id: 3,
      name: "Maria Silva",
      age: 45,
      phone: "(11) 99999-3333",
      email: "maria.silva@email.com",
      lastSession: "08/01/2024",
      avatar: "👩",
    },
    {
      id: 4,
      name: "Pedro Oliveira",
      age: 38,
      phone: "(11) 99999-4444",
      email: "pedro.oliveira@email.com",
      lastSession: "05/01/2024",
      avatar: "👨",
    },
  ])

  const [showNewForm, setShowNewForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    avatar: "👤",
  })

  const filteredPatients = patients.filter((patient) => patient.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleNewPatient = () => {
    setFormData({ name: "", age: "", phone: "", email: "", avatar: "👤" })
    setEditingId(null)
    setShowNewForm(true)
  }

  const handleEdit = (patient: Patient) => {
    setFormData({
      name: patient.name,
      age: patient.age.toString(),
      phone: patient.phone,
      email: patient.email,
      avatar: patient.avatar,
    })
    setEditingId(patient.id)
    setShowNewForm(true)
  }

  const handleSave = () => {
    if (!formData.name || !formData.age || !formData.phone || !formData.email) {
      alert("Preencha todos os campos!")
      return
    }

    if (editingId) {
      setPatients((prev) =>
        prev.map((patient) =>
          patient.id === editingId
            ? {
                ...patient,
                name: formData.name,
                age: Number.parseInt(formData.age),
                phone: formData.phone,
                email: formData.email,
                avatar: formData.avatar,
              }
            : patient,
        ),
      )
    } else {
      const newPatient: Patient = {
        id: Math.max(...patients.map((p) => p.id)) + 1,
        name: formData.name,
        age: Number.parseInt(formData.age),
        phone: formData.phone,
        email: formData.email,
        avatar: formData.avatar,
        lastSession: "Nunca",
      }
      setPatients((prev) => [...prev, newPatient])
    }

    setShowNewForm(false)
    setEditingId(null)
    setFormData({ name: "", age: "", phone: "", email: "", avatar: "👤" })
  }

  const handleRemove = (id: number) => {
    if (confirm("Tem certeza que deseja remover este paciente?")) {
      setPatients((prev) => prev.filter((patient) => patient.id !== id))
    }
  }

  const handleViewRecord = (patient: Patient) => {
    setSelectedPatient(patient)
  }

  const avatarOptions = ["👨", "👩", "👤", "🧑", "👨‍💼", "👩‍💼", "👨‍⚕️", "👩‍⚕️"]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pacientes</h1>
        <button
          onClick={handleNewPatient}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          + Adicionar Paciente
        </button>
      </div>

      {showNewForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {editingId ? "Editar Paciente" : "Novo Paciente"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Nome completo"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Idade</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                placeholder="Idade"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="(11) 99999-9999"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="email@exemplo.com"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Avatar</label>
              <div className="flex gap-2">
                {avatarOptions.map((avatar) => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, avatar }))}
                    className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-lg transition-colors ${
                      formData.avatar === avatar
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              {editingId ? "Salvar Alterações" : "Adicionar Paciente"}
            </button>
            <button
              onClick={() => setShowNewForm(false)}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                {patient.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{patient.name}</h3>
                <p className="text-gray-600 text-sm mb-1">
                  {patient.age} anos • {patient.phone}
                </p>
                <p className="text-gray-500 text-xs">Última sessão: {patient.lastSession}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleViewRecord(patient)}
                className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Ver Ficha
              </button>
              <button
                onClick={() => handleEdit(patient)}
                className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => handleRemove(patient.id)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">{searchQuery ? "Nenhum paciente encontrado" : "Nenhum paciente cadastrado"}</p>
        </div>
      )}

      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-3xl">
                {selectedPatient.avatar}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedPatient.name}</h3>
                <p className="text-gray-600">{selectedPatient.age} anos</p>
              </div>
            </div>
            <div className="space-y-2 mb-6">
              <p className="text-sm">
                <strong>Telefone:</strong> {selectedPatient.phone}
              </p>
              <p className="text-sm">
                <strong>Email:</strong> {selectedPatient.email}
              </p>
              <p className="text-sm">
                <strong>Última sessão:</strong> {selectedPatient.lastSession}
              </p>
            </div>
            <button
              onClick={() => setSelectedPatient(null)}
              className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
