import type { ReactNode } from "react";

export function Island({ id, props = {}, children }: { id: string; props?: Record<string, unknown>; children: ReactNode }) {
  // display: contents tira o wrapper da caixa de layout: sem isso, um filho sticky
  // (o cabeçalho) só gruda dentro deste div e some ao rolar a página.
  return <div data-island={id} data-props={JSON.stringify(props)} style={{ display: "contents" }}>{children}</div>;
}
