export default function Dashboard() {
  const cards = [
    {
      icon: "⏰",
      title: "Próxima Consulta",
      text: "Maria Silva - 14:30",
      meta: "Hoje",
    },
    {
      icon: "📊",
      title: "Resumo da Semana",
      text: "12 consultas realizadas",
      meta: "85% comparecimento",
    },
    {
      icon: "👥",
      title: "Pacientes em Acompanhamento",
      text: "24 pacientes ativos",
      meta: "3 novos este mês",
    },
    {
      icon: "🔔",
      title: "Avisos",
      text: "2 lembretes pendentes",
      meta: "Verificar agenda",
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Visão geral das suas atividades terapêuticas</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                {card.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{card.title}</h3>
                <p className="text-gray-700 text-sm mb-1">{card.text}</p>
                <span className="text-gray-500 text-xs">{card.meta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
