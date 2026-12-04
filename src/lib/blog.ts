// Artigos do blog. O texto de cada artigo publicado fica em
// components/site/blog/artigos/; aqui ficam os dados de listagem, busca e
// dados estruturados.
//
// Artigo sem `publicadoEm` aparece como "Em construção": fica fora do índice
// (noindex) e do sitemap, porque página sem conteúdo conta contra o site.
//
// Referências legais conferidas no texto oficial do Planalto em 12/10/2026.
// Ao alterar uma regra citada, atualizar `atualizadoEm`.
export type Fonte = { rotulo: string; href?: string };

export type Artigo = {
    slug: string;
    /** H1 da página e título do card */
    titulo: string;
    /** <title>, até 60 caracteres */
    tituloSeo: string;
    /** meta description, até 155 caracteres */
    descricao: string;
    area: "Heteroidentificação" | "Cotas raciais" | "Direito Antidiscriminatório" | "Consultoria";
    resumo: string;
    /** ISO 8601 (AAAA-MM-DD). Sem data, o artigo está em construção. */
    publicadoEm?: string;
    atualizadoEm?: string;
    /** minutos de leitura; texto quando o autor deu uma faixa ("3 a 4") */
    leitura?: number | string;
    fontes?: Fonte[];
    /** aviso final do autor, no lugar do aviso padrão abaixo das fontes */
    aviso?: string;
    /** imagem de abertura; `og` é a versão 1200x630 em public/ */
    imagem?: { src: string; largura: number; altura: number; alt: string; legenda?: string; og: string };
};

const PLANALTO = "https://www.planalto.gov.br/ccivil_03";
export const FONTES = {
    lei15142: { rotulo: "Lei nº 15.142, de 3 de junho de 2025", href: `${PLANALTO}/_ato2023-2026/2025/lei/l15142.htm` },
    decreto12536: { rotulo: "Decreto nº 12.536, de 27 de junho de 2025", href: `${PLANALTO}/_ato2023-2026/2025/decreto/d12536.htm` },
    lei12990: { rotulo: "Lei nº 12.990, de 9 de junho de 2014", href: `${PLANALTO}/_ato2011-2014/2014/lei/l12990.htm` },
    lei12016: { rotulo: "Lei nº 12.016, de 7 de agosto de 2009 (mandado de segurança)", href: `${PLANALTO}/_ato2007-2010/2009/lei/l12016.htm` },
    adc41: { rotulo: "STF, ADC 41, rel. Min. Luís Roberto Barroso, julgada em 8 de junho de 2017" },
    stfNoticiaBanca: {
        rotulo: "STF, notícia de 12 de setembro de 2025: decisão de banca de heteroidentificação de cota racial pode ser discutida na Justiça",
        href: "https://noticias.stf.jus.br/postsnoticias/decisao-de-banca-de-heteroidentificacao-de-cota-racial-pode-ser-discutida-na-justica-diz-stf/",
    },
} satisfies Record<string, Fonte>;

export const ARTIGOS: Artigo[] = [
    {
        slug: "indeferido-na-heteroidentificacao",
        titulo: "Indeferido na heteroidentificação: o que fazer depois do resultado",
        tituloSeo: "Indeferido na heteroidentificação: o que fazer",
        descricao:
            "Recurso à comissão recursal, ampla concorrência e mandado de segurança: os caminhos depois do indeferimento na banca de heteroidentificação.",
        area: "Heteroidentificação",
        resumo: "Prazo do recurso, pontos a questionar no parecer, ampla concorrência e momento da via judicial.",
        publicadoEm: "2026-10-12",
        atualizadoEm: "2026-10-12",
        leitura: 6,
        fontes: [FONTES.lei15142, FONTES.decreto12536, FONTES.lei12016, FONTES.lei12990, FONTES.adc41],
    },
    {
        slug: "como-funciona-a-banca-de-heteroidentificacao",
        titulo: "Como funciona a banca de heteroidentificação nos concursos federais",
        tituloSeo: "Como funciona a banca de heteroidentificação",
        descricao:
            "Composição da comissão, critério fenotípico, provas vedadas e casos em que a autodeclaração prevalece, segundo o Decreto 12.536/2025.",
        area: "Heteroidentificação",
        resumo: "Composição da comissão, critério fenotípico, provas vedadas e regra da unanimidade no recurso.",
        publicadoEm: "2026-10-12",
        atualizadoEm: "2026-10-12",
        leitura: 5,
        fontes: [FONTES.lei15142, FONTES.decreto12536, FONTES.adc41],
    },
    {
        slug: "lei-15142-cotas-em-concursos",
        titulo: "Lei 15.142/2025: o que mudou nas cotas raciais em concursos públicos",
        tituloSeo: "Lei 15.142/2025: o que mudou nas cotas em concursos",
        descricao:
            "Reserva de 30%, inclusão de indígenas e quilombolas, confirmação da autodeclaração e situação do candidato indeferido na nova lei de cotas.",
        area: "Cotas raciais",
        resumo: "Reserva de 30%, divisão entre os grupos, alcance da lei e fim da eliminação automática do indeferido.",
        publicadoEm: "2026-10-12",
        atualizadoEm: "2026-10-12",
        leitura: 5,
        fontes: [FONTES.lei15142, FONTES.decreto12536, FONTES.lei12990],
    },
    {
        slug: "injuria-racial-e-racismo-lei-14532",
        titulo: "Injúria racial e racismo depois da Lei 14.532/2023",
        tituloSeo: "Injúria racial e racismo depois da Lei 14.532/2023",
        descricao: "O que mudou com a tipificação da injúria racial como crime de racismo.",
        area: "Direito Antidiscriminatório",
        resumo: "O que mudou com a tipificação da injúria racial como crime de racismo.",
    },
    {
        slug: "compliance-antidiscriminatorio",
        titulo: "Compliance antidiscriminatório: o que é e como se aplica nas empresas",
        tituloSeo: "Compliance antidiscriminatório nas empresas",
        descricao: "Como prevenir, detectar e corrigir práticas discriminatórias dentro das organizações.",
        area: "Consultoria",
        resumo: "Como prevenir, detectar e corrigir práticas discriminatórias dentro das organizações.",
    },
];

export const ARTIGOS_PUBLICADOS = ARTIGOS.filter((artigo) => artigo.publicadoEm);

export function buscarArtigo(slug: string) {
    return ARTIGOS.find((artigo) => artigo.slug === slug);
}

// Artigos soltos: publicados em /artigos/<slug>, fora do blog e da navegação
// do site, enquanto o site institucional não é lançado. Texto como o autor
// entregou (Word em "artigos seo/"); o que mudou de SEO está no relatório de
// 24/11/2026 em _cerebro/Entregas.
export const ARTIGOS_SOLTOS: (Artigo & { publicadoEm: string })[] = [
    {
        slug: "reprovado-na-heteroidentificacao",
        titulo: "Reprovado na heteroidentificação: o que fazer antes de apresentar recurso?",
        tituloSeo: "Reprovado na heteroidentificação: o que fazer antes do recurso?",
        descricao:
            "Foi reprovado na heteroidentificação? Entenda como conferir o prazo, acessar a decisão e organizar as informações para avaliar um recurso.",
        area: "Heteroidentificação",
        resumo: "Prazo e canal do recurso, motivo do indeferimento, documentos do procedimento e o que fazer se o recurso for negado.",
        publicadoEm: "2026-11-24",
        leitura: "3 a 4",
        fontes: [FONTES.stfNoticiaBanca],
        imagem: {
            src: "/images/artigos/reprovado-na-heteroidentificacao-foto.webp",
            largura: 1536,
            altura: 864,
            alt: "Mulher negra de blazer listrado, sentada à mesa com um notebook aberto, lê um maço de folhas escritas",
            legenda: "Foto ilustrativa: Tima Miroshnichenko / Pexels.",
            og: "og-reprovado-na-heteroidentificacao-foto.jpg",
        },
    },
    {
        slug: "banca-de-heteroidentificacao",
        titulo: "Banca de heteroidentificação: como funciona e o que é avaliado?",
        tituloSeo: "Banca de heteroidentificação: como funciona e o que avalia?",
        descricao:
            "Entenda o que é a banca de heteroidentificação, quais critérios são avaliados e como conferir as regras do seu concurso ou processo seletivo.",
        area: "Heteroidentificação",
        resumo: "O que é a comissão, o critério do fenótipo, como acontece o procedimento, regras de concurso e universidade e recurso.",
        publicadoEm: "2026-11-27",
        leitura: "3 a 4",
        fontes: [FONTES.stfNoticiaBanca, FONTES.decreto12536, FONTES.lei15142],
        imagem: {
            src: "/images/artigos/banca-de-heteroidentificacao-foto.webp",
            largura: 1536,
            altura: 864,
            alt: "Homem negro de óculos e camisa preta, sentado à mesa, folheia um maço de documentos presos por clipes",
            legenda: "Foto ilustrativa: Tima Miroshnichenko / Pexels.",
            og: "og-banca-de-heteroidentificacao-foto.jpg",
        },
    },
    {
        slug: "pessoas-pardas-e-cotas-raciais",
        titulo: "Pessoas pardas têm direito às cotas raciais? Entenda os critérios",
        tituloSeo: "Pessoas pardas têm direito às cotas raciais?",
        descricao:
            "Pessoas pardas podem concorrer às cotas raciais? Entenda autodeclaração, heteroidentificação e diferenças entre concursos e universidades.",
        area: "Cotas raciais",
        resumo: "Autodeclaração, fenótipo e família, pele mais clara, renda, aprovação anterior e o que fazer se a autodeclaração não for confirmada.",
        publicadoEm: "2026-12-02",
        leitura: "3 a 4",
        fontes: [
            FONTES.lei15142,
            {
                rotulo: "IFCE, Heteroidentificação: perguntas e respostas",
                href: "https://portal.ifce.edu.br/institucional/ensino/heteroidentificacao/perguntas-e-respostas/",
            },
        ],
        imagem: {
            src: "/images/artigos/pessoas-pardas-e-cotas-raciais-foto.webp",
            largura: 1536,
            altura: 864,
            alt: "Mulher de cabelo cacheado e blazer preto, sentada à mesa, folheia e assina um maço de documentos",
            legenda: "Foto ilustrativa: Mikhail Nilov / Pexels.",
            og: "og-pessoas-pardas-e-cotas-raciais-foto.jpg",
        },
    },
    {
        slug: "banca-heteroidentificacao-concursos-federais",
        titulo: "Como funciona a banca de heteroidentificação nos concursos federais?",
        tituloSeo: "Banca de heteroidentificação em concurso federal: como funciona",
        descricao:
            "Veja quem passa pela banca federal, o que o fenótipo significa, como acessar a gravação e quando a autodeclaração prevalece no recurso.",
        area: "Heteroidentificação",
        resumo: "Quem comparece, o critério do fenótipo, composição e gravação da banca, a regra da unanimidade no recurso e o que conferir.",
        publicadoEm: "2026-12-04",
        leitura: "4 a 5",
        fontes: [
            { rotulo: "Lei n. 15.142/2025", href: FONTES.lei15142.href },
            { rotulo: "Decreto n. 12.536/2025", href: FONTES.decreto12536.href },
            {
                rotulo: "Instrução Normativa Conjunta MGI/MIR/MPI n. 261/2025",
                href: "https://www.gov.br/gestao/pt-br/concursonacional/cpnu-2/legislacao/documentos/instrucao-normativa-conjunta-mgimirmpi-no-261-de-27-de-junho-de-2025.pdf",
            },
            { rotulo: "STF, ADC 41", href: "https://portal.stf.jus.br/processos/detalhe.asp?incidente=4917166" },
        ],
        aviso: "Conteúdo informativo. A aplicação das regras depende do edital e do caso concreto.",
        // https://www.pexels.com/pt-br/foto/pessoas-mulher-mesa-balcao-5439371/ (licença Pexels, crédito na legenda)
        imagem: {
            src: "/images/artigos/banca-heteroidentificacao-concursos-federais-foto.webp",
            largura: 1536,
            altura: 864,
            alt: "Homem negro de terno, sentado à mesa, conversa com dois avaliadores que consultam um tablet numa sala de reunião",
            legenda: "Foto ilustrativa: Tima Miroshnichenko / Pexels.",
            og: "og-banca-heteroidentificacao-concursos-federais-foto.jpg",
        },
    },
];

export function buscarArtigoSolto(slug: string) {
    return ARTIGOS_SOLTOS.find((artigo) => artigo.slug === slug);
}

export function formatarData(iso: string) {
    // Meio-dia UTC: evita que o fuso de quem gera a página volte um dia.
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
