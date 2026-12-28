"use client";

import { useState } from "react";

import { Card } from "@/components/ui/Card";
import { ToggleChip } from "@/components/ui/ToggleChip";
import { TypeIcon } from "@/components/ui/TypeIcon";
import { ExemplarRow } from "@/components/plano/ExemplarRow";
import { formatarData } from "@/components/plano/formatarData";
import { TIPO_LABEL } from "@/constants/typeLabels";
import type { Plano } from "@/models/plano";
import type { TipoPokemon } from "@/models/pokemon";

type ColecaoHundosProps = {
  hundos: Plano["hundos"];
};

const TIPOS = Object.keys(TIPO_LABEL) as TipoPokemon[];

/** Os Pokémon IV 100% da coleção, filtráveis por tipo. */
export function ColecaoHundos({ hundos }: ColecaoHundosProps) {
  const [tipo, setTipo] = useState<TipoPokemon | null>(null);
  const { data, exemplares } = hundos;

  // Do tipo com menos exemplares para o com mais: a pergunta que a lista
  // responde é "o que ainda me falta". Tipo sem nenhum também aparece.
  const contagem = TIPOS.map((item) => ({
    tipo: item,
    total: exemplares.filter((e) => e.tipos.includes(item)).length,
  })).sort((a, b) => a.total - b.total);

  const visiveis = tipo
    ? exemplares.filter((e) => e.tipos.includes(tipo))
    : exemplares;

  return (
    <Card>
      <h2 className="text-lg font-semibold">Meus 100%</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {exemplares.length} Pokémon com IV 100% em {formatarData(data)}. Quem
        tem dois tipos conta nos dois; os tipos com menos vêm primeiro.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <ToggleChip ativo={tipo === null} onClick={() => setTipo(null)}>
          Todos · {exemplares.length}
        </ToggleChip>
        {contagem.map((item) => (
          <ToggleChip
            key={item.tipo}
            ativo={tipo === item.tipo}
            onClick={() => setTipo(tipo === item.tipo ? null : item.tipo)}
          >
            {TIPO_LABEL[item.tipo]} · {item.total}
          </ToggleChip>
        ))}
      </div>

      {tipo && (
        <div className="mt-4">
          <TypeIcon tipo={tipo} className="bg-secondary" compact mostrarNome />
        </div>
      )}

      <div className="mt-4 divide-y divide-border/50">
        {visiveis.map(({ tipos, nivel, ...hundo }, indice) => (
          <ExemplarRow
            // Há exemplares idênticos (dois Makuhita 583), daí o índice.
            key={`${hundo.nomeEn}-${hundo.pc}-${indice}`}
            exemplar={{
              ...hundo,
              cobre: tipos,
              status: `nível ${nivel.toLocaleString("pt-BR")}`,
            }}
          />
        ))}
      </div>
    </Card>
  );
}
