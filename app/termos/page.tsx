import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Termos de Uso | Insight Assessoria",
  description:
    "Condições de uso do site institucional da Insight Assessoria.",
};

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      updatedAt="20 de julho de 2026"
      intro="Estes termos regem o uso deste site institucional. Ao navegar por ele, você concorda com as condições descritas abaixo."
      sections={[
        {
          heading: "1. Sobre este site",
          body: [
            "Este é o site institucional da Insight Assessoria, com finalidade informativa: apresentar a empresa, seu ecossistema de produtos e formas de contato. A contratação de qualquer serviço é sempre formalizada em conversa direta com nossos diretores estratégicos, por WhatsApp, e-mail ou reunião — nunca automaticamente através do site.",
          ],
        },
        {
          heading: "2. Propriedade intelectual",
          body: [
            "Todo o conteúdo deste site — textos, marca, logotipo, identidade visual e imagens — pertence à Insight Assessoria ou é usado sob licença, e é protegido pela legislação de propriedade intelectual aplicável. Não é permitido reproduzir, distribuir ou reutilizar esse conteúdo sem autorização prévia por escrito.",
          ],
        },
        {
          heading: "3. Canais de terceiros",
          body: [
            "Os botões de contato deste site direcionam para canais operados por terceiros, como WhatsApp e provedores de e-mail. O uso dessas plataformas está sujeito aos termos e políticas de privacidade de seus respectivos operadores.",
          ],
        },
        {
          heading: "4. Isenção de garantias",
          body: [
            "As informações apresentadas neste site são fornecidas 'como estão', com finalidade informativa, e não constituem garantia de resultados específicos. Resultados de negócio dependem de fatores próprios de cada operação e mercado, e são sempre discutidos individualmente durante a consultoria.",
          ],
        },
        {
          heading: "5. Limitação de responsabilidade",
          body: [
            "A Insight Assessoria não se responsabiliza por danos indiretos decorrentes do uso ou da impossibilidade de uso deste site, incluindo indisponibilidades temporárias ou falhas de canais de terceiros usados para contato.",
          ],
        },
        {
          heading: "6. Alterações nestes termos",
          body: [
            "Estes termos podem ser atualizados periodicamente. A data da última atualização está sempre indicada no topo desta página.",
          ],
        },
        {
          heading: "7. Legislação aplicável",
          body: [
            "Estes termos são regidos pelas leis da República Federativa do Brasil, com foro eleito para dirimir eventuais controvérsias.",
          ],
        },
        {
          heading: "8. Contato",
          body: [
            `Dúvidas sobre estes termos podem ser enviadas para ${CONTACT_EMAIL}.`,
          ],
        },
      ]}
    />
  );
}
