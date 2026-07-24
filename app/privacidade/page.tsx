import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Política de Privacidade | Insight Assessoria",
  description:
    "Como a Insight Assessoria coleta, usa e protege os dados pessoais de quem visita e entra em contato pelo site.",
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updatedAt="20 de julho de 2026"
      intro="Esta política explica quais dados a Insight Assessoria coleta através deste site, para que eles são usados e quais direitos você tem sobre eles, em conformidade com a Lei Geral de Proteção de Dados (LGPD)."
      sections={[
        {
          heading: "1. Quais dados coletamos",
          body: [
            "Coletamos apenas os dados que você nos fornece voluntariamente ao entrar em contato pelos botões do site — como nome, número de WhatsApp e e-mail — quando você solicita uma sessão estratégica, fala com um especialista ou envia uma mensagem por e-mail.",
            "Também podem ser coletados dados de navegação básicos (como páginas visitadas e tipo de dispositivo) para entender o uso do site e melhorar sua experiência.",
          ],
        },
        {
          heading: "2. Como usamos seus dados",
          body: [
            "Usamos os dados de contato exclusivamente para responder às suas solicitações, agendar conversas e sessões estratégicas, e enviar informações sobre os serviços da Insight Assessoria quando solicitado.",
            "Não utilizamos seus dados para finalidades incompatíveis com essas, nem os usamos para tomar decisões automatizadas que afetem você.",
          ],
        },
        {
          heading: "3. Com quem compartilhamos",
          body: [
            "Não vendemos nem alugamos seus dados pessoais a terceiros. Seus dados podem ser processados por prestadores de serviço que operam nossos canais de atendimento (como WhatsApp Business e provedores de e-mail), estritamente para viabilizar esse atendimento.",
            "Podemos divulgar dados se exigido por lei ou ordem judicial.",
          ],
        },
        {
          heading: "4. Armazenamento e segurança",
          body: [
            "Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra acesso não autorizado, perda ou alteração. Mantemos os dados apenas pelo tempo necessário para cumprir as finalidades descritas nesta política ou por exigência legal.",
          ],
        },
        {
          heading: "5. Seus direitos",
          body: [
            "Nos termos da LGPD, você pode solicitar a qualquer momento a confirmação de que tratamos seus dados, acesso a eles, correção de dados incompletos ou desatualizados, exclusão dos dados, portabilidade e revogação do consentimento dado.",
            `Para exercer qualquer um desses direitos, entre em contato pelo e-mail ${CONTACT_EMAIL}.`,
          ],
        },
        {
          heading: "6. Alterações nesta política",
          body: [
            "Esta política pode ser atualizada periodicamente para refletir mudanças em nossas práticas ou na legislação aplicável. A data da última atualização está sempre indicada no topo desta página.",
          ],
        },
        {
          heading: "7. Contato",
          body: [
            `Dúvidas sobre esta política ou sobre o tratamento dos seus dados podem ser enviadas para ${CONTACT_EMAIL}.`,
          ],
        },
      ]}
    />
  );
}
