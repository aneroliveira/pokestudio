import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SpriteEvento } from "@/components/eventos/SpriteEvento";
import { proximosHolofotes, type Holofote } from "@/data/eventos/holofotes";
import { especiePorNome } from "@/services/eventos/especiePokemon";

const FUSO = "America/Sao_Paulo";

function diaKey(data: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(data);
}

function dataCurta(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: FUSO,
    day: "2-digit",
    month: "2-digit",
  }).format(new Date(iso));
}

/** Quando é o holofote em destaque, do jeito que se fala. */
function rotuloQuando(holofote: Holofote, agora: Date): string {
  const inicio = new Date(holofote.inicio);
  if (inicio <= agora) return "Acontecendo agora";
  if (diaKey(inicio) === diaKey(agora)) return "Hoje, 18h–19h";
  return `Quinta, ${dataCurta(holofote.inicio)}, 18h–19h`;
}

function Pokemon({ nome }: { nome: string }) {
  const especie = especiePorNome(nome);
  return (
    <div className="flex items-center gap-2">
      {especie && <SpriteEvento especie={especie} nome={nome} />}
      <span className="font-semibold">{nome}</span>
    </div>
  );
}

/** Hora do Holofote: o próximo em destaque e, embaixo, as quintas seguintes.
 *  Quando a hora termina, o da semana seguinte assume o destaque sozinho. */
export function HolofoteSemana({ agora }: { agora: Date }) {
  const [destaque, ...seguintes] = proximosHolofotes(agora);

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles className="h-4 w-4 text-muted-foreground" />
        Holofote da semana
      </h2>

      {!destaque ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Os próximos holofotes ainda não foram anunciados.
        </p>
      ) : (
        <div className="mt-4 rounded-2xl border border-primary/30 bg-primary/5 p-4">
          <p className="text-sm font-semibold text-primary">
            {rotuloQuando(destaque, agora)}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            {destaque.pokemon.map((nome) => (
              <Pokemon key={nome} nome={nome} />
            ))}
          </div>
          <p className="mt-3 text-sm">
            <span className="text-muted-foreground">Bônus:</span> {destaque.bonus}
          </p>
        </div>
      )}

      {seguintes.length > 0 && (
        <>
          <h3 className="mt-5 text-sm font-semibold text-muted-foreground">
            Próximas quintas
          </h3>
          <ul className="mt-1 divide-y divide-border">
            {seguintes.map((item) => (
              <li key={item.inicio} className="flex gap-4 py-3">
                <span className="w-11 shrink-0 pt-2.5 text-sm font-semibold tabular-nums">
                  {dataCurta(item.inicio)}
                </span>
                <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {item.pokemon.map((nome) => (
                      <Pokemon key={nome} nome={nome} />
                    ))}
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground sm:mt-0 sm:shrink-0">
                    {item.bonus}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}
