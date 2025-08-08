"use client"

import { useState } from "react"

interface Appointment {
  id: number
  date: string
  time: string
  patient: string
  status: "confirmed" | "pending" | "cancelled"
}

export default function Agenda() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      date: "2024-01-15",
      time: "09:00",
      patient: "João Santos",
      status: "confirmed",
    },
    {
      id: 2,
      date: "2024-01-15",
      time: "10:30",
      patient: "Ana Costa",
      status: "pending",
    },
    {
      id: 3,
      date: "2024-01-15",
      time: "14:30",
      patient: "Maria Silva",
      status: "confirmed",
    },
    {
      id: 4,
      date: "2024-01-16",
      time: "08:30",
      patient: "Pedro Oliveira",
      status: "cancelled",
    },
  ])

  const [showNewForm, setShowNewForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    patient: "",
    status: "pending" as const,
  })

  const handleNewAppointment = () => {
    setFormData({ date: "", time: "", patient: "", status: "pending" })
    setEditingId(null)
    setShowNewForm(true)
  }

  const handleEdit = (appointment: Appointment) => {
    setFormData({
      date: appointment.date,
      time: appointment.time,
      patient: appointment.patient,
      status: appointment.status,
    })
    setEditingId(appointment.id)
    setShowNewForm(true)
  }

  const handleSave = () => {
    if (!formData.date || !formData.time || !formData.patient) {
      alert("Preencha todos os campos!")
      return
    }

    if (editingId) {
      setAppointments((prev) => prev.map((apt) => (apt.id === editingId ? { ...apt, ...formData } : apt)))
    } else {
      const newAppointment: Appointment = {
        id: Math.max(...appointments.map((a) => a.id)) + 1,
        ...formData,
      }
      setAppointments((prev) => [...prev, newAppointment])
    }

    setShowNewForm(false)
    setEditingId(null)
    setFormData({ date: "", time: "", patient: "", status: "pending" })
  }

  const handleCancel = (id: number) => {
    setAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, status: "cancelled" as const } : apt)))
  }

  const handleRemove = (id: number) => {
    if (confirm("Tem certeza que deseja remover esta consulta?")) {
      setAppointments((prev) => prev.filter((apt) => apt.id !== id))
    }
  }

  const handleReschedule = (appointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointment.id ? { ...apt, status: "pending" as const } : apt)),
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      confirmed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      cancelled: "bg-red-100 text-red-800",
    }

    const labels = {
      confirmed: "Confirmado",
      pending: "Pendente",
      cancelled: "Cancelado",
    }

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Agenda</h1>
        <button
          onClick={handleNewAppointment}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          + Nova Consulta
        </button>
      </div>

      {showNewForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {editingId ? "Editar Consulta" : "Nova Consulta"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Data</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hora</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Paciente</label>
              <input
                type="text"
                value={formData.patient}
                onChange={(e) => setFormData((prev) => ({ ...prev, patient: e.target.value }))}
                placeholder="Nome do paciente"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as any }))}
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="pending">Pendente</option>
                <option value="confirmed">Confirmado</option>
                <option value="cancelled">Cancelado</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              {editingId ? "Salvar Alterações" : "Criar Consulta"}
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

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Data</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Hora</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Paciente</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900">{formatDate(appointment.date)}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{appointment.time}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{appointment.patient}</td>
                <td className="px-6 py-4">{getStatusBadge(appointment.status)}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(appointment)}
                      className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      Editar
                    </button>
                    {appointment.status === "cancelled" ? (
                      <>
                        <button
                          onClick={() => handleReschedule(appointment)}
                          className="text-green-600 hover:bg-green-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                        >
                          Reagendar
                        </button>
                        <button
                          onClick={() => handleRemove(appointment.id)}
                          className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                        >
                          Remover
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleCancel(appointment.id)}
                        className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {appointments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Nenhuma consulta agendada</p>
        </div>
      )}
    </div>
  )
}
