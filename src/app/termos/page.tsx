import Link from "next/link";
import { ArrowLeft, FileText, Info } from "lucide-react";

export const metadata = {
  title: "Termos de Uso | Deltorix",
  description:
    "Confira as condições de uso do site e dos canais digitais da Deltorix.",
};

export default function TermosPage() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <Link href="/" className="legal-back">
            <ArrowLeft size={18} />
            Voltar para o início
          </Link>

          <div className="legal-hero-card">
            <div className="legal-icon">
              <FileText size={28} />
            </div>

            <span className="legal-kicker">Deltorix</span>

            <h1>Termos de Uso</h1>

            <p>
              Estes Termos de Uso regulam o acesso e a utilização do site,
              páginas, formulários, botões de contato e canais digitais
              disponibilizados pela Deltorix.
            </p>

            <small>Última atualização: 2026</small>
          </div>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container legal-content">
          <article>
            <h2>1. Aceitação dos termos</h2>

            <p>
              Ao acessar este site, navegar por suas páginas ou utilizar os
              canais de contato disponibilizados, o usuário declara estar ciente
              e de acordo com estes Termos de Uso.
            </p>

            <p>
              Caso não concorde com alguma condição, recomendamos que não
              utilize o site ou os canais digitais da Deltorix.
            </p>
          </article>

          <article>
            <h2>2. Objetivo do site</h2>

            <p>
              O site da Deltorix tem como objetivo apresentar informações
              institucionais, canais de contato e orientações iniciais
              relacionadas a soluções financeiras, negociação, regularização,
              organização financeira e atendimento especializado.
            </p>

            <p>
              As informações disponibilizadas no site possuem caráter
              informativo e não substituem uma análise individualizada.
            </p>
          </article>

          <article>
            <h2>3. Atendimento e consulta</h2>

            <p>
              Ao clicar em botões de contato, preencher formulários ou iniciar
              atendimento via WhatsApp, o usuário poderá ser direcionado para um
              canal de comunicação com a Deltorix ou seus canais operacionais.
            </p>

            <p>
              A consulta inicial pode depender das informações fornecidas pelo
              usuário e da disponibilidade de atendimento no momento do contato.
            </p>
          </article>

          <article>
            <h2>4. Ausência de garantia de resultado</h2>

            <p>
              A Deltorix pode apresentar orientações, possibilidades ou
              alternativas conforme as informações fornecidas pelo usuário e as
              condições disponíveis no momento da análise.
            </p>

            <div className="legal-highlight">
              <Info size={22} />
              <span>
                O uso do site ou o contato com a Deltorix não garante aprovação,
                desconto, renegociação, regularização, crédito ou qualquer outro
                resultado financeiro específico.
              </span>
            </div>
          </article>

          <article>
            <h2>5. Responsabilidades do usuário</h2>

            <p>
              O usuário se compromete a utilizar o site de forma adequada,
              fornecendo informações verdadeiras, atualizadas e completas quando
              solicitado.
            </p>

            <ul>
              <li>Não utilizar o site para fins ilegais ou fraudulentos;</li>
              <li>Não tentar acessar áreas restritas ou sistemas internos;</li>
              <li>
                Não enviar informações falsas, ofensivas ou de terceiros sem
                autorização;
              </li>
              <li>Não praticar atos que prejudiquem o funcionamento do site.</li>
            </ul>
          </article>

          <article>
            <h2>6. Informações financeiras</h2>

            <p>
              As informações fornecidas pelo usuário poderão ser utilizadas
              exclusivamente para fins de atendimento, análise inicial,
              direcionamento de soluções e comunicação relacionada à solicitação
              realizada.
            </p>

            <p>
              O usuário é responsável por avaliar as alternativas apresentadas e
              decidir se deseja ou não prosseguir com qualquer orientação,
              proposta ou atendimento.
            </p>
          </article>

          <article>
            <h2>7. Propriedade intelectual</h2>

            <p>
              Todo o conteúdo deste site, incluindo textos, identidade visual,
              estrutura, elementos gráficos, imagens, componentes e layout,
              pertence à Deltorix ou é utilizado mediante autorização.
            </p>

            <p>
              É proibida a cópia, reprodução, modificação ou distribuição do
              conteúdo sem autorização prévia.
            </p>
          </article>

          <article>
            <h2>8. Links externos e ferramentas de terceiros</h2>

            <p>
              O site pode conter links ou integrações com plataformas externas,
              como WhatsApp, ferramentas de análise, hospedagem, atendimento ou
              outros serviços digitais.
            </p>

            <p>
              A Deltorix não se responsabiliza pelas práticas, políticas ou
              conteúdos de sites e plataformas de terceiros.
            </p>
          </article>

          <article>
            <h2>9. Alterações no site e nos termos</h2>

            <p>
              A Deltorix poderá alterar, atualizar, suspender ou remover
              conteúdos, funcionalidades ou estes Termos de Uso a qualquer
              momento, sem necessidade de aviso prévio.
            </p>

            <p>
              O uso contínuo do site após alterações representa concordância com
              os termos atualizados.
            </p>
          </article>

          <article>
            <h2>10. Contato</h2>

            <p>
              Em caso de dúvidas sobre estes Termos de Uso, entre em contato com
              a Deltorix pelos canais oficiais disponibilizados no site.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}