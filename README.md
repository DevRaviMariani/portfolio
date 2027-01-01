# Ravi Mariani — Portfólio

Portfólio pessoal de Ravi Mariani, desenvolvedor de software com foco em backend, sistemas web e automação. O site foi implementado em Next.js, React, TypeScript e Tailwind CSS, com exportação estática.

- [Portfólio na Vercel](https://devravimariani.vercel.app/)
- [Projetos](https://devravimariani.vercel.app/projetos/)
- [Pesquisa acadêmica](https://devravimariani.vercel.app/pesquisa/)
- [Currículo público (PDF)](https://devravimariani.vercel.app/Curriculo_Ravi_Mariani_Publico.pdf)

## Como o projeto está organizado

| Área | Evidência no repositório |
| --- | --- |
| Página inicial, navegação e conteúdo | [app/page.tsx](app/page.tsx), [components/navbar.tsx](components/navbar.tsx) e [components/hero.tsx](components/hero.tsx) |
| Projetos pessoais e produção acadêmica | [app/projetos/page.tsx](app/projetos/page.tsx) e [components/projects.tsx](components/projects.tsx) |
| Visualização da pesquisa | [app/pesquisa/page.tsx](app/pesquisa/page.tsx), [components/research/](components/research/) e [lib/research-data.ts](lib/research-data.ts) |
| SEO e metadados | [app/layout.tsx](app/layout.tsx), [app/sitemap.ts](app/sitemap.ts) e [app/robots.ts](app/robots.ts) |
| Exportação e publicação | [next.config.ts](next.config.ts) e [workflow do GitHub Pages](.github/workflows/deploy-pages.yml) |

O código deste repositório permite inspecionar a implementação do portfólio e da extensão digital da pesquisa. A página de projetos também descreve experimentos pessoais; suas descrições não equivalem a testes executados aqui. Os dados de pesquisa disponibilizados no site são agregados. O PDF público é a versão destinada à apresentação profissional no portfólio.

## Desenvolvimento local

Use Node.js 22 e pnpm 11.19.0, definidos no projeto e na configuração de CI.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra `http://localhost:3000/`. As rotas `/pesquisa/` e `/projetos/` também funcionam por acesso direto. Os links para seções da pesquisa usam fragmentos para permitir compartilhamento e leitura em qualquer ordem.

```sh
pnpm lint
pnpm typecheck
pnpm build
```

O build gera `out/`. Para testar a exportação em um servidor estático local, use `npx serve out`.

## Pesquisa e procedência dos dados

- As fichas da pesquisa correspondem aos materiais 01–10 de fundamentação, 11–20 de pesquisa aplicada e 21 do mapa integral. Os diagramas didáticos estão identificados na página.
- As contagens, áreas, populações e tipologias da interface vêm das abas Bairros e Tipos de `analise_territorial_conder_censo2022_final.xlsx`. O nome do bairro liga a planilha às feições de Salvador (`CD_MUN=2927408`) de `censo_2022_bairros_pessoas.geojson`. O mapa usa contornos em SVG, com longitude escalada pela latitude de referência e latitude orientada para o norte. As razões usam as áreas da planilha em km². A geometria de São Tomé foi reparada apenas para exibição.
- O `bairros_resultados.geojson` avulso contém 170 feições e 192 registros. A edição usada pelo artigo contém 171 bairros. O cruzamento por nome exibiu diferenças na nomenclatura e no recorte. Para manter a unidade territorial do artigo, a versão web usa a camada CONDER/Censo 2022 e a planilha final.
- A conferência reproduziu 192 registros atuais, 73 bairros com registros, 98 sem registros, 179 ocorrências em praças ou largos, população total de 2.418.518 e área de 303,730 km². Spearman foi recalculado com postos médios nos empates para a amostra completa, para bairros com presença e para o cenário de omissão dos oito registros próximos a divisas.
- A leitura do CSV histórico com um parser que respeita quebras de linha em campos registra 246 ocorrências documentais, 192 atuais e 54 antigas, conforme o manuscrito. O manifesto SHA-256 confere para todos os sete arquivos relacionados que acompanham o ZIP. Seis outros nomes do manifesto não estavam no pacote.
- Os únicos dados empíricos entregues ao navegador são contagens agregadas, totais territoriais e geometrias de bairros. A exportação exclui planilhas, coordenadas de pontos do cadastro, identificadores internos, hosts, endereços e anexos editoriais.
- A situação de aceite, apresentação e seleção foi informada pelo autor. Os links dos anais, da Revista SEP e o DOI devem ser preenchidos quando houver publicação oficial. O PDF do artigo, distinto do currículo público, é o **manuscrito do autor** e não está incluído neste repositório. As [diretrizes da Revista SEP](https://revistasep.org.br/index.php/SEP/about/submissions) exigem ineditismo. Confirme por escrito com o periódico e com o [XXIII SARU](https://www.even3.com.br/s/eventos/xxiii-saru-747808/) que a versão pode ser hospedada no portfólio. Depois da autorização, revise eventuais dados pessoais e metadados, nomeie o arquivo como manuscrito do autor e adicione o link na seção Situação editorial.

## Publicação e manutenção

A branch `main` reúne a versão publicada. Para melhorias, crie uma branch a partir de `main`, confira o diff, execute lint, verificação de tipos e build e abra um pull request. Confirme que não há conflitos nem falhas relevantes antes de integrar.

- **Vercel:** o destino principal é [devravimariani.vercel.app](https://devravimariani.vercel.app/). Quando necessário, configure `NEXT_PUBLIC_SITE_URL` com a URL de produção para os metadados.
- **GitHub Pages:** [devravimariani.github.io/portfolio](https://devravimariani.github.io/portfolio/). O workflow é acionado em alterações de `main` e usa `GITHUB_ACTIONS=true` no build, habilitando o prefixo `/portfolio`.
- **Verificação:** confira as rotas inicial, projetos e pesquisa, os arquivos sitemap e robots e o download do currículo em ambos os destinos. O [histórico de execuções](https://github.com/DevRaviMariani/portfolio/actions) permite verificar o resultado da publicação no GitHub Pages.

Novas versões de currículo público, trabalhos de origem incerta e materiais cuja publicação dependa de autorização não devem ser adicionados sem a revisão aplicável.
