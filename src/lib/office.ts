import type { Office } from "@/domain/office";
export { generalMessage, whatsappLink } from "@/application/contact/create-whatsapp-link";
// Dados centralizados: personalize aqui antes de publicar.
export const office: Office = {
  name: "Fernando Nery Advogacia",
  lawyer: "Fulano",
  registration: "",
  location: "Distrito Federal",
  audience: "Público geral",
  whatsapp: "5561982796638",
  whatsappDisplay: "+55 (61) 98279-6638",
  portraitUrl: "",
  areas: [
    {
      name: "Direito Empresarial",
      description:
        "Orientação jurídica para compreender questões ligadas à atividade empresarial e tomar decisões com mais clareza e responsabilidade.",
    },
  ],
  faq: [
    {
      question: "Como posso agendar uma consulta?",
      answer:
        "Envie uma mensagem pelo WhatsApp para solicitar informações sobre o agendamento e os próximos passos.",
    },
    {
      question: "O atendimento é online ou presencial?",
      answer:
        "[Informar as modalidades de atendimento disponíveis e, se aplicável, o endereço do escritório.]",
    },
    {
      question: "Quais documentos preciso apresentar?",
      answer:
        "Os documentos necessários dependem da sua situação. Solicite orientação ao escritório antes de enviar documentos ou informações sensíveis.",
    },
    {
      question: "Como funciona a consulta jurídica?",
      answer: "[Informar como a consulta é realizada, sua duração e as condições do atendimento.]",
    },
  ],
};
