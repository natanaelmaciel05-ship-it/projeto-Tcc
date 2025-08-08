"use client"

import { useState } from "react"

interface Session {
  id: number
  date: string
  summary: string
}

export default function FichasClinicas() {
  const [newNote, setNewNote] = useState("")
  const [clinicalHistory, setClinicalHistory] = useState(
    "Paciente apresenta quadro de ansiedade generalizada há aproximadamente 6 meses. Relata dificuldades para dormir e concentração no trabalho. Histórico familiar de transtornos de humor.",
  )
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: 1,
      date: "08/01/2024",
      summary:
        "Sessão focada em técnicas de respiração. Paciente demonstrou boa receptividade aos exercícios propostos.",
    },
    {
      id: 2,
      date: "01/01/2024",
      summary:
        "Primeira sessão. Anamnese completa realizada. Estabelecimento de rapport e definição de objetivos terapêuticos.",
    },
  ])

  const [editingSessionId, setEditingSessionId] = useState<number | null>(null)
  const [editingText, setEditingText] = useState("")

  const handleSaveNote = () => {
    if (newNote.trim()) {
      const newSession: Session = {
        id: Math.max(...sessions.map((s) => s.id)) + 1,
        date: new Date().toLocaleDateString("pt-BR"),
        summary: newNote.trim(),
      }
      setSessions((prev) => [newSession, ...prev])
      setNewNote("")
      alert("Anotação salva com sucesso!")
    } else {
      alert("Digite uma anotação antes de salvar!")
    }
  }

  const handleEditSession = (session: Session) => {
    setEditingSessionId(session.id)
    setEditingText(session.summary)
  }

  const handleSaveEdit = () => {
    if (editingText.trim()) {
      setSessions((prev) =>
        prev.map((session) =>
          session.id === editingSessionId ? { ...session, summary: editingText.trim() } : session,
        ),
      )
      setEditingSessionId(null)
      setEditingText("")
    }
  }

  const handleCancelEdit = () => {
    setEditingSessionId(null)
    setEditingText("")
  }

  const handleDeleteSession = (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta sessão?")) {
      setSessions((prev) => prev.filter((session) => session.id !== id))
    }
  }

  const handleSaveClinicalHistory = () => {
    alert("Histórico clínico salvo com sucesso!")
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Ficha Clínica</h1>
        <button
          onClick={handleSaveNote}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          Salvar Nova Anotação
        </button>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-gray-100">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-4xl">👩</div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Maria Silva</h2>
            <p className="text-gray-600 mb-1">45 anos • Feminino</p>
            <p className="text-gray-600 mb-1">📞 (11) 99999-3333</p>
            <p className="text-gray-600">📧 maria.silva@email.com</p>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Histórico Clínico</h3>
              <button
                onClick={handleSaveClinicalHistory}
                className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
              >
                Salvar Histórico
              </button>
            </div>
            <textarea
              value={clinicalHistory}
              onChange={(e) => setClinicalHistory(e.target.value)}
              className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite o histórico clínico do paciente..."
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sessões Anteriores</h3>
            <div className="space-y-4">
              {sessions.map((session) => (
                <div key={session.id} className="bg-gray-50 p-4 rounded-xl border-l-4 border-blue-500">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-sm font-semibold text-blue-600">{session.date}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditSession(session)}
                        className="text-blue-600 hover:bg-blue-100 px-2 py-1 rounded text-xs font-medium transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteSession(session.id)}
                        className="text-red-600 hover:bg-red-100 px-2 py-1 rounded text-xs font-medium transition-colors"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>

                  {editingSessionId === session.id ? (
                    <div>
                      <textarea
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full h-20 p-2 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={handleSaveEdit}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-600 transition-colors"
                        >
                          Salvar
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs font-medium hover:bg-gray-300 transition-colors"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-gray-700 leading-relaxed">{session.summary}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Nova Anotação</h3>
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite suas observações sobre a sessão atual..."
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSaveNote}
                className="bg-blue-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-600 transition-colors"
              >
                Salvar Anotação
              </button>
              <button
                onClick={() => setNewNote("")}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                Limpar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
