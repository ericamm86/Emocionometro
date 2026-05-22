import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { getEmotions } from "../services/emotion.service";

export default function History() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEmotions()
      .then(setRecords)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <span className="text-sm font-medium text-teal-300">Linha do tempo</span>
        <h1 className="mt-2 text-3xl font-bold tracking-normal text-white">Historico emocional</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Consulte registros, notas e variacoes de humor, estresse e energia.
        </p>
      </header>

      <section className="panel overflow-hidden">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-lg font-semibold text-white">Registros</h2>
        </div>

        {loading ? (
          <p className="p-5 text-sm text-muted">Carregando historico...</p>
        ) : records.length === 0 ? (
          <p className="p-5 text-sm text-muted">Nenhum registro emocional cadastrado.</p>
        ) : (
          <div className="divide-y divide-line">
            {records.map((record) => (
              <article key={record.id} className="grid gap-4 px-5 py-4 lg:grid-cols-[11rem_1fr_1fr] lg:items-center">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CalendarDays size={17} className="text-teal-300" />
                  {new Date(record.data).toLocaleDateString("pt-BR")}
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <Metric label="Humor" value={record.humor} />
                  <Metric label="Estresse" value={record.estresse} tone="rose" />
                  <Metric label="Energia" value={record.energia} tone="amber" />
                </div>
                <p className="text-sm text-slate-300">{record.anotacao || "Sem anotacao."}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Metric({ label, value, tone = "teal" }) {
  const colors = {
    teal: "text-teal-300",
    rose: "text-rose-300",
    amber: "text-amber-300"
  };

  return (
    <span className="rounded-lg border border-line bg-[#10161d] px-3 py-2">
      <small className="block text-xs text-muted">{label}</small>
      <strong className={colors[tone]}>{value}/10</strong>
    </span>
  );
}
