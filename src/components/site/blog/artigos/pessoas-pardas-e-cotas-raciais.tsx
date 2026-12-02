import { SITE_COLORS as C } from "@/lib/site-theme";
import { L, P, Secao } from "../prosa";

// Texto do Word "Artigo_3_Pessoas_pardas_e_cotas_raciais.docx", sem alteração.
// Os negritos são os do original.
function N({ children }: { children: React.ReactNode }) {
    return (
        <strong className="font-semibold" style={{ color: C.white }}>
            {children}
        </strong>
    );
}

export default function PessoasPardasECotasRaciais() {
    return (
        <>
            <P>
                <N>Sim. Pessoas pardas estão entre os grupos contemplados por políticas de cotas raciais.</N> Isso não significa,
                porém, que a identificação como parda em qualquer documento assegure automaticamente uma vaga ou dispense os demais
                requisitos da seleção.
            </P>
            <P>
                A resposta depende da política aplicável, da modalidade escolhida e, quando previsto, do procedimento de confirmação
                da autodeclaração.
            </P>
            <P>
                Nos concursos federais abrangidos pela Lei n. 15.142/2025, a legislação inclui expressamente pessoas pretas e pardas.
                A Lei de Cotas do ensino federal também contempla pessoas pardas, em uma estrutura que combina diferentes critérios de
                acesso. <L href="https://legis.senado.gov.br/norma/40947829">Consulte a lei dos concursos federais</L>.
            </P>

            <Secao id="autodeclaracao" titulo="Autodeclarar-se pardo é suficiente?">
                <P>
                    A autodeclaração é uma etapa importante: nela, a pessoa informa sua própria identificação racial. Em seleções que
                    preveem heteroidentificação, há também avaliação complementar por uma comissão.
                </P>
                <P>
                    Isso significa que duas questões precisam ser distinguidas: a forma como a pessoa se identifica e a verificação do
                    enquadramento na política de reserva de vagas daquele procedimento.
                </P>
                <P>
                    Não é recomendável preencher a inscrição apenas com base em um conselho informal, em uma comparação com outra
                    pessoa ou em uma imagem publicada na internet. Leia o edital e compreenda como funciona a modalidade escolhida.
                </P>
            </Secao>

            <Secao id="familia-ou-aparencia" titulo="A banca considera a família ou a aparência da pessoa candidata?">
                <P>
                    Nos procedimentos de heteroidentificação baseados no fenótipo, o foco está nas características físicas da própria
                    pessoa candidata. Ter pais, avós ou outros familiares negros não gera, sozinho, direito à confirmação pela banca.
                </P>
                <P>
                    Fenótipo é o termo usado para essas características visíveis. A análise não corresponde a uma investigação
                    genética ou a um cálculo de ascendência. O IFCE, por exemplo, explica que sua avaliação considera a aparência
                    racial da pessoa, e não apenas sua origem familiar.{" "}
                    <L href="https://portal.ifce.edu.br/institucional/ensino/heteroidentificacao/perguntas-e-respostas/">
                        Veja as orientações do IFCE
                    </L>
                    .
                </P>
                <P>
                    Ter ancestralidade negra e preencher o critério racial de uma política específica não são expressões
                    necessariamente equivalentes. Ao mesmo tempo, a avaliação deve observar as regras aplicáveis e respeitar a
                    dignidade de quem participa.
                </P>
            </Secao>

            <Secao id="pele-mais-clara" titulo="Quem tem pele mais clara pode concorrer?">
                <P>
                    A população parda é diversa, e não é responsável prometer uma resposta individual apenas a partir de uma descrição
                    como “pele clara” ou de uma fotografia.
                </P>
                <P>
                    Não há uma tabela universal de tons de pele que permita concluir automaticamente quem será aprovado em qualquer
                    banca. A regulamentação aplicável deve orientar a avaliação, e a pessoa não deve ser reduzida a um único traço.
                </P>
                <P>
                    Também é inadequado tentar modificar a aparência para influenciar a análise. Preparar-se significa conhecer o
                    procedimento e seus direitos, não produzir características artificiais.
                </P>
                <P>
                    Se houver dúvida sobre uma decisão concreta, o caminho é examinar o parecer, o edital e os registros, em vez de
                    buscar um “teste de aprovação” informal.
                </P>
            </Secao>

            <Secao id="baixa-renda" titulo="Cota racial exige baixa renda?">
                <P>
                    <N>Não existe uma resposta única para todas as políticas.</N>
                </P>
                <P>
                    Nos concursos federais regidos pela Lei n. 15.142/2025, a reserva racial não depende, de maneira geral, de
                    comprovação de baixa renda ou de estudo em escola pública.
                </P>
                <P>
                    Já no ingresso no ensino superior federal, a Lei de Cotas estrutura modalidades a partir da trajetória escolar e de
                    outros critérios. Há modalidades com limite de renda e outras independentemente de renda, além da reserva
                    correspondente aos grupos contemplados. A classificação racial não substitui a comprovação dos demais requisitos.
                </P>
                <P>
                    Universidades estaduais, seleções de pós-graduação e programas específicos podem seguir regras próprias. A
                    modalidade e o edital precisam ser lidos com atenção antes da inscrição.
                </P>
            </Secao>

            <Secao id="aprovacao-anterior" titulo="Uma aprovação anterior vale para outra banca?">
                <P>
                    Depende das regras da nova seleção. Uma aprovação anterior não vale automaticamente em qualquer processo seletivo,
                    mas pode haver regras específicas de aproveitamento. Confira o edital, as condições exigidas e a convocação antes
                    de concluir se será necessária uma nova avaliação.
                </P>
            </Secao>

            <Secao id="nao-confirmada" titulo="E se a autodeclaração não for confirmada?">
                <P>
                    Leia os motivos da decisão e confira a possibilidade de recurso, seu prazo e a forma de apresentação. Não conclua
                    que o resultado representa automaticamente fraude, nem que qualquer discordância assegura reversão.
                </P>
                <P>
                    Para concorrer com informação, comece pelo essencial: identifique a política de cotas, confira a modalidade,
                    compreenda os critérios e acompanhe cada convocação.
                </P>
            </Secao>
        </>
    );
}
