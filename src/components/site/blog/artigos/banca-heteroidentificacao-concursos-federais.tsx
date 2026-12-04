import { P, Secao } from "../prosa";

// Texto do Word "Artigo_5_Banca_de_heteroidentificacao_federal.docx", sem alteração.
// As fontes oficiais e o aviso final do Word estão em lib/blog.ts.
export default function BancaHeteroidentificacaoConcursosFederais() {
    return (
        <>
            <P>
                A banca de heteroidentificação é a comissão que confirma, de forma complementar, a autodeclaração de pessoas pretas e
                pardas que concorrem às vagas reservadas. Seu papel é verificar o enquadramento na política de cotas daquele
                concurso, não medir conhecimento, investigar origem familiar ou definir a identidade da pessoa para outros fins.
            </P>
            <P>
                Nos certames federais regidos pela Lei n. 15.142/2025, as regras gerais estão no Decreto n. 12.536/2025. A Instrução
                Normativa Conjunta n. 261/2025 detalha o procedimento no seu âmbito de aplicação. O edital informa como essas regras
                serão executadas naquele concurso.
            </P>

            <Secao id="quem-comparece" titulo="Quem precisa comparecer à banca?">
                <P>
                    Todos os optantes pelas vagas reservadas a pessoas pretas e pardas que preencham as condições de habilitação e
                    sejam convocados passam pela avaliação, inclusive quem já obteve nota suficiente para a ampla concorrência. Por
                    isso, uma boa nota não dispensa a convocação. Confira a data, o documento exigido, o formato e o canal oficial do
                    certame.
                </P>
            </Secao>

            <Secao id="o-que-avalia" titulo="O que a comissão avalia?">
                <P>
                    O critério é exclusivamente fenotípico. A comissão considera o conjunto das características físicas visíveis da
                    pessoa no momento da avaliação, como cor da pele, textura do cabelo e traços faciais, em sua relação com a
                    percepção racial. Não há uma lista de traços que garanta aprovação.
                </P>
                <P>
                    O decreto veda prova de ancestralidade e laudos médicos, dermatológicos, genéticos ou antropológicos. Nos
                    certames regidos pela IN n. 261/2025, também não são considerados registros anteriores, como fotos ou certidões
                    de aprovação em outras bancas. Uma aprovação anterior não vincula a comissão do concurso atual.
                </P>
            </Secao>

            <Secao id="composicao-e-gravacao" titulo="Como é composta a banca? A avaliação é gravada?">
                <P>
                    O Decreto n. 12.536/2025 prevê cinco membros titulares e igual número de suplentes na comissão inicial. A
                    composição deve garantir diversidade de gênero e cor e, sempre que possível, de origem regional. A comissão decide
                    por maioria e emite parecer.
                </P>
                <P>
                    Nos certames abrangidos pela IN n. 261/2025, o edital define a realização presencial ou, excepcionalmente e com
                    decisão motivada, telepresencial. A avaliação é filmada, e a gravação da própria avaliação pode ser acessada pela
                    pessoa candidata nos termos do edital. Essa gravação é considerada no julgamento de eventual recurso, junto com o
                    parecer e as razões apresentadas.
                </P>
            </Secao>

            <Secao id="autodeclaracao-no-recurso" titulo="Quando a autodeclaração prevalece no recurso?">
                <P>
                    A comissão recursal tem três membros, diferentes dos integrantes da primeira comissão. O art. 11, § 3º, do decreto
                    determina que a autodeclaração prevalece quando o indeferimento não for unânime nas duas comissões,
                    cumulativamente.
                </P>
                <P>
                    Por exemplo: se a primeira comissão indeferiu por 4 a 1 e a recursal manteve o indeferimento por 2 a 1, prevalece
                    a autodeclaração. Se uma delas decidiu por unanimidade, essa regra específica não se aplica. Isso não impede
                    questionar outra ilegalidade, como falha de motivação ou desrespeito ao edital.
                </P>
            </Secao>

            <Secao id="antes-e-depois" titulo="O que conferir antes e depois da avaliação?">
                <P>
                    Antes, leia a convocação e confira lugar ou plataforma, identificação e horário. Se a sessão for remota, teste a
                    câmera e a conexão e siga as orientações técnicas. Depois, acompanhe o resultado provisório e, se houver
                    indeferimento, consulte o prazo do edital e solicite acesso ao parecer e à filmagem pelo canal oficial. Concursos
                    estaduais, municipais ou ingresso universitário podem ter regras diferentes.
                </P>
            </Secao>
        </>
    );
}
