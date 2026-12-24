"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { MiniaturasEvento } from "@/components/eventos/MiniaturasEvento";
import { Tabs } from "@/components/ui/Tabs";
import type { ItemEventoListado } from "@/services/eventos/miniaturasEvento";
import { ROTULO_ESTADO, ESTILO_ESTADO, COR_PONTO_ESTADO } from "@/constants/estadoEvento";

type EventosCalendarioProps = {
  eventos: ItemEventoListado[];
  /** ISO da data usada como "hoje" — vem do servidor (mesmo instante usado
   *  pra calcular o estado de cada evento) pra não abrir o calendário num
   *  mês diferente do que a listagem em lista considera "agora". */
  hojeISO: string;
};

const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/** Só a parte de data do ISO (ex.: "2026-08-18T10:00:00-03:00" → "2026-08-18"),
 *  sem passar por `Date` — os períodos dos eventos já vêm com offset
 *  explícito (-03:00), e converter via `new Date(iso).getDate()` usaria o
 *  fuso do navegador de quem visita, deslocando o dia pra quem não está no
 *  Brasil. */
function diaISO(iso: string): string {
  return iso.slice(0, 10);
}

/** Dia (YYYY-MM-DD) de um instante absoluto, no fuso de Brasília — ao
 *  contrário de `diaISO`, aqui a string de entrada NÃO carrega offset (é
 *  `agora.toISOString()`, em UTC), então fatiar os 10 primeiros caracteres
 *  dá o dia errado justamente das 21h às 23h59 (horário de Brasília), quando
 *  o UTC já virou o dia seguinte. Precisa converter de verdade pro fuso que
 *  os eventos usam ("horário local" = America/Sao_Paulo), não o fuso de
 *  quem está visitando. */
function diaLocalBrasilia(isoUTC: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(isoUTC));
}

function paraDataUTC(diaKey: string): Date {
  return new Date(`${diaKey}T00:00:00Z`);
}

function paraDiaKey(data: Date): string {
  return data.toISOString().slice(0, 10);
}

function somarDias(diaKey: string, quantidade: number): string {
  const data = paraDataUTC(diaKey);
  data.setUTCDate(data.getUTCDate() + quantidade);
  return paraDiaKey(data);
}

type EventoDoDia = ItemEventoListado;

/** Mapa dia → eventos que tocam aquele dia, expandindo cada evento por
 *  todo o intervalo entre `periodo.inicio` e `periodo.fim` (um evento de
 *  vários dias aparece em todos eles, não só no primeiro). */
function agruparPorDia(
  eventos: EventosCalendarioProps["eventos"],
): Map<string, EventoDoDia[]> {
  const mapa = new Map<string, EventoDoDia[]>();

  for (const item of eventos) {
    const inicio = diaISO(item.evento.periodo.inicio);
    const fim = diaISO(item.evento.periodo.fim);

    let cursor = inicio;
    // Guarda de segurança: evita loop infinito se algum evento tiver
    // `fim` antes de `inicio` por erro de cadastro.
    let voltas = 0;
    while (cursor <= fim && voltas < 366) {
      const lista = mapa.get(cursor) ?? [];
      lista.push(item);
      mapa.set(cursor, lista);
      cursor = somarDias(cursor, 1);
      voltas += 1;
    }
  }

  return mapa;
}

/** Separa o que começa no dia do que já vinha de antes. Evento de várias
 *  semanas repetido em toda casa escondia as novidades do calendário. */
function separarDoDia(eventosDoDia: EventoDoDia[], diaKey: string) {
  const comecam: EventoDoDia[] = [];
  const emAndamento: EventoDoDia[] = [];
  for (const item of eventosDoDia) {
    const lista = diaISO(item.evento.periodo.inicio) === diaKey ? comecam : emAndamento;
    lista.push(item);
  }
  return { comecam, emAndamento };
}

/** "2026-12-31T..." → "31/12". */
function diaMes(iso: string): string {
  const [, mes, dia] = diaISO(iso).split("-");
  return `${dia}/${mes}`;
}

/** O ano só aparece quando não é o corrente: "Novembro de 2026" +
 *  "Dezembro de 2026" não cabiam lado a lado no celular e as abas rolavam. */
function tituloMes(ano: number, mes: number, anoAtual: number): string {
  const data = new Date(Date.UTC(ano, mes, 1));
  const texto = data.toLocaleDateString("pt-BR", {
    month: "long",
    ...(ano === anoAtual ? {} : { year: "numeric" }),
    timeZone: "UTC",
  });
  // Só a primeira letra — `capitalize` do Tailwind maiusculiza "de" também.
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Nome do mês, sem ano (ex.: "Outubro") — usado no separador que marca a
 *  virada de mês dentro do grid (o grid de 6 semanas sempre fecha com uns
 *  dias do mês seguinte, pra completar a última semana). */
function nomeMes(mes: number): string {
  const data = new Date(Date.UTC(2000, mes, 1));
  const texto = data.toLocaleDateString("pt-BR", {
    month: "long",
    timeZone: "UTC",
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Uma semana do grid: 7 dias corridos a partir de `inicioKey`. */
function gerarSemana(inicioKey: string): string[] {
  return Array.from({ length: 7 }, (_, i) => somarDias(inicioKey, i));
}

export function EventosCalendario({ eventos, hojeISO }: EventosCalendarioProps) {
  const hojeKey = diaLocalBrasilia(hojeISO);
  const hoje = paraDataUTC(hojeKey);

  // Duas abas: mês vigente e o seguinte — sem navegação livre entre meses
  // (o seguinte entrou porque perto do fim do mês já tem bastante evento
  // confirmado pra frente). O grid de 6 semanas ainda cobre os dias de
  // fechamento do mês anterior/seguinte (ver `noMesAtual` abaixo).
  const abasMeses = [0, 1].map((deslocamento) => {
    const data = new Date(Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth() + deslocamento, 1));
    const ano = data.getUTCFullYear();
    const mes = data.getUTCMonth();
    return { ano, mes, rotulo: tituloMes(ano, mes, hoje.getUTCFullYear()) };
  });
  const rotulos = abasMeses.map((aba) => aba.rotulo);

  const [abaMes, setAbaMes] = useState(rotulos[0]);
  const { ano, mes } = abasMeses.find((aba) => aba.rotulo === abaMes) ?? abasMeses[0];

  const [diaSelecionado, setDiaSelecionado] = useState<string | null>(null);
  // Recolhido por padrão: cada casa mostra só o que começa no dia.
  const [mostrarAndamento, setMostrarAndamento] = useState(false);
  // Escolha manual no painel do dia aberto; null = padrão (ver `andamentoAberto`).
  const [andamentoNoDia, setAndamentoNoDia] = useState<boolean | null>(null);

  const eventosPorDia = useMemo(() => agruparPorDia(eventos), [eventos]);

  const semanas = useMemo(() => {
    const primeiroDoMes = new Date(Date.UTC(ano, mes, 1));
    const inicioGrid = somarDias(
      paraDiaKey(primeiroDoMes),
      -primeiroDoMes.getUTCDay(),
    );

    const linhas: string[][] = [];
    let cursor = inicioGrid;
    for (let semana = 0; semana < 6; semana += 1) {
      linhas.push(gerarSemana(cursor));
      cursor = somarDias(cursor, 7);
    }
    return linhas;
  }, [ano, mes]);

  return (
    <div className="space-y-3">
      <Tabs
        abas={rotulos}
        ativa={abaMes}
        onChange={(aba) => {
          setAbaMes(aba);
          // O dia aberto era do outro mês — fecha pra não abrir uma semana
          // de fechamento que por acaso tenha o mesmo dia.
          setDiaSelecionado(null);
          setAndamentoNoDia(null);
        }}
      />

      <button
        type="button"
        aria-expanded={mostrarAndamento}
        onClick={() => {
          setMostrarAndamento((v) => !v);
          setAndamentoNoDia(null);
        }}
        className="ml-auto flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
      >
        <ChevronDown
          aria-hidden
          className={cn("h-3.5 w-3.5 transition-transform", mostrarAndamento && "rotate-180")}
        />
        {mostrarAndamento ? "Recolher" : "Expandir"} eventos em andamento
      </button>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
        {DIAS_SEMANA.map((dia, indice) => {
          const fimDeSemana = indice === 0 || indice === 6;
          return (
            <div key={dia} className={fimDeSemana ? "text-primary/80" : undefined}>
              {dia}
            </div>
          );
        })}
      </div>

      <div className="space-y-1">
        {semanas.map((semana) => {
          const diaExpandidoNaSemana = semana.includes(diaSelecionado ?? "")
            ? diaSelecionado
            : null;
          const eventosDoDiaExpandido = diaExpandidoNaSemana
            ? eventosPorDia.get(diaExpandidoNaSemana) ?? []
            : [];
          const { comecam, emAndamento } = separarDoDia(
            eventosDoDiaExpandido,
            diaExpandidoNaSemana ?? "",
          );
          // Dia sem novidade já abre a lista: senão seriam dois toques pra
          // ver qualquer coisa.
          const andamentoAberto =
            andamentoNoDia ?? (mostrarAndamento || comecam.length === 0);
          // A semana corrente ganha a faixa "Esta semana"; o tom de cada
          // casa vem do dia (ver `tempoDia` abaixo).
          const semanaAtual = semana[0] <= hojeKey && hojeKey <= semana[6];

          return (
            <div key={semana[0]}>
              {semanaAtual && (
                <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Esta semana
                </span>
              )}
              <div
                className={cn(
                  "grid grid-cols-7 gap-1",
                  semanaAtual &&
                    "-mx-1 rounded-2xl bg-primary/[0.06] p-1 ring-1 ring-primary/25",
                )}
              >
                {semana.map((diaKey) => {
                  const data = paraDataUTC(diaKey);
                  const noMesAtual = data.getUTCMonth() === mes;
                  const eEhHoje = diaKey === hojeKey;
                  const eventosDoDia = eventosPorDia.get(diaKey) ?? [];
                  const temEventos = eventosDoDia.length > 0;
                  const { comecam: comecamNoDia, emAndamento: seguemNoDia } =
                    separarDoDia(eventosDoDia, diaKey);
                  // Novidades sempre na frente, pra não caírem no "+N mais".
                  const visiveis = mostrarAndamento
                    ? [...comecamNoDia, ...seguemNoDia]
                    : comecamNoDia;
                  const recolhidos = mostrarAndamento ? 0 : seguemNoDia.length;
                  const selecionado = diaKey === diaSelecionado;
                  const diaDaSemana = data.getUTCDay();
                  const fimDeSemana = diaDaSemana === 0 || diaDaSemana === 6;
                  // Passado: mais escuro, mas ainda clicável — o dia passou,
                  // não quer dizer que o evento acabou. Hoje: destaque cheio.
                  // Futuro: tom normal, com a borda um pouco mais clara.
                  const tempoDia: "passado" | "hoje" | "futuro" =
                    diaKey < hojeKey ? "passado" : eEhHoje ? "hoje" : "futuro";

                  return (
                    <button
                      key={diaKey}
                      type="button"
                      disabled={!temEventos}
                      aria-pressed={selecionado}
                      onClick={() => {
                        setDiaSelecionado((atual) => (atual === diaKey ? null : diaKey));
                        setAndamentoNoDia(null);
                      }}
                      className={cn(
                        "flex min-h-[40px] flex-col items-start gap-1 rounded-xl border p-1 text-left transition sm:min-h-[64px] sm:p-1.5",
                        noMesAtual ? "border-border/60" : "border-border/30",
                        tempoDia === "futuro" && noMesAtual && "border-foreground/15",
                        tempoDia === "hoje" && "border-primary/70 bg-primary/10",
                        fimDeSemana && tempoDia === "futuro" && !selecionado && "bg-primary/[0.03]",
                        temEventos && "hover:border-primary/40",
                        selecionado && "border-primary bg-primary/5",
                        !temEventos && "cursor-default",
                        tempoDia === "passado" && !selecionado && "bg-black/20 opacity-50",
                      )}
                    >
                      {/* Primeiro dia de um mês diferente do vigente — só
                          esse dia carrega o rótulo do mês, não a semana
                          inteira (a semana mistura dias dos dois meses). */}
                      {data.getUTCDate() === 1 && !noMesAtual && (
                        <span className="text-[8px] font-semibold uppercase leading-none tracking-wide text-primary/70">
                          {nomeMes(data.getUTCMonth()).slice(0, 3)}
                        </span>
                      )}

                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs",
                          !noMesAtual && "text-muted-foreground/50",
                          noMesAtual && !eEhHoje && fimDeSemana && "text-primary/80",
                          noMesAtual && !eEhHoje && !fimDeSemana && "text-foreground/80",
                          eEhHoje && "bg-primary text-primary-foreground font-semibold",
                        )}
                      >
                        {data.getUTCDate()}
                      </span>

                      {/* Mobile: só pontinhos (sem espaço pra título legível
                          nesta largura de coluna) — o toque no dia já abre
                          a lista completa embaixo da semana. */}
                      {temEventos && (
                        <div className="flex flex-wrap gap-0.5 sm:hidden">
                          {visiveis.slice(0, 4).map(({ evento, estado }) => (
                            <span
                              key={evento.slug}
                              aria-hidden
                              className={cn("h-1.5 w-1.5 shrink-0 rounded-full", COR_PONTO_ESTADO[estado])}
                            />
                          ))}
                          {recolhidos > 0 && (
                            <span className="text-[9px] leading-none text-muted-foreground">
                              +{recolhidos}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="hidden w-full flex-col gap-0.5 sm:flex">
                        {visiveis.slice(0, 2).map(({ evento, estado }) => (
                          <span
                            key={evento.slug}
                            className={cn(
                              "flex items-center gap-1 truncate text-[10px] leading-tight",
                              tempoDia === "hoje" ? "text-foreground" : "text-foreground/75",
                            )}
                          >
                            <span
                              aria-hidden
                              className={cn("h-1.5 w-1.5 shrink-0 rounded-full", COR_PONTO_ESTADO[estado])}
                            />
                            <span className="truncate">{evento.titulo}</span>
                          </span>
                        ))}
                        {visiveis.length > 2 && (
                          <span className="text-[10px] text-muted-foreground">
                            +{visiveis.length - 2} mais
                          </span>
                        )}
                        {recolhidos > 0 && (
                          <span className="truncate text-[10px] text-muted-foreground">
                            +{recolhidos} em andamento
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {diaExpandidoNaSemana && eventosDoDiaExpandido.length > 0 && (
                <div className="mt-1 space-y-2 rounded-xl border border-primary/30 bg-primary/5 p-3">
                  {comecam.map(({ evento, estado, miniaturas }) => (
                    <Link
                      key={evento.slug}
                      href={`/eventos/${evento.slug}`}
                      className="block rounded-lg p-2 transition hover:bg-background/60"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-semibold">{evento.titulo}</h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ESTILO_ESTADO[estado]}`}
                        >
                          {ROTULO_ESTADO[estado]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {evento.periodoTexto}
                      </p>
                      <MiniaturasEvento miniaturas={miniaturas} className="mt-2" />
                    </Link>
                  ))}

                  {emAndamento.length > 0 && (
                    <div className={cn(comecam.length > 0 && "border-t border-border pt-2")}>
                      <button
                        type="button"
                        aria-expanded={andamentoAberto}
                        onClick={() => setAndamentoNoDia(!andamentoAberto)}
                        className="flex w-full items-center gap-1.5 rounded-lg p-2 text-left text-sm font-medium text-muted-foreground transition hover:text-foreground"
                      >
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform",
                            andamentoAberto && "rotate-180",
                          )}
                        />
                        Em andamento ({emAndamento.length})
                      </button>
                      {andamentoAberto &&
                        emAndamento.map(({ evento }) => (
                          <Link
                            key={evento.slug}
                            href={`/eventos/${evento.slug}`}
                            className="flex items-baseline justify-between gap-3 rounded-lg px-2 py-2 text-sm transition hover:bg-background/60"
                          >
                            <span className="min-w-0 font-medium">{evento.titulo}</span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {diaISO(evento.periodo.fim) === diaExpandidoNaSemana
                                ? "último dia"
                                : `até ${diaMes(evento.periodo.fim)}`}
                            </span>
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
