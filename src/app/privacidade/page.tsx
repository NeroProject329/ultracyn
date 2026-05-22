import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Política de Privacidade | Deltorix",
  description:
    "Entenda como a Deltorix coleta, utiliza e protege suas informações.",
};

export default function PrivacidadePage() {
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
              <Lock size={28} />
            </div>

            <span className="legal-kicker">Deltorix</span>

            <h1>Política de Privacidade</h1>

            <p>
              Esta Política de Privacidade explica como a Deltorix coleta,
              utiliza, armazena e protege as informações fornecidas por usuários
              que acessam nosso site, solicitam atendimento ou entram em contato
              pelos nossos canais digitais.
            </p>

            <small>Última atualização: 2026</small>
          </div>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container legal-content">
          <article>
            <h2>1. Quem somos</h2>

            <p>
              A Deltorix atua com soluções financeiras, atendimento online e
              orientação inicial para usuários interessados em entender
              alternativas de negociação, regularização, organização financeira
              ou atendimento especializado.
            </p>

            <p>
              Nosso compromisso é tratar as informações dos usuários com
              responsabilidade, transparência e segurança.
            </p>
          </article>

          <article>
            <h2>2. Informações que podemos coletar</h2>

            <p>
              Podemos coletar informações fornecidas voluntariamente pelo
              usuário ao preencher formulários, clicar em botões de contato,
              iniciar uma conversa pelo WhatsApp ou solicitar atendimento.
            </p>

            <ul>
              <li>Nome e dados de contato;</li>
              <li>Número de telefone ou WhatsApp;</li>
              <li>E-mail, quando informado;</li>
              <li>Informações enviadas durante o atendimento;</li>
              <li>
                Dados técnicos de navegação, como dispositivo, navegador, IP e
                páginas acessadas.
              </li>
            </ul>
          </article>

          <article>
            <h2>3. Como usamos essas informações</h2>

            <p>As informações coletadas podem ser utilizadas para:</p>

            <ul>
              <li>Entrar em contato com o usuário;</li>
              <li>Prestar atendimento e orientação inicial;</li>
              <li>Entender a necessidade apresentada pelo usuário;</li>
              <li>Enviar informações relacionadas ao atendimento solicitado;</li>
              <li>Melhorar a experiência de navegação no site;</li>
              <li>Cumprir obrigações legais, regulatórias ou de segurança.</li>
            </ul>
          </article>

          <article>
            <h2>4. Compartilhamento de dados</h2>

            <p>
              A Deltorix não vende dados pessoais dos usuários. As informações
              poderão ser compartilhadas apenas quando necessário para viabilizar
              o atendimento solicitado, cumprir obrigações legais ou proteger
              direitos da empresa, dos usuários ou de terceiros.
            </p>

            <p>
              Quando houver parceiros, prestadores de serviço ou ferramentas de
              atendimento envolvidas, buscamos trabalhar com soluções que adotem
              boas práticas de segurança e proteção de dados.
            </p>
          </article>

          <article>
            <h2>5. Cookies e tecnologias de navegação</h2>

            <p>
              Podemos utilizar cookies e tecnologias semelhantes para melhorar a
              experiência do usuário, entender como o site é utilizado e otimizar
              nossos canais de atendimento.
            </p>

            <p>
              O usuário pode configurar seu navegador para bloquear cookies, mas
              algumas funcionalidades do site podem não funcionar corretamente.
            </p>
          </article>

          <article>
            <h2>6. Segurança das informações</h2>

            <p>
              Adotamos medidas técnicas e organizacionais para proteger as
              informações contra acessos não autorizados, perda, alteração,
              divulgação indevida ou uso inadequado.
            </p>

            <div className="legal-highlight">
              <ShieldCheck size={22} />
              <span>
                Mesmo com boas práticas de segurança, nenhum sistema digital é
                totalmente imune a riscos. Por isso, recomendamos que o usuário
                também mantenha seus dados e dispositivos protegidos.
              </span>
            </div>
          </article>

          <article>
            <h2>7. Direitos do usuário</h2>

            <p>
              O usuário pode solicitar informações sobre seus dados, correção,
              atualização, exclusão ou limitação de uso, conforme aplicável.
            </p>

            <p>
              Para exercer seus direitos, entre em contato pelos canais
              disponibilizados no site.
            </p>
          </article>

          <article>
            <h2>8. Retenção dos dados</h2>

            <p>
              As informações poderão ser mantidas pelo tempo necessário para
              cumprir as finalidades descritas nesta política, prestar o
              atendimento solicitado, cumprir obrigações legais ou resguardar
              direitos.
            </p>
          </article>

          <article>
            <h2>9. Alterações nesta política</h2>

            <p>
              Esta Política de Privacidade poderá ser atualizada a qualquer
              momento para refletir mudanças em nossos serviços, processos,
              tecnologias ou exigências legais.
            </p>
          </article>

          <article>
            <h2>10. Contato</h2>

            <p>
              Em caso de dúvidas sobre esta Política de Privacidade ou sobre o
              tratamento de dados pessoais, entre em contato com a Deltorix por
              meio dos canais oficiais disponíveis no site.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}