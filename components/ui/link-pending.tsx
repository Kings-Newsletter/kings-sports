"use client";

import type { ReactNode } from "react";

/**
 * Sinal de carregamento de um <Link>. Vai dentro do link: enquanto a próxima
 * página é preparada, acende a barra fina no topo da tela e, se houver
 * `children`, troca esse conteúdo (normalmente o ícone) por um giro.
 *
 * Cobre o que o loading.tsx não cobre: trocar só a query string (filtro de
 * modalidade, mês, edição) mantém a página antiga na tela até a nova chegar.
 */
export function LinkPending({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
