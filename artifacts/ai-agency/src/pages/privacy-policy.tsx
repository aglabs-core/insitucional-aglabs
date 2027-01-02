import React from 'react';
import { Link } from 'wouter';
import { Seo } from "@/components/seo";
import { privacySeo } from "@/politicas/seo";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo title={privacySeo.title} description={privacySeo.description} path={privacySeo.path} />
      <header className="border-b border-border/30 px-6 py-5">
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <Link href="/">
            <span className="text-lg font-bold tracking-widest text-white cursor-pointer hover:opacity-80 transition-opacity">
              AG LABS
            </span>
          </Link>
          <Link href="/">
            <span className="text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer">
              ← Voltar ao início
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Política de Privacidade</h1>
        <p className="text-muted-foreground mb-12">Última atualização: 2 de janeiro de 2027</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-10 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Quem Somos</h2>
            <p>
              A <strong className="text-white">AG LABS</strong> é uma empresa especializada em inteligência artificial,
              desenvolvimento de agentes autônomos, sistemas inteligentes e interfaces de alto desempenho, com sede no Brasil.
              Esta política descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Dados que Coletamos</h2>
            <p>Podemos coletar os seguintes tipos de informações:</p>
            <ul className="mt-3 space-y-2 list-disc list-inside">
              <li><strong className="text-white/80">Dados de identificação:</strong> nome, e-mail, telefone — fornecidos voluntariamente ao nos contatar.</li>
              <li><strong className="text-white/80">Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas, tempo de permanência.</li>
              <li><strong className="text-white/80">Dados de uso de serviços:</strong> interações com nossas plataformas e agentes de IA.</li>
              <li><strong className="text-white/80">Cookies e tecnologias similares:</strong> utilizados para melhorar a experiência no site.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Como Usamos Seus Dados</h2>
            <p>Utilizamos suas informações para:</p>
            <ul className="mt-3 space-y-2 list-disc list-inside">
              <li>Prestar e melhorar nossos serviços e produtos;</li>
              <li>Responder às suas solicitações e dúvidas;</li>
              <li>Enviar comunicações relevantes sobre nossos serviços, quando houver consentimento;</li>
              <li>Analisar o desempenho do site e identificar melhorias;</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Compartilhamento de Dados</h2>
            <p>
              A AG LABS <strong className="text-white">não vende seus dados pessoais</strong> a terceiros.
              Podemos compartilhar informações com fornecedores de tecnologia que nos auxiliam na operação dos serviços
              (como servidores em nuvem e ferramentas de análise), sempre sob acordos de confidencialidade compatíveis
              com a LGPD. Também podemos divulgar informações quando exigido por lei ou autoridade competente.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Cookies</h2>
            <p>Com sua permissão, o Google Analytics usa cookies de até 90 dias para medir visitas, leituras e cliques em páginas públicas. O Google recebe o endereço da página sem parâmetros, a origem reconhecida da visita e dados técnicos da conexão e do navegador. Não usamos essa medição para personalizar anúncios. A escolha vale por até 90 dias neste navegador. Você pode alterá-la nesta seção. Recusar não impede o uso do serviço. A escolha é independente no site da AG LABS e na biblioteca de conteúdos.</p>
            <details data-ag-cookies="" className="my-3">
              <summary className="cursor-pointer underline underline-offset-4">Gerenciar cookies de análise do site</summary>
              <div data-ag-opcoes="">A medição está desativada neste navegador.</div>
            </details>
            <a className="underline underline-offset-4" href="https://conteudo.aglabs.ia.br/#preferencias-de-cookies">Gerenciar cookies de análise da biblioteca</a>
            <p>
              Utilizamos cookies para personalizar sua experiência, analisar o tráfego e melhorar o desempenho do site.
              Você pode configurar seu navegador para recusar cookies, mas isso poderá afetar algumas funcionalidades.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">Métricas e comentários do blog</h2>
            <p>O blog registra leituras após dez segundos com a página visível. Um identificador aleatório em sessionStorage evita contar novamente o mesmo artigo na mesma sessão e dia. Essa contagem não usa cookies, IP, impressão digital do dispositivo ou conta pessoal. As contagens ficam restritas ao painel administrativo e representam sessões, não pessoas únicas. O ranking público apresenta apenas os artigos, sem os números. As capas de vídeos são fornecidas pelo YouTube; o player só abre no serviço quando você clica no link.</p>
            <p>Ao comentar, o nome informado, o texto e a data do comentário ficam públicos. Não inclua informações pessoais sensíveis. Para solicitar a retirada de um comentário, entre em contato com a AG Labs pelos canais desta política.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Seus Direitos (LGPD)</h2>
            <p>Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem direito a:</p>
            <ul className="mt-3 space-y-2 list-disc list-inside">
              <li>Confirmar a existência de tratamento dos seus dados;</li>
              <li>Acessar, corrigir ou atualizar seus dados;</li>
              <li>Solicitar a anonimização, bloqueio ou eliminação dos dados desnecessários;</li>
              <li>Revogar o consentimento a qualquer momento;</li>
              <li>Solicitar a portabilidade dos seus dados.</li>
            </ul>
            <p className="mt-3">Para exercer seus direitos, entre em contato conosco através das redes sociais ou pelo e-mail disponibilizado em nossas plataformas.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado,
              perda, alteração ou divulgação indevida. Utilizamos criptografia, controle de acesso e boas
              práticas de segurança em todos os nossos sistemas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">8. Retenção de Dados</h2>
            <p>
              Mantemos seus dados pelo tempo necessário para as finalidades descritas nesta política ou pelo
              período exigido pela legislação aplicável. Após esse prazo, os dados são excluídos ou anonimizados.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">9. Alterações nesta Política</h2>
            <p>
              Esta política pode ser atualizada periodicamente. Recomendamos que você a revise regularmente.
              Alterações significativas serão comunicadas através do nosso site ou redes sociais.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">10. Contato</h2>
            <p>
              Para dúvidas sobre esta política ou sobre o tratamento dos seus dados, entre em contato conosco
              pelas nossas redes sociais ou plataformas de atendimento.
            </p>
          </section>

          <section id="atendimento-whatsapp" className="scroll-mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-white mb-3">11. Atendimento automatizado pelo WhatsApp</h2>
            <p>
              A AG Labs Intelligence LTDA (AG LABS) presta um serviço privado de atendimento com inteligência artificial
              a empresas contratantes. A empresa com a qual você conversa é a controladora dos dados do atendimento.
              A AG LABS atua como operadora, tratando os dados conforme as instruções da empresa para prestar o serviço.
            </p>

            <h3 className="text-base font-semibold text-white">Dados e finalidades</h3>
            <p>
              O atendimento pode receber seu número de WhatsApp, nome de perfil, mensagens, mídias que você envia e
              registros como horários e status de entrega. A conversa pode incluir dados que você informa para um pedido,
              como nome do destinatário e endereço de entrega. Esses dados são usados para responder dúvidas, dar andamento
              a solicitações e pedidos, manter o contexto da conversa e encaminhar o atendimento à equipe da empresa quando necessário.
            </p>

            <h3 className="text-base font-semibold text-white">Como funciona o tratamento</h3>
            <p>
              A plataforma WhatsApp Business da Meta transporta as mensagens. O assistente usa o Hermes Agent, hospedado
              em infraestrutura privada administrada pela AG LABS. Conforme a configuração contratada, serviços de apoio,
              como provedores de modelos de IA, podem processar os dados necessários para gerar respostas ou executar
              operações do atendimento. O histórico pode ser mantido para continuar o atendimento e cumprir obrigações legais
              ou contratuais, conforme a finalidade e as regras aplicáveis à empresa contratante.
            </p>

            <h3 id="exclusao-de-dados" className="scroll-mt-8 text-base font-semibold text-white">Seus direitos e pedidos de exclusão</h3>
            <p>
              Você pode pedir acesso, correção ou exclusão dos dados, quando aplicável, pelo canal de atendimento da empresa
              com a qual conversou. Também pode pedir apoio à AG LABS pelo{" "}
              <a className="text-white underline underline-offset-4" href="https://wa.me/5564993259857">
                WhatsApp da AG LABS
              </a>.
              Identifique a empresa e o número usado na conversa para ajudar a localizar o atendimento.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-border/30 px-6 py-8 mt-8">
        <div className="mx-auto max-w-4xl text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AG LABS. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
