import { describe, it, expect, beforeEach } from "vitest";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

const mockPokemon = makePokemon();

beforeEach(() => {
  resetPokedexStore();
});

describe("catchPokemon", () => {
  it("adds a pokemon to caught", () => {
    usePokedexStore.getState().catchPokemon(mockPokemon);

    expect(usePokedexStore.getState().caught).toHaveLength(1);
    expect(usePokedexStore.getState().caught[0].id).toBe(1);
  });
});

describe("releasePokemon", () => {
  it("removes a pokemon from caught", () => {
    usePokedexStore.getState().catchPokemon(mockPokemon);
    usePokedexStore.getState().releasePokemon(1);

    expect(usePokedexStore.getState().caught).toHaveLength(0);
  });
});

describe("releasePokemonBulk", () => {
  it("removes multiple pokemon from caught", () => {
    usePokedexStore.getState().catchPokemon(mockPokemon);
    usePokedexStore
      .getState()
      .catchPokemon({ ...mockPokemon, id: 2, name: "ivysaur" });
    usePokedexStore.getState().releasePokemonBulk([1, 2]);

    expect(usePokedexStore.getState().caught).toHaveLength(0);
  });
});

describe("updateNote", () => {
  it("updates the note of a caught pokemon", () => {
    usePokedexStore.getState().catchPokemon(mockPokemon);
    usePokedexStore.getState().updateNote(1, "my favourite!");

    expect(usePokedexStore.getState().caught[0].note).toBe("my favourite!");
  });
});

describe("setFilters", () => {
  it("updates only the provided filters", () => {
    usePokedexStore.getState().setFilters({ search: "pikachu" });
    const { filters } = usePokedexStore.getState();

    expect(filters.search).toBe("pikachu");
    expect(filters.sortField).toBe("caughtAt");
  });
});

describe("resetFilters", () => {
  it("resets filters to default", () => {
    usePokedexStore
      .getState()
      .setFilters({ search: "pikachu", types: ["fire"] });
    usePokedexStore.getState().resetFilters();
    const { filters } = usePokedexStore.getState();

    expect(filters.search).toBe("");
    expect(filters.types).toHaveLength(0);
  });
});

describe("setViewMode", () => {
  it("updates the view mode", () => {
    usePokedexStore.getState().setViewMode("table");

    expect(usePokedexStore.getState().viewMode).toBe("table");
  });
});
