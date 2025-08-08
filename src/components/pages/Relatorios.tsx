export default function Relatorios() {
  const progressData = [
    { name: "Maria Silva", progress: 75 },
    { name: "João Santos", progress: 90 },
    { name: "Ana Costa", progress: 60 },
    { name: "Pedro Oliveira", progress: 45 },
  ]

  const frequencyData = [
    { patient: "Maria Silva", scheduled: 8, attended: 7, rate: 87.5 },
    { patient: "João Santos", scheduled: 6, attended: 6, rate: 100 },
    { patient: "Ana Costa", scheduled: 10, attended: 8, rate: 80 },
    { patient: "Pedro Oliveira", scheduled: 4, attended: 3, rate: 75 },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
        <button className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm">
          Gerar Relatório
        </button>
      </div>

      <div className="space-y-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Progresso dos Pacientes</h3>
          <div className="space-y-4">
            {progressData.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-gray-700">{item.name}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="w-12 text-sm font-semibold text-blue-600 text-right">{item.progress}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Frequência por Paciente</h3>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Paciente</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Sessões Agendadas</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Sessões Realizadas</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Taxa de Comparecimento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {frequencyData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-900">{row.patient}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{row.scheduled}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{row.attended}</td>
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{row.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-sm">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">📊</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Média de Comparecimento</h3>
              <div className="text-3xl font-bold text-blue-600 mb-1">85.6%</div>
              <p className="text-sm text-gray-500">Baseado nos últimos 30 dias</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
