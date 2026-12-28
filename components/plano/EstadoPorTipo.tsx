import { Card } from "@/components/ui/Card";
import { TypeIcon } from "@/components/ui/TypeIcon";
import { EtiquetaChip } from "@/components/plano/EtiquetaChip";
import { STATUS_TIPO_CLASSE, STATUS_TIPO_LABEL } from "@/constants/plano";
import type { EstadoTipo } from "@/models/plano";

type EstadoPorTipoProps = {
  estados: EstadoTipo[];
};

/** Só o que falta fica à mostra; os tipos já cobertos vêm recolhidos. */
export function EstadoPorTipo({ estados }: EstadoPorTipoProps) {
  const faltando = estados.filter((estado) => estado.falta);
  const cobertos = estados.filter((estado) => !estado.falta);

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">
          Tipos que ainda preciso reforçar
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Do mais urgente ao menos urgente.
        </p>
        <ListaEstados estados={faltando} />
      </Card>

      <Card>
        <details>
          <summary className="cursor-pointer text-lg font-semibold">
            Tipos já cobertos · {cobertos.length}
          </summary>
          <ListaEstados estados={cobertos} />
        </details>
      </Card>
    </div>
  );
}

function ListaEstados({ estados }: EstadoPorTipoProps) {
  return (
    <ul className="mt-4 divide-y divide-border/50">
      {estados.map((estado) => (
        <li key={estado.tipo} className="py-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <TypeIcon
              tipo={estado.tipo}
              className="bg-secondary"
              compact
              mostrarNome
            />

            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                STATUS_TIPO_CLASSE[estado.status]
              }`}
            >
              {STATUS_TIPO_LABEL[estado.status]}
            </span>

            {estado.etiqueta && <EtiquetaChip etiqueta={estado.etiqueta} />}
          </div>

          <p className="mt-1.5 text-sm">
            <span className="text-muted-foreground">Titular: </span>
            {estado.titular}
          </p>

          {estado.falta && (
            <p className="mt-0.5 text-sm">
              <span className="text-muted-foreground">O que falta: </span>
              {estado.falta}
            </p>
          )}

          {estado.reservas && estado.reservas.length > 0 && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              Reservas: {estado.reservas.join(" · ")}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
