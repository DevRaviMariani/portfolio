# Ravi Mariani — Portfólio

Portfólio em Next.js, React, TypeScript e Tailwind CSS. O site usa exportação estática.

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
- A situação de aceite, apresentação e seleção foi informada pelo autor. Os links dos anais, da Revista SEP e o DOI devem ser preenchidos quando houver publicação oficial. O PDF fornecido é o **manuscrito do autor**. As [diretrizes da Revista SEP](https://revistasep.org.br/index.php/SEP/about/submissions) exigem ineditismo. Confirme por escrito com o periódico e com o [XXIII SARU](https://www.even3.com.br/s/eventos/xxiii-saru-747808/) que a versão pode ser hospedada no portfólio. Depois da autorização, revise eventuais dados pessoais e metadados, nomeie o arquivo como manuscrito do autor e adicione o link na seção Situação editorial.

## Git e Vercel

A alteração está na branch local `codex/portfolio-pesquisa`. Para revisar e registrar a mudança localmente, use `git status`, `git diff` e `git add` para selecionar os arquivos do portfólio. Em seguida, registre os arquivos selecionados com `git commit -m "Atualiza portfólio e adiciona página de pesquisa"`.

**Apenas após autorização de publicação**, envie a branch com `git push -u origin codex/portfolio-pesquisa` e abra um pull request para `main`. O envio de uma branch pode disparar uma prévia na Vercel quando a integração Git estiver habilitada. Verifique o acesso às prévias antes do envio. A integração de produção da Vercel usa o projeto Next.js existente e deve servir `https://devravimariani.vercel.app/`. Configure `NEXT_PUBLIC_SITE_URL` com esse domínio caso o projeto use outra URL de produção como padrão nos metadados. Verifique as três rotas e o sitemap na prévia autorizada antes de aprovar a publicação. A automação existente também publica no GitHub Pages após mudanças em `main`, usando o prefixo `/portfolio`.
