import React, { useState } from "react";

export default function AprovarEtapa() {
  // dados estáticos do exemplo (substitua pelos seus dados / props / api)
  const etapa = {
    titulo: "Design da Página Inicial",
    descricao: "O prestador finalizou o layout conforme combinado.",
    valor: 350.0, // em reais
  };

  const [aprovado, setAprovado] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formatBRL = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const handleAprovar = async () => {
    setError(null);
    setLoading(true);

    try {
      // Simulação de chamada API:
      // Troque este bloco por fetch('/api/aprovar', { method: 'POST', body: ... })
      await new Promise((res) => setTimeout(res, 900));

      // Se API retornar OK:
      setAprovado(true);
      // console.log("API: etapa aprovada, liberar R$", etapa.valor);
    } catch (err) {
      setError("Erro ao aprovar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow mx-auto" style={{ maxWidth: 560 }}>
        <div className="card-body">
          <h4 className="card-title text-center mb-3">Aprovação de Etapa</h4>

          <div className="mb-3">
            <label className="form-label fw-bold">Etapa concluída:</label>
            <div className="border rounded p-3 bg-white">{etapa.titulo}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Descrição da etapa:</label>
            <div className="border rounded p-3 bg-white">{etapa.descricao}</div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Valor a liberar:</label>
            <div className="alert alert-success fs-5 mb-0">
              {formatBRL(etapa.valor)}
            </div>
          </div>

          {!aprovado ? (
            <>
              {error && <div className="alert alert-danger">{error}</div>}

              <button
                className="btn btn-primary w-100 py-2"
                onClick={handleAprovar}
                disabled={loading}
              >
                {loading ? "Aprovando..." : "✔ Aprovar etapa"}
              </button>
            </>
          ) : (
            <div className="alert alert-success text-center mb-0">
              🎉 Etapa aprovada — valor liberado: {formatBRL(etapa.valor)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
