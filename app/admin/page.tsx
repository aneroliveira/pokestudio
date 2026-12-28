"use client";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import type { PokemonStudio } from "@/models/pokemon";
import { createEmptyPokemon } from "@/utils/createEmptyPokemon";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/button";
import { usePokemonEditor } from "@/components/admin/usePokemonEditor";
import { abaPossuiDados } from "@/components/admin/tabAvailability";
import { GeralTab } from "@/components/admin/tabs/GeralTab";
import { OficialTab } from "@/components/admin/tabs/OficialTab";
import { FormsTab } from "@/components/admin/tabs/FormsTab";
import { GoTab } from "@/components/admin/tabs/GoTab";
import { EstrategiaTab } from "@/components/admin/tabs/EstrategiaTab";
import { SincronizacaoTab } from "@/components/admin/tabs/SincronizacaoTab";
import { PreviewTab } from "@/components/admin/tabs/PreviewTab";
import { PokemonCard } from "@/components/pokemon/PokemonCard";
import { PlanoView } from "@/components/plano/PlanoView";
import { sair } from "./actions";

const ABAS = [
  "Sincronização",
  "Geral",
  "Oficial",
  "GO",
  "Estratégia",
  "Forms",
  "Preview",
  "Plano",
] as const;

type Aba = (typeof ABAS)[number];

export default function AdminPage() {
  const [pokemon, setPokemon] = useState(createEmptyPokemon());
  const [aba, setAba] = useState<Aba>("Sincronização");
  const [studioBaseline, setStudioBaseline] = useState<string | null>(null);
  const editor = usePokemonEditor(setPokemon);

  // Deep link (ex.: "Ver o plano completo" nos eventos): `/admin?aba=Plano`
  // já abre na aba certa. Lido do window em vez de useSearchParams para não
  // exigir um boundary de Suspense só por causa de um parâmetro opcional.
  useEffect(() => {
    const desejada = new URLSearchParams(window.location.search).get("aba");
    if (desejada && (ABAS as readonly string[]).includes(desejada)) {
      // Ler o parâmetro exige o window, que só existe depois da montagem.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAba(desejada as Aba);
    }
  }, []);

  const dadosImportados = pokemon.oficial.numero !== "";
  const mostrarPreview = dadosImportados && aba !== "Plano";
  const naoSalvo =
    dadosImportados &&
    studioBaseline !== null &&
    JSON.stringify(pokemon.studio) !== studioBaseline;

  function marcarBaseline(studio: PokemonStudio) {
    setStudioBaseline(JSON.stringify(studio));
  }

  const marcadas = Object.fromEntries(
    ABAS.map((item) => [item, abaPossuiDados(pokemon, item)]),
  ) as Partial<Record<Aba, boolean>>;

  // Mesma largura e margem do MainHeader, pro título alinhar com o menu. Com
  // o preview aberto, a grade avança só pra direita: o editor precisa do
  // espaço e a margem esquerda continua alinhada.
  return (
    <main className="mx-auto max-w-[59rem] px-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Workspace de Pokémon</h1>
          <p className="mt-2 text-muted-foreground">
            Ferramenta interna do PokéStudio
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {naoSalvo && (
            <span className="flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              não salvo
            </span>
          )}

          <form action={sair}>
            <Button type="submit" variant="outline" size="sm">
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </form>
        </div>
      </div>

      <div
        className={`mt-8 grid min-w-0 gap-8 ${
          mostrarPreview ? "lg:grid-cols-[1fr_380px] xl:-mr-32" : ""
        }`}
      >
        <div className="min-w-0">
          <Tabs abas={ABAS} ativa={aba} onChange={setAba} marcadas={marcadas} />

          <section className="mt-6 min-w-0 rounded-xl border border-border bg-card p-6 shadow-sm">
            {aba === "Sincronização" && (
              <SincronizacaoTab
                pokemon={pokemon}
                setPokemon={setPokemon}
                onSincronizado={marcarBaseline}
                onSalvo={() => marcarBaseline(pokemon.studio)}
              />
            )}
            {aba === "Geral" && <GeralTab pokemon={pokemon} />}
            {aba === "Oficial" && <OficialTab pokemon={pokemon} />}
            {aba === "GO" && <GoTab pokemon={pokemon} editor={editor} />}
            {aba === "Estratégia" && (
              <EstrategiaTab pokemon={pokemon} editor={editor} />
            )}
            {aba === "Forms" && <FormsTab pokemon={pokemon} />}
            {aba === "Preview" && <PreviewTab pokemon={pokemon} />}
            {aba === "Plano" && <PlanoView />}
          </section>
        </div>

        {mostrarPreview && (
          <div className="min-w-0 lg:sticky lg:top-8 lg:self-start">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Preview ao vivo
            </p>
            <PokemonCard pokemon={pokemon} />
          </div>
        )}
      </div>
    </main>
  );
}
