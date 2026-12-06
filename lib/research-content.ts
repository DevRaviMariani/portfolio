export type Topic = {
  id: string;
  title: string;
  intro: string;
  items: readonly (readonly [string, string])[];
  takeaway: string;
  source: string;
  visual?: "layers" | "flow" | "formulas" | "statistics" | "geography" | "results" | "comparison" | "summary";
};

export const researchTitle = "Conectividade pública e camada digital urbana em Salvador";
export const researchAuthor = "Ravi Brandão Mariani Passos";
export const researchQuestion = "Qual é o papel de uma infraestrutura pública de conectividade territorialmente distribuída na formação de uma camada digital urbana capaz de sustentar aplicações e, potencialmente, infraestruturas como Urban Digital Twins?";

export const fundamentals: Topic[] = [
  {
    id: "digital-twin", title: "Digital Twin",
    intro: "Um gêmeo digital relaciona uma entidade observável à sua representação digital. A finalidade da aplicação orienta os dados utilizados e a frequência de atualização.",
    visual: "flow",
    items: [
      ["Mundo físico", "Uma entidade ou processo produz observações por sensores, cadastros ou sistemas."],
      ["Representação digital", "Um modelo organiza observações para monitorar estados e analisar padrões."],
      ["Simulação e aplicações", "Um modelo validado permite testar cenários e informar manutenção, planejamento e decisões."],
    ],
    takeaway: "O vínculo de atualização com o real precisa ser demonstrado para o uso pretendido.",
    source: "Manuscrito, seção 2. Supianto et al. (2024) e Mazzetto (2024).",
  },
  {
    id: "udt", title: "Urban Digital Twin",
    intro: "Na escala urbana, o modelo de Supianto e colaboradores articula seis componentes para monitoramento, análise e simulação de usos definidos.",
    items: [
      ["Entidades físicas", "Elementos e processos da cidade real."],
      ["Entidades virtuais", "Representações digitais adequadas ao problema."],
      ["Dados", "Observações com qualidade e referência temporal."],
      ["Conexões", "Fluxos e relações entre os componentes."],
      ["Serviços", "Monitoramento, análise e simulação para finalidades definidas."],
      ["Usuários", "Pessoas e organizações que interagem com os serviços e tomam decisões."],
    ],
    takeaway: "Um mapa ou modelo 3D isolado representa a cidade. Um UDT exige articulação entre os seis componentes.",
    source: "Manuscrito, seção 2. Supianto et al. (2024) e Mazzetto (2024).",
  },
  {
    id: "fisico-digital", title: "Do mundo físico ao digital",
    intro: "Da observação ao uso, cada tecnologia cumpre uma função. As conexões dependem da arquitetura e da aplicação.",
    visual: "flow",
    items: [
      ["Sensores e IoT", "Dispositivos em rede observam ou atuam no mundo físico."],
      ["Conectividade", "Redes transportam dados entre dispositivos e sistemas."],
      ["APIs", "Contratos definem operações e formatos de comunicação entre programas."],
      ["Interoperabilidade", "Sistemas trocam e interpretam dados com significados compatíveis."],
      ["Processamento", "Validação e transformação tornam os registros úteis para um problema."],
      ["Integração", "Dados, regras e responsabilidades são articulados para um uso."],
    ],
    takeaway: "Os fluxos organizam funções possíveis. A ordem e a implementação dependem do problema.",
    source: "Manuscrito, seção 2. NIST e OpenAPI Initiative.",
  },
  {
    id: "territorio", title: "Território, técnica e infraestrutura",
    intro: "Localizar objetos técnicos e estudar suas práticas de uso são investigações diferentes. Juntas, elas ajudam a explicar como a técnica participa da organização territorial.",
    items: [
      ["Objetos", "Equipamentos, edifícios e redes compõem a materialidade do território."],
      ["Ações", "Práticas e decisões dão sentido à infraestrutura instalada."],
      ["Espaço geográfico", "Objetos e ações são indissociáveis na abordagem de Milton Santos."],
      ["Técnica e tecnologia", "Meios e saberes participam da organização do espaço."],
      ["Redes técnicas", "Conectam lugares e atividades em condições históricas."],
      ["Infraestrutura situada", "Rotinas, convenções, instituições e práticas de uso importam na abordagem de Susan Leigh Star."],
    ],
    takeaway: "A posição de um objeto é uma dimensão do território. As relações de uso precisam de evidências próprias.",
    source: "Manuscrito, seção 2. Santos (1996), Star (1999) e Graham e Marvin (2001).",
  },
  {
    id: "infraestrutura", title: "Infraestrutura digital urbana",
    intro: "Uma infraestrutura digital urbana depende da articulação entre condições materiais, comunicação, dados, sistemas e governança.",
    visual: "layers",
    items: [
      ["Base física", "Equipamentos, energia, instalação e manutenção."],
      ["Comunicação", "Redes e dispositivos permitem a troca de informações."],
      ["Dados", "Identificação, qualidade e referências de espaço e tempo."],
      ["Sistemas e plataformas", "Processam, representam e organizam serviços digitais."],
      ["Governança", "Define acesso, responsabilidades e finalidades de uso."],
    ],
    takeaway: "Verificar disponibilidade de infraestrutura e verificar integração entre serviços exigem evidências diferentes.",
    source: "Manuscrito, seção 2. Kitchin (2014a, 2014b) e Barns (2020).",
  },
  {
    id: "geoprocessamento", title: "Dados geoespaciais e geoprocessamento",
    intro: "Geoprocessar é relacionar posições, formas e atributos em um sistema de referência conhecido.",
    visual: "geography",
    items: [
      ["Georreferenciar", "Associar uma informação a uma posição e a um sistema de referência."],
      ["Ponto e polígono", "Uma posição cadastral pode ser relacionada à área de um bairro."],
      ["GeoJSON", "Formato de troca de geometrias e atributos. Nas bases geográficas, a ordem é longitude e latitude."],
      ["SIG e cruzamento", "Camadas permitem relacionar pontos a polígonos no recorte adotado."],
      ["Projeção e unidades", "O artigo usa SIRGAS 2000 / UTM 24S (EPSG:31984) para medidas em metros e áreas em km²."],
    ],
    takeaway: "A atribuição de um ponto a um bairro localiza um registro. A cobertura de sinal requer medição própria.",
    source: "Manuscrito, seção 3. Goodchild (1992), Peuquet (2002) e Butler et al. (2016).",
  },
  {
    id: "python", title: "Python aplicado à análise de dados",
    intro: "Python apoiou o tratamento de dados, a análise espacial e a visualização. Os critérios analíticos foram definidos e conferidos pelo autor.",
    items: [
      ["pandas", "Seleção, conciliação e agrupamento de tabelas."],
      ["NumPy", "Arrays e cálculo numérico."],
      ["SciPy", "Rotinas científicas, incluindo a correlação de Spearman."],
      ["Shapely", "Validade de geometrias e relações espaciais."],
      ["pyproj", "Transformação de coordenadas e projeções."],
      ["Matplotlib", "Gráficos e figuras produzidos a partir dos dados."],
    ],
    takeaway: "O código automatiza operações. A interpretação depende dos critérios, das fontes e das conferências.",
    source: "Manuscrito, seção 3 e documentação das bibliotecas.",
  },
  {
    id: "matematica", title: "Matemática na análise territorial",
    intro: "A contagem absoluta N informa quantos registros há em uma unidade territorial. A escolha do denominador muda a pergunta.",
    visual: "formulas",
    items: [
      ["Participação", "T é o total de registros no universo escolhido."],
      ["Por área", "A é a área do polígono em km². Exemplo didático: 10 ÷ 2 = 5 por km² e 20 ÷ 10 = 2 por km²."],
      ["Por população", "P é a população residente. Com P igual a zero, a razão populacional é inaplicável."],
    ],
    takeaway: "Um bairro pode ter mais registros e uma razão por área menor.",
    source: "Manuscrito, seções 3.4 e 4.3. Exemplo numérico ilustrativo.",
  },
  {
    id: "estatistica", title: "Estatística e interpretação de dados",
    intro: "Spearman descreve a direção e a intensidade da associação monotônica a partir dos postos de duas variáveis.",
    visual: "statistics",
    items: [
      ["Direção", "Os coeficientes variam de −1, direção negativa, a +1, direção positiva. Perto de zero há pouca associação monotônica."],
      ["Zeros e empates", "Zero é um valor observado. Valores empatados recebem a média dos postos correspondentes."],
      ["Sensibilidade", "Recalcular em outros cenários indica quanto as conclusões dependem das escolhas analíticas."],
      ["Interpretação", "Uma associação descritiva não identifica causa nem critério de implantação."],
    ],
    takeaway: "Leia o coeficiente junto com o universo da comparação e os limites da base.",
    source: "Manuscrito, seções 3.5 e 4.5.",
  },
  {
    id: "anatomia", title: "Anatomia de uma pesquisa científica",
    intro: "Pergunta, objetivos, teoria, método, evidências e conclusão formam uma cadeia de decisões verificáveis.",
    visual: "flow",
    items: [
      ["Pergunta", "Qual questão será respondida?"],
      ["Objetivos", "O que fazer para responder?"],
      ["Teoria", "Com quais conceitos interpretar?"],
      ["Método", "Quais fontes e procedimentos usar?"],
      ["Evidências", "O que foi observado e calculado?"],
      ["Conclusão", "O que as evidências sustentam?"],
    ],
    takeaway: "A validação explicita limites. O apoio de IA a código ou texto foi declarado e passou por revisão humana.",
    source: "Manuscrito, Introdução, Metodologia e declaração de uso de IA.",
  },
];

export const applied: Topic[] = [
  {
    id: "conecta", title: "Conecta Salvador",
    intro: "O programa é o objeto empírico da pesquisa. A Companhia Salvador Cidade Inteligente (SMART) descreve acesso gratuito à internet por Wi-Fi em praças públicas.",
    items: [
      ["O que a SMART relata", "Oferta de acesso sem fio em espaços públicos e ações de avaliação do serviço."],
      ["O que o artigo examina", "Posições cadastrais, distribuição pelos 171 bairros e condições para possível articulação digital."],
      ["Unidade empírica", "Registro georreferenciado. A operação do equipamento, a unicidade do local e o alcance do sinal dependem de validações próprias."],
    ],
    takeaway: "O estudo descreve a presença cadastral no recorte territorial.",
    source: "Manuscrito, seções 1 e 3. Relatório institucional de 2025 citado no manuscrito, p. 24–25, e CONDER (2025).",
  },
  {
    id: "pergunta", title: "A pergunta de pesquisa",
    intro: researchQuestion,
    items: [
      ["Objetivo geral", "Analisar a distribuição territorial da infraestrutura representada pelo cadastro e discutir seu papel na formação de uma camada digital urbana e em aplicações associadas a UDT."],
      ["Caracterizar o cadastro", "Distribuir por bairro os registros georreferenciados classificados como atuais."],
      ["Analisar os padrões", "Comparar contagens, tipologias e relações com população e área."],
      ["Sistematizar requisitos", "Identificar na literatura os componentes de camadas digitais urbanas e de UDT."],
      ["Discutir a articulação", "Identificar potencialidades e limitações do caso para arquiteturas digitais urbanas."],
    ],
    takeaway: "Os objetivos conectam evidências cadastrais a uma interpretação tecnológica condicional.",
    source: "Manuscrito, seção 1.",
  },
  {
    id: "camada-digital", title: "Camada digital urbana",
    intro: "Categoria analítica do artigo que organiza a relação entre território, infraestrutura, dados, representação e condições institucionais.",
    visual: "layers",
    items: [
      ["Território e infraestrutura", "Situam os problemas e oferecem as condições materiais e organizacionais."],
      ["Conectividade", "Pode sustentar comunicação verificável."],
      ["Dados e sistemas", "Produzem, validam e processam observações para finalidades definidas."],
      ["Representação", "Organiza informações sobre entidades e fenômenos."],
      ["Integração e governança", "Articulam formatos, significados, responsabilidades, acessos e fluxos."],
    ],
    takeaway: "As camadas representam condições discutidas no artigo. A integração em Salvador permanece uma hipótese a investigar.",
    source: "Manuscrito, seção 2. Kitchin (2014a, 2014b) e Barns (2020).",
  },
  {
    id: "do-dado-ao-mapa", title: "Da base de dados ao mapa de Salvador",
    intro: "A seleção documental, a delimitação territorial e o cruzamento espacial transformaram insumos distintos em contagens comparáveis.",
    visual: "flow",
    items: [
      ["246 registros documentais", "A classificação de versão separou 192 atuais de 54 antigos. Os antigos ficaram fora do universo analítico."],
      ["171 bairros", "Seleção do município de código 2927408 entre 629 feições da camada CONDER/Censo 2022."],
      ["EPSG:31984", "A projeção UTM 24S permitiu calcular áreas em km² e distâncias em metros."],
      ["192 atribuições unívocas", "Cruzamento ponto em polígono, com conferência das contagens, coordenadas e tipologias consolidadas."],
    ],
    takeaway: "Atual é uma classificação documental. A data da extração e a operação da rede não foram verificadas pelo estudo.",
    source: "Manuscrito, seções 3.2, 3.3 e 4.1.",
  },
  {
    id: "calculos", title: "A matemática por trás da pesquisa",
    intro: "N é a contagem de registros, A é a área integral do polígono em km² e P é a população residente do Censo 2022.",
    visual: "formulas",
    items: [
      ["Participação", "As cinco maiores contagens somam 49 registros. 49 ÷ 192 × 100 = 25,52%."],
      ["Razão territorial", "Indica intensidade cadastral por km²."],
      ["Razão populacional", "Expressa registros por 10 mil habitantes. O Aeroporto tem população zero e razão populacional inaplicável."],
      ["Spearman", "Associa os postos de N aos de população e área. A análise principal inclui os 171 bairros."],
    ],
    takeaway: "A razão por população descreve a distribuição em relação aos residentes, sem medir acesso individual.",
    source: "Manuscrito, seções 3.4, 3.5 e 4.2 a 4.5.",
  },
  {
    id: "rigor", title: "Rigor e rastreabilidade",
    intro: "As verificações permitem reproduzir os cálculos e explicitar o que cada fonte sustenta.",
    visual: "flow",
    items: [
      ["Originais e SHA-256", "Preservação dos insumos e conferência da identidade dos bytes."],
      ["Geometria e coordenadas", "Conferência de posições e atribuições. São Tomé teve a geometria reparada em cópia derivada."],
      ["Cálculos e denominadores", "Conciliação das contagens, das áreas e da população. Arredondamento na apresentação."],
      ["Sensibilidade", "Omissão dos oito registros a até 10 m de divisas em um cenário complementar."],
      ["Código e IA", "Rotinas preservadas, apoio automatizado declarado e responsabilidade humana pela revisão."],
    ],
    takeaway: "A conferência computacional valida a consistência dos registros e cálculos. Operação e qualidade do serviço requerem trabalho de campo.",
    source: "Manuscrito, seções 3.3, 3.5 e 3.9.",
  },
  {
    id: "resultados", title: "O que os dados revelaram sobre Salvador",
    intro: "As contagens mostram uma distribuição territorial heterogênea e predominância de registros associados a praças e largos.",
    visual: "results",
    items: [
      ["Presença cadastral", "73 bairros com registros (42,69%) e 98 sem registros (57,31%)."],
      ["Tipologias", "Praças e largos somam 179 dos 192 registros, ou 93,23%. A classificação vem do nome e da descrição cadastral."],
      ["Concentração", "As cinco maiores contagens somam 49. As dez maiores somam 74 e cortam um empate. Os 14 bairros com quatro registros ou mais somam 90."],
    ],
    takeaway: "O mapa mostra presença no cadastro. Cobertura, utilização e funcionamento não foram medidos.",
    source: "Manuscrito, seções 4.1 a 4.6, Figura 1 e Tabela 2.",
  },
  {
    id: "interpretacao", title: "Como os cálculos mudam a interpretação",
    intro: "Itapuã lidera em contagem, Vale das Pedrinhas em registros por km² e Amaralina em registros por 10 mil habitantes no cenário principal.",
    visual: "comparison",
    items: [
      ["Escala e denominador", "Itapuã tem 16 registros. Rio Vermelho tem nove, mas apresenta razões maiores por área e por população."],
      ["Associação descritiva", "Nos 171 bairros, ρ = 0,3725 para população e ρ = 0,3883 para área. Entre os 73 bairros com registros, ρ = 0,2706 e ρ = 0,3547."],
      ["Sensibilidade", "Sem os oito registros próximos de divisas, ρ passa a 0,3681 e 0,3971. Vale das Pedrinhas cai de 12,857 para 6,428 por km², e Centro assume a maior razão."],
    ],
    takeaway: "As métricas descrevem contrastes cadastrais. Empates e possível dependência espacial limitam inferências.",
    source: "Manuscrito, seções 4.3 a 4.5 e 5.2, Tabela 1 e Gráfico 1.",
  },
  {
    id: "sintese", title: "Síntese do artigo",
    intro: "A pesquisa entrega um perfil territorial dos registros e uma interpretação condicional sobre o papel da conectividade.",
    visual: "summary",
    items: [
      ["Pergunta e teoria", "Qual papel a conectividade pode exercer? Território, infraestrutura, dados, plataformas e componentes de UDT situam a discussão."],
      ["Método e evidências", "Estudo de caso exploratório e descritivo, quali-quantitativo. O perfil territorial reúne 192 registros em um recorte de 171 bairros."],
      ["Interpretação e contribuição", "Distinguir cadastro, oferta institucional e condições de integração permite situar a conectividade como possível suporte à comunicação."],
    ],
    takeaway: "A implantação de um UDT integrado ao Conecta Salvador permanece sem demonstração.",
    source: "Manuscrito, seções 1 a 6.",
  },
  {
    id: "potencialidades", title: "O que essa pesquisa pode alavancar",
    intro: "A agenda futura depende de novas evidências, critérios de validação e responsabilidades definidas.",
    visual: "flow",
    items: [
      ["Verificar em campo", "Conferir correspondência cadastral, instalações e operação da rede."],
      ["Testar um fluxo", "Delimitar aquisição, transmissão e integração de dados em locais confirmados."],
      ["Avaliar utilidade", "Definir variáveis, frequência, qualidade e critérios de validação."],
      ["Investigar aplicações", "Ambiente, mobilidade, patrimônio e planejamento são possibilidades condicionais."],
    ],
    takeaway: "Um piloto ainda precisa ser executado. Operação confirmada, interoperabilidade, manutenção e governança são condições para investigar essas aplicações.",
    source: "Manuscrito, seções 5.4 a 6.",
  },
];

export const mindMap = [
  { title: "De onde parte a pesquisa?", branches: [
    ["Objeto e contexto", "A SMART descreve o programa Conecta Salvador como oferta de Wi-Fi público. O estudo analisa os registros georreferenciados.", "conecta"],
    ["Problema científico", "Entender as condições de contribuição da conectividade para arquiteturas digitais urbanas.", "pergunta"],
  ] },
  { title: "O que se pretende responder?", branches: [
    ["Objetivos", "Caracterizar o cadastro, comparar padrões, sistematizar requisitos e discutir a articulação digital.", "pergunta"],
    ["Contribuição e continuidade", "Produzir um perfil territorial e delimitar evidências necessárias para investigar a integração.", "potencialidades"],
  ] },
  { title: "Com quais lentes interpretar?", branches: [
    ["Fundamentação", "Território, infraestrutura situada, dados, governança e os seis componentes de UDT.", "udt"],
    ["Camada digital urbana", "Categoria que organiza infraestrutura, conectividade, dados, representação, sistemas, integração e governança.", "camada-digital"],
  ] },
  { title: "Como os insumos viraram análise?", branches: [
    ["Desenho metodológico", "Estudo de caso exploratório e descritivo, com revisão dirigida, análise documental e geoprocessamento.", "do-dado-ao-mapa"],
    ["Engenharia de dados", "Conciliar 192 registros atuais com a camada territorial, projetar as geometrias e conferir as atribuições.", "python"],
  ] },
  { title: "Que evidências foram obtidas?", branches: [
    ["Indicadores e estatística", "Contagens, participação, razões por área e população e Spearman com análise de sensibilidade.", "calculos"],
    ["Resultados", "73 bairros com registros, 98 sem registros e 179 ocorrências em praças ou largos.", "resultados"],
  ] },
  { title: "Qual é o alcance da conclusão?", branches: [
    ["Interpretação condicional", "A conectividade pode habilitar comunicação em um fluxo digital. A articulação com dados e sistemas depende de verificação.", "sintese"],
    ["Validação e limitações", "Conferência documental e computacional e cenário de divisa. Cobertura, operação, uso e integração seguem por demonstrar.", "rigor"],
  ] },
] as const;
