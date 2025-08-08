"use client"

import { useState } from "react"

interface Plan {
  id: number
  objective: string
  description: string
  patient: string
  status: "in-progress" | "completed" | "paused"
  lastUpdate: string
}

export default function PlanosTerapeuticos() {
  const [plans, setPlans] = useState<Plan[]>([
    {
      id: 1,
      objective: "Reduzir sintomas de ansiedade",
      description: "Implementar técnicas de relaxamento e reestruturação cognitiva",
      patient: "Maria Silva",
      status: "in-progress",
      lastUpdate: "08/01/2024",
    },
    {
      id: 2,
      objective: "Melhorar qualidade do sono",
      description: "Estabelecer rotina de higiene do sono e técnicas de relaxamento",
      patient: "João Santos",
      status: "completed",
      lastUpdate: "05/01/2024",
    },
    {
      id: 3,
      objective: "Desenvolver habilidades sociais",
      description: "Trabalhar assertividade e comunicação interpessoal",
      patient: "Ana Costa",
      status: "in-progress",
      lastUpdate: "12/01/2024",
    },
    {
      id: 4,
      objective: "Controle de impulsos",
      description: "Técnicas de autocontrole e mindfulness",
      patient: "Pedro Oliveira",
      status: "paused",
      lastUpdate: "03/01/2024",
    },
  ])

  const [showNewForm, setShowNewForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    objective: "",
    description: "",
    patient: "",
    status: "in-progress" as const,
  })

  const patients = ["Maria Silva", "João Santos", "Ana Costa", "Pedro Oliveira"]

  const handleNewPlan = () => {
    setFormData({ objective: "", description: "", patient: "", status: "in-progress" })
    setEditingId(null)
    setShowNewForm(true)
  }

  const handleEdit = (plan: Plan) => {
    setFormData({
      objective: plan.objective,
      description: plan.description,
      patient: plan.patient,
      status: plan.status,
    })
    setEditingId(plan.id)
    setShowNewForm(true)
  }

  const handleSave = () => {
    if (!formData.objective || !formData.description || !formData.patient) {
      alert("Preencha todos os campos!")
      return
    }

    if (editingId) {
      setPlans((prev) =>
        prev.map((plan) =>
          plan.id === editingId
            ? {
                ...plan,
                ...formData,
                lastUpdate: new Date().toLocaleDateString("pt-BR"),
              }
            : plan,
        ),
      )
    } else {
      const newPlan: Plan = {
        id: Math.max(...plans.map((p) => p.id)) + 1,
        ...formData,
        lastUpdate: new Date().toLocaleDateString("pt-BR"),
      }
      setPlans((prev) => [...prev, newPlan])
    }

    setShowNewForm(false)
    setEditingId(null)
    setFormData({ objective: "", description: "", patient: "", status: "in-progress" })
  }

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este plano terapêutico?")) {
      setPlans((prev) => prev.filter((plan) => plan.id !== id))
    }
  }

  const handleStatusChange = (id: number, newStatus: Plan["status"]) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id
          ? {
              ...plan,
              status: newStatus,
              lastUpdate: new Date().toLocaleDateString("pt-BR"),
            }
          : plan,
      ),
    )
  }

  const getStatusConfig = (status: string) => {
    const configs = {
      "in-progress": {
        label: "Em andamento",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        cardBorder: "border-yellow-200",
      },
      completed: {
        label: "Concluído",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        cardBorder: "border-green-200",
      },
      paused: {
        label: "Pausado",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        cardBorder: "border-red-200",
      },
    }
    return configs[status as keyof typeof configs]
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Planos Terapêuticos</h1>
        <button
          onClick={handleNewPlan}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          + Novo Objetivo
        </button>
      </div>

      {showNewForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {editingId ? "Editar Plano Terapêutico" : "Novo Plano Terapêutico"}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Objetivo</label>
              <input
                type="text"
                value={formData.objective}
                onChange={(e) => setFormData((prev) => ({ ...prev, objective: e.target.value }))}
                placeholder="Ex: Reduzir sintomas de ansiedade"
                className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Descreva as técnicas e abordagens que serão utilizadas..."
                className="w-full h-20 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Paciente</label>
                <select
                  value={formData.patient}
                  onChange={(e) => setFormData((prev) => ({ ...prev, patient: e.target.value }))}
                  className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecione um paciente</option>
                  {patients.map((patient) => (
                    <option key={patient} value={patient}>
                      {patient}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as any }))}
                  className="w-full h-10 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="in-progress">Em andamento</option>
                  <option value="completed">Concluído</option>
                  <option value="paused">Pausado</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              {editingId ? "Salvar Alterações" : "Criar Plano"}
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => {
          const statusConfig = getStatusConfig(plan.status)
          return (
            <div
              key={plan.id}
              className={`bg-white rounded-xl p-6 shadow-sm border ${statusConfig.cardBorder} hover:shadow-md hover:-translate-y-1 transition-all duration-200 relative`}
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}
                >
                  {statusConfig.label}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEdit(plan)}
                    className="text-blue-600 hover:bg-blue-50 p-1 rounded text-xs font-medium transition-colors"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(plan.id)}
                    className="text-red-600 hover:bg-red-50 p-1 rounded text-xs font-medium transition-colors"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{plan.objective}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{plan.description}</p>

                <div className="space-y-1 mb-4">
                  <span className="text-sm text-gray-500">Paciente: {plan.patient}</span>
                  <br />
                  <span className="text-sm text-gray-500">
                    {plan.status === "completed" ? "Concluído em:" : "Última atualização:"} {plan.lastUpdate}
                  </span>
                </div>

                <div className="flex gap-2">
                  {plan.status !== "completed" && (
                    <button
                      onClick={() => handleStatusChange(plan.id, "completed")}
                      className="text-green-600 hover:bg-green-50 px-2 py-1 rounded text-xs font-medium transition-colors"
                    >
                      Concluir
                    </button>
                  )}
                  {plan.status !== "paused" && plan.status !== "completed" && (
                    <button
                      onClick={() => handleStatusChange(plan.id, "paused")}
                      className="text-red-600 hover:bg-red-50 px-2 py-1 rounded text-xs font-medium transition-colors"
                    >
                      Pausar
                    </button>
                  )}
                  {plan.status === "paused" && (
                    <button
                      onClick={() => handleStatusChange(plan.id, "in-progress")}
                      className="text-yellow-600 hover:bg-yellow-50 px-2 py-1 rounded text-xs font-medium transition-colors"
                    >
                      Retomar
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Nenhum plano terapêutico cadastrado</p>
        </div>
      )}
    </div>
  )
}
