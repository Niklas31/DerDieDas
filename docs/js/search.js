// Porte de AppStore.searchCategorized (Artikel/Stores/AppStore.swift).

import { allNouns, normalize } from './data.js';

const RESULT_LIMIT = 300;

/**
 * Separa correspondências exatas (igualdade em palavra ou tradução) das parciais.
 * Busca por palavra, tradução, artigo ou plural — sem diferenciar maiúsculas nem acentos.
 * Query vazia devolve os primeiros 300 substantivos como "parciais", igual ao nativo.
 */
export function searchCategorized(query) {
  const nouns = allNouns();
  const trimmed = query.trim();

  if (!trimmed) {
    return { exact: [], partial: nouns.slice(0, RESULT_LIMIT) };
  }

  const q = normalize(trimmed);
  const exactWords = [];
  const exactTranslations = [];
  const partial = [];

  for (const noun of nouns) {
    if (noun.nWord === q) {
      exactWords.push(noun);
      if (exactWords.length === RESULT_LIMIT) break;
    } else if (noun.nTranslation === q) {
      if (exactTranslations.length < RESULT_LIMIT) exactTranslations.push(noun);
    } else if (partial.length < RESULT_LIMIT &&
               (noun.nWord.includes(q) || noun.nTranslation.includes(q) ||
                noun.nArticle.includes(q) || noun.nPlural.includes(q))) {
      partial.push(noun);
    }
  }

  const exact = exactWords.concat(exactTranslations.slice(0, RESULT_LIMIT - exactWords.length));
  return { exact, partial: partial.slice(0, RESULT_LIMIT - exact.length) };
}
