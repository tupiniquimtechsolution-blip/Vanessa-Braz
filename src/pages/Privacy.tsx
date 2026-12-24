import { Shield } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
            <Shield size={24} className="text-brand-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-brand-primary">
              Política de Privacidade
            </h1>
            <p className="text-sm text-brand-muted">Conteúdo em revisão antes da publicação definitiva</p>
          </div>
        </div>

        <div className="prose prose-sm max-w-none text-brand-muted space-y-6">
          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">1. Status deste conteúdo</h2>
            <p>
              Esta é uma versão de trabalho e não substitui uma política de privacidade publicada.
              As informações de contato, tratamento de dados, retenção e atendimento aos direitos
              serão confirmadas antes de disponibilizar o serviço ao público.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">2. Dados no fluxo</h2>
            <p>
              A solicitação manual utiliza nome, serviço, data e horário de interesse para compor uma mensagem no navegador. O navegador pode guardar a sua preferência de tema neste dispositivo. Este fluxo não cria contas, nem grava a solicitação em um banco do site. Ao abrir o WhatsApp, a mensagem é incluída no link; para o Instagram, ela é copiada para que você possa colar e enviar pelo Direct. Confira o texto antes de abrir o aplicativo. Em dispositivos compartilhados, lembre que links podem ficar no histórico e o texto copiado pode ficar na área de transferência.
            </p>
            <p className="mt-3">Para exibir as fontes do site, o navegador se conecta ao Google Fonts. A página de contato exibe um mapa do Google. Ao carregar o mapa, seu navegador se conecta ao Google, que recebe informações técnicas como o endereço IP. Os dados do pedido de agendamento não são enviados ao mapa.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">3. Finalidades</h2>
            <p>
              As finalidades, as bases legais e os canais de comunicação aplicáveis serão publicados
              junto da política definitiva e das informações comerciais confirmadas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">4. Consentimentos</h2>
            <p>
              O formulário de solicitação não pede consentimento para marketing ou uso de imagem. Os canais externos possuem práticas próprias de tratamento de dados. A versão definitiva desta política e as informações do responsável serão confirmadas antes da homologação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">5. Direitos e solicitações</h2>
            <p>
              Os canais e o procedimento para solicitações relacionadas a dados pessoais serão
              informados quando estiverem confirmados. Até lá, esta página não anuncia prazo,
              responsável ou canal de atendimento.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">6. Segurança e retenção</h2>
            <p>
              A configuração de produção, as medidas aplicáveis e os períodos de retenção serão
              documentados antes do lançamento. Não há promessa pública de certificação, prazo ou
              nível de proteção nesta versão.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brand-primary">7. Atualizações</h2>
            <p>
              Esta página será atualizada quando as informações operacionais, jurídicas e de contato
              forem confirmadas para publicação.
            </p>
            <p className="mt-4 text-xs text-brand-muted italic">
              Status: conteúdo em revisão — DADOS_DEMONSTRATIVOS
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
