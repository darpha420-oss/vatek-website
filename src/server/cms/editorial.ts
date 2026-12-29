import type { SqlDriver } from "./db";

/**
 * Conteúdo editorial oficial do Blog VATEK.
 *
 * Os artigos são semeados na base de dados (D1 em produção, SQLite em
 * desenvolvimento) no primeiro arranque após cada versão de seed. A inserção é
 * idempotente: artigos já existentes com o mesmo slug não são sobrescritos, pelo
 * que edições feitas no painel de administração são preservadas.
 */

interface EditorialCategory {
  name: string;
  slug: string;
  description: string;
}

interface EditorialArticle {
  title: string;
  slug: string;
  excerpt: string;
  categorySlug: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  author: string;
  featured: boolean;
  publishedAt: string;
  tags: string[];
  content: string;
}

export const EDITORIAL_SEED_VERSION = "2026-12-29.1";

export const EDITORIAL_CATEGORIES: EditorialCategory[] = [
  {
    name: "Inteligência Artificial",
    slug: "inteligencia-artificial",
    description: "IA aplicada ao negócio, automação inteligente e uso responsável de modelos.",
  },
  {
    name: "Cibersegurança",
    slug: "ciberseguranca",
    description: "Proteção de empresas, redes e dados.",
  },
  {
    name: "Desenvolvimento Web",
    slug: "desenvolvimento-web",
    description: "Websites profissionais, performance, SEO e acessibilidade.",
  },
  {
    name: "Tecnologia Empresarial",
    slug: "tecnologia-empresarial",
    description: "Transformação digital, cloud, continuidade de negócio e gestão de TI.",
  },
];

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    title: "Inteligência Artificial nas Empresas Moçambicanas: Guia Prático para Começar com Segurança",
    slug: "inteligencia-artificial-empresas-mocambique-guia-pratico",
    excerpt:
      "Da escolha do primeiro caso de uso à proteção dos dados: um roteiro claro para empresas moçambicanas que querem adotar inteligência artificial com resultados reais e risco controlado.",
    categorySlug: "inteligencia-artificial",
    seoTitle: "Inteligência Artificial para Empresas em Moçambique | VATEK",
    seoDescription:
      "Guia prático para adotar inteligência artificial em empresas moçambicanas: casos de uso reais, dados, custos, riscos e um plano de arranque em 30 dias.",
    keywords:
      "inteligência artificial Moçambique, IA para empresas, transformação digital, automação, IA Maputo",
    author: "Equipa VATEK",
    featured: true,
    publishedAt: "2026-12-29T09:00:00.000Z",
    tags: ["Inteligência Artificial", "Transformação Digital", "Estratégia"],
    content: `A inteligência artificial deixou de ser um tema reservado a laboratórios de investigação e passou a estar presente nas ferramentas que as empresas usam todos os dias. Para uma PME em Moçambique, a questão já não é se a IA vai influenciar o negócio, mas como começar de forma sensata, sem gastar demasiado e sem expor informação sensível.

Este guia explica o que a IA já faz bem, onde ainda falha, como escolher o primeiro projeto e que cuidados adotar para que a adoção seja útil, segura e mensurável.

## O que a inteligência artificial significa na prática

Em contexto empresarial, a IA é um conjunto de tecnologias que permitem a um sistema reconhecer padrões, classificar informação, prever resultados ou gerar conteúdo. Os modelos de linguagem, como os assistentes de conversa que se tornaram populares, são apenas uma parte deste universo.

Vale a pena distinguir três camadas:

- **Automação clássica:** regras fixas, como enviar um email sempre que entra uma encomenda. É previsível e barata.
- **IA preditiva:** modelos que estimam, por exemplo, a procura de um produto ou o risco de um cliente atrasar o pagamento.
- **IA generativa:** sistemas que redigem textos, resumem documentos, respondem a perguntas em linguagem natural e apoiam a criação de conteúdo.

A maioria das empresas obtém os primeiros ganhos com uma combinação de automação clássica e IA generativa aplicada a tarefas de escritório. É aí que o retorno costuma ser mais rápido e o risco mais fácil de controlar.

## O que a IA já resolve bem no dia a dia

### Atendimento ao cliente

Assistentes bem configurados respondem a perguntas frequentes, triam pedidos por assunto e preparam rascunhos de resposta para um colaborador confirmar. O objetivo não é substituir o atendimento humano, mas libertar tempo para os casos complexos.

### Documentos e burocracia interna

Resumir propostas, atas de reunião, contratos e relatórios é uma das aplicações mais úteis. Um modelo de linguagem consegue transformar um documento de dez páginas num resumo de meia página em segundos, desde que a revisão final seja humana.

### Marketing e comunicação

A IA ajuda a gerar variações de texto para campanhas, sugestões de títulos, calendários editoriais, traduções e adaptações de mensagem para diferentes públicos. Continua a ser necessário alguém com conhecimento da marca para validar tom, factos e promessas.

### Operações e finanças

Classificação de despesas, extração de dados de faturas, conciliação de pagamentos e deteção de anomalias em grandes volumes de transações são tarefas onde a IA reduz erros e trabalho manual repetitivo.

### Apoio à decisão

Modelos preditivos podem estimar procura, identificar clientes com maior probabilidade de compra e sinalizar riscos. Funcionam melhor quando existe histórico de dados organizado e quando as decisões são revistas por pessoas com experiência no negócio.

## Onde a IA ainda falha

- **Inventa informação:** os modelos de linguagem podem produzir respostas plausíveis mas erradas. Toda a informação crítica deve ser confirmada na fonte.
- **Não conhece o negócio:** sem acesso a documentos internos atualizados, as respostas são genéricas.
- **Falha em cálculos e lógica complexa:** para contas e regras de negócio, use ferramentas próprias e valide os resultados.
- **Pode expor dados:** colar informação confidencial num assistente público é um risco de segurança e de confidencialidade.
- **Reproduz vieses:** os resultados dependem dos dados e das instruções recebidas.

A forma mais eficaz de mitigar estes riscos é combinar IA com processos claros, revisão humana e políticas internas de utilização.

## Cinco casos de uso realistas para PMEs

1. **Assistente interno de perguntas frequentes:** carregar políticas de recursos humanos, procedimentos e catálogo de produtos num assistente acessível à equipa.
2. **Triagem de email:** classificar mensagens de clientes por urgência e tema, encaminhando cada pedido para a pessoa certa.
3. **Preparação de propostas:** gerar uma primeira versão a partir de um histórico de propostas aprovadas, mantendo o preço e as condições sob controlo humano.
4. **Resumo de reuniões:** transcrever e resumir reuniões com decisões e tarefas atribuídas, sempre com consentimento dos participantes.
5. **Análise de vendas:** usar dados de faturação para identificar produtos, regiões e períodos com melhor desempenho.

## Como escolher o primeiro projeto

Um bom primeiro projeto de IA tem cinco características:

- Resolve uma dor concreta e frequente, não uma curiosidade tecnológica.
- Tem dados disponíveis e de qualidade suficiente.
- Tem baixo risco em caso de erro, com um humano a validar o resultado.
- Pode ser medido com indicadores simples, como horas poupadas ou tempo de resposta.
- Tem um responsável do negócio, não apenas alguém de informática.

Evite começar pelo projeto mais ambicioso. Um piloto de 30 dias bem delimitado ensina mais do que um plano de um ano escrito no papel.

## Dados, privacidade e conformidade

Antes de levar IA para o trabalho diário, classifique a informação da empresa em três níveis: pública, interna e confidencial. Dados de clientes, contratos, salários e credenciais são confidenciais e não devem ser colados em ferramentas públicas sem garantias contratuais e técnicas adequadas.

Defina também:

- Que ferramentas estão autorizadas e para que finalidades.
- Quem pode aceder a quê, com autenticação multifator nas contas.
- Onde ficam armazenados os dados e se são usados para treino de modelos.
- Quanto tempo a informação é retida e como é eliminada.
- Que obrigações legais de proteção de dados e segurança se aplicam à organização.

Uma política interna de utilização de IA, curta e clara, é hoje tão necessária como a política de uso de email e internet. Em caso de dúvida sobre obrigações legais aplicáveis em Moçambique, procure aconselhamento jurídico especializado.

## Quanto custa começar

Os custos variam com o caso de uso e podem ser divididos em quatro rubricas:

- **Subscrições de ferramentas:** planos mensais por utilizador ou por consumo.
- **Integração:** ligação a sistemas existentes, como email, CRM ou faturação.
- **Formação:** capacitar a equipa para usar bem as ferramentas e reconhecer limitações.
- **Governação:** políticas, revisão de acessos e monitorização.

A regra de ouro é comparar o custo total com o valor gerado: horas poupadas, erros evitados, vendas recuperadas ou tempo de resposta reduzido. Comece pequeno e aumente o investimento à medida que os resultados aparecem.

## Erros comuns

- Comprar uma ferramenta antes de saber qual problema quer resolver.
- Ignorar os processos internos e esperar que a IA os corrija sozinha.
- Não formar as equipas nem explicar o que a ferramenta faz e onde falha.
- Não medir resultados nem definir critérios de sucesso.
- Introduzir dados sensíveis em assistentes públicos.
- Abandonar após o primeiro obstáculo, sem ajustar processos e instruções.

## Plano de arranque em 30 dias

**Semana 1:** mapear tarefas repetitivas e escolher um caso de uso de baixo risco.

**Semana 2:** organizar os dados necessários e definir a política de utilização e os acessos.

**Semana 3:** construir um protótipo com a equipa envolvida no processo e testar com situações reais.

**Semana 4:** medir resultados, recolher dificuldades e decidir se o projeto avança, é ajustado ou é descontinuado.

## Conclusão

A inteligência artificial traz ganhos reais quando é usada para resolver problemas concretos, com dados organizados, revisão humana e segurança desde o primeiro dia. Em Moçambique, as empresas que começarem por projetos pequenos e mensuráveis estarão em melhor posição para escalar com confiança.

Na [VATEK ajudamos empresas a identificar e implementar casos de uso de IA](/inteligencia-artificial-mocambique) adaptados à sua realidade. Se pretende avaliar onde a IA pode poupar tempo na sua organização, [fale com a nossa equipa](/contacto).`,
  },
  {
    title: "Agentes de IA: O Que São, Como Funcionam e Quando Fazem Sentido no Seu Negócio",
    slug: "agentes-de-ia-o-que-sao-como-funcionam",
    excerpt:
      "Os agentes de IA vão além do chat: planeiam tarefas, usam ferramentas e executam passos com supervisão. Compreenda o conceito, os riscos e os casos onde já compensa.",
    categorySlug: "inteligencia-artificial",
    seoTitle: "Agentes de IA: O Que São e Como Funcionam | VATEK",
    seoDescription:
      "Entenda o que são agentes de IA, como diferem dos chatbots, exemplos de aplicação empresarial, riscos e boas práticas para adotar com segurança.",
    keywords:
      "agentes de IA, inteligência artificial empresas, automação com IA, modelos de linguagem, fluxos de trabalho",
    author: "Equipa VATEK",
    featured: false,
    publishedAt: "2026-12-29T07:40:00.000Z",
    tags: ["Inteligência Artificial", "Agentes de IA", "Automação"],
    content: `Os assistentes de conversa ensinaram as empresas a pedir texto à inteligência artificial. Os agentes de IA dão um passo adicional: em vez de apenas responderem, planeiam uma tarefa, usam ferramentas e executam vários passos até chegar a um resultado. Compreender esta diferença é essencial para saber onde o conceito cria valor e onde ainda representa risco.

## Do chatbot ao agente

Um chatbot típico recebe uma pergunta e devolve uma resposta. Um agente recebe um objetivo e decide quais passos dar. Para isso, combina um modelo de linguagem com ferramentas externas, memória e um ciclo de decisão que se repete até a tarefa estar concluída ou exigir intervenção humana.

Por exemplo, perante o pedido "prepara a proposta para o cliente X", um agente pode consultar o histórico do cliente no CRM, verificar a tabela de preços, redigir a proposta, criar o documento e colocá-lo em aprovação. O envio final ao cliente deve continuar dependente de validação humana.

## Anatomia de um agente

- **Modelo de linguagem:** interpreta o pedido, raciocina sobre os passos e redige o resultado.
- **Ferramentas:** interfaces que permitem ao agente agir, como email, calendário, CRM, pesquisa interna ou sistemas de ficheiros.
- **Memória e contexto:** informação sobre a tarefa em curso e conhecimento da organização.
- **Instruções e limites:** regras sobre o que pode fazer, o que nunca deve fazer e quando pedir ajuda.
- **Orquestrador:** o mecanismo que executa o ciclo de planear, agir, observar o resultado e ajustar.
- **Supervisão humana:** pontos de aprovação para ações sensíveis, com registo de tudo o que aconteceu.

## Quando os agentes fazem sentido

Fazem sentido em processos repetitivos, bem definidos e com ferramentas acessíveis por API. Bons exemplos incluem triagem e encaminhamento de pedidos, recolha e resumo de informação de várias fontes, criação de rascunhos de documentos internos, apoio a equipas de desenvolvimento e monitorização de sistemas com alertas.

Em todos estes casos, o agente reduz o tempo entre o pedido e o primeiro rascunho ou encaminhamento, mantendo a decisão final com pessoas.

## Quando ainda não valem a pena

- Processos inexistentes ou caóticos: um agente não corrige falta de regras.
- Volume muito baixo, em que o ganho não justifica o esforço de configuração.
- Tarefas com consequências legais ou financeiras irreversíveis sem revisão.
- Dados desorganizados ou espalhados por folhas de cálculo sem estrutura.
- Necessidade de respostas sempre exatas e auditáveis, sem margem para erros de interpretação.

## Riscos que exigem controlo

### Ações irreversíveis

Enviar emails, apagar registos, efetuar pagamentos ou emitir documentos são ações que um agente não deve executar sozinho. Crie confirmações obrigatórias e permissões restritas.

### Injecção de instruções

Conteúdo malicioso em emails, sites ou documentos pode tentar manipular o agente. Trate todo o conteúdo externo como não confiável e limite estritamente as ferramentas disponíveis.

### Custos variáveis

Cada passo de um agente consome modelos e ferramentas. Defina limites de iterações, orçamento por tarefa e monitorize o gasto.

### Erros em cadeia

Um erro inicial pode propagar-se aos passos seguintes. Use registos detalhados, testes em ambiente controlado e pontos de validação.

## Boas práticas para adotar com segurança

- Comece com um agente de leitura e rascunho, sem permissão para ações externas.
- Dê ao agente apenas as ferramentas e os dados necessários para a tarefa.
- Exija aprovação humana para qualquer ação que saia da organização.
- Guarde um registo completo das decisões e ações para auditoria.
- Meça qualidade, tempo poupado e taxa de correções manuais.
- Reveja permissões e acessos com regularidade.

## Um roteiro em seis passos

1. Escolha um processo frequente, documentado e de baixo risco.
2. Defina o resultado esperado e os indicadores de sucesso.
3. Identifique as ferramentas e os dados que o agente vai usar.
4. Construa um piloto com aprovação humana em todas as ações sensíveis.
5. Teste com casos reais e recolha feedback das pessoas envolvidas.
6. Só avance para produção quando os resultados forem consistentes e auditáveis.

## Conclusão

Os agentes de IA são uma evolução útil da automação, mas não dispensam processo, governação e supervisão. Para a maioria das empresas, o melhor ponto de partida é um agente pequeno, focado num único fluxo de trabalho e com controlos claros.

A [VATEK apoia empresas na adoção responsável de IA e automação](/inteligencia-artificial-mocambique). Se tem um processo que gostaria de automatizar, [conte-nos como funciona](/contacto) para avaliarmos os próximos passos.`,
  },
  {
    title: "Cibersegurança para PMEs em Moçambique: 10 Medidas Essenciais para Proteger o Negócio",
    slug: "ciberseguranca-pmes-mocambique-10-medidas-essenciais",
    excerpt:
      "Não precisa de um orçamento de grande empresa para reduzir riscos. Estas dez medidas cobrem as falhas mais exploradas e podem ser implementadas por fases.",
    categorySlug: "ciberseguranca",
    seoTitle: "Cibersegurança para PMEs em Moçambique: 10 Medidas",
    seoDescription:
      "Guia prático de cibersegurança para pequenas e médias empresas em Moçambique: palavras-passe, MFA, backups, atualizações, phishing, Wi-Fi e resposta a incidentes.",
    keywords:
      "cibersegurança Moçambique, segurança informática PME, proteção de dados, backup, phishing, gestão de riscos",
    author: "Equipa VATEK",
    featured: true,
    publishedAt: "2026-12-29T08:20:00.000Z",
    tags: ["Cibersegurança", "PMEs", "Boas Práticas"],
    content: `Muitas pequenas e médias empresas acreditam que não são alvo de ciberataques por serem pequenas. A realidade é diferente: os atacantes procuram frequentemente acessos fáceis, e uma PME com sistemas desatualizados, palavras-passe partilhadas ou backups nunca testados é um alvo atrativo. A boa notícia é que a maioria das falhas pode ser fechada com medidas simples e faseadas.

## Porque é que as PMEs são alvo

Os ataques atuais são muitas vezes automáticos e não escolhem vítimas pelo tamanho. Procuram dispositivos expostos na Internet, contas com palavras-passe fracas, software sem atualizações e colaboradores pouco preparados para reconhecer uma fraude. Uma PME pode ainda ser usada como porta de entrada para atacar clientes e parceiros maiores.

## As 10 medidas essenciais

### 1. Faça um inventário do que tem de proteger

Não se pode proteger o que não se conhece. Liste computadores, telemóveis, servidores, impressoras, routers, contas de email e serviços na nuvem, com um responsável por cada um. Atualize o inventário pelo menos uma vez por ano.

### 2. Elimine palavras-passe fracas e reutilizadas

Use palavras-passe longas e únicas para cada serviço e guarde-as num gestor de palavras-passe. Uma única palavra-passe reutilizada em vários sistemas permite que uma fuga num site exponha a conta de email da empresa.

### 3. Ative a autenticação multifator em todas as contas críticas

A autenticação multifator acrescenta uma segunda prova de identidade, como um código gerado numa aplicação. Priorize email, acesso remoto, bancos, redes sociais, painel da cloud e sistemas de faturação. Sempre que possível, prefira aplicações de autenticação ou chaves físicas a códigos por SMS.

### 4. Mantenha tudo atualizado

Sistemas operativos, navegadores, aplicações e firmware devem receber atualizações de segurança automaticamente. Substitua equipamentos que já não recebem correções. Atualizações regulares fecham muitas das vulnerabilidades mais exploradas.

### 5. Implemente backups segundo a regra 3-2-1 e teste-os

Mantenha pelo menos três cópias dos dados, em dois suportes diferentes, com uma cópia fora do local de trabalho. Junte uma cópia offline ou imutável para resistir a ransomware. O mais importante: teste regularmente a restauração, porque um backup nunca testado não é um backup.

### 6. Prepare as equipas contra phishing

Forme os colaboradores com regularidade, em sessões curtas, para reconhecerem emails fraudulentos, pedidos urgentes de pagamento e tentativas de obter palavras-passe. As simulações de phishing, feitas com autorização e sem punição, ajudam a medir a evolução.

### 7. Aplique o princípio do menor privilégio

Cada pessoa deve ter apenas os acessos necessários para a sua função. Elimine contas de antigos colaboradores no próprio dia da saída, evite contas partilhadas e revise permissões periodicamente. As contas de administrador devem ser usadas apenas quando estritamente necessário.

### 8. Proteja a rede Wi-Fi e os acessos remotos

Use encriptação WPA2 ou WPA3, altere as credenciais por omissão do router e crie uma rede separada para visitantes. Para acesso remoto, utilize VPN ou soluções de acesso zero-confiança em vez de expor diretamente serviços internos à Internet.

### 9. Reforce o email e os dispositivos

Configure registos SPF, DKIM e DMARC para reduzir emails falsificados em nome da empresa. Ative filtragem de spam e proteção contra malware nos computadores. Considere ferramentas de deteção e resposta em endpoints para ameaças mais avançadas.

### 10. Tenha um plano de resposta a incidentes

Defina quem coordena, quem isola equipamentos, quem comunica com clientes e parceiros e como se recuperam os sistemas. Guarde contactos de emergência em papel ou fora da rede. Teste o plano com um exercício anual.

## Prioridades quando o orçamento é limitado

Se tiver de começar por algum lado, esta é uma ordem razoável:

1. Autenticação multifator no email e nos acessos críticos.
2. Backups com cópia offline e um teste de restauro.
3. Atualizações automáticas e remoção de software sem suporte.
4. Gestor de palavras-passe para toda a equipa.
5. Formação básica contra phishing e um canal simples para reportar suspeitas.
6. Segmentação da rede e proteção dos acessos remotos.

Estas medidas reduzem uma parte significativa do risco sem exigir grandes investimentos.

## Erros que abrem portas aos atacantes

- Partilhar palavras-passe por mensagem ou email.
- Usar software pirateado sem atualizações de segurança.
- Guardar o único backup no mesmo computador ou na mesma conta.
- Clicar em links de emails ou SMS sem confirmar o remetente.
- Pagar resgates sem orientação especializada.
- Ignorar alertas de segurança repetidamente.

## Responsabilidade da gestão

A cibersegurança não é apenas um assunto técnico. A direção deve definir prioridades, aprovar políticas, garantir orçamento e acompanhar riscos. Dependendo do setor e do tipo de dados tratados, existem obrigações legais de proteção de dados e de segurança cibernética que devem ser avaliadas com apoio jurídico especializado.

## Conclusão

Proteger uma PME moçambicana não exige um orçamento de grande empresa. Exige método, prioridades claras e consistência. Comece pelas medidas que fecham mais risco por menos custo e transforme a segurança num hábito de gestão.

A [VATEK presta serviços de cibersegurança para empresas em Moçambique](/ciberseguranca-mocambique), incluindo avaliação de riscos e planos de proteção ajustados à sua realidade. [Fale connosco](/contacto) para saber por onde começar.`,
  },
  {
    title: "Phishing e Engenharia Social: Como Reconhecer Ataques que Visam as Suas Equipas",
    slug: "phishing-engenharia-social-como-reconhecer-ataques",
    excerpt:
      "O elo mais explorado continua a ser o humano. Ensinamos a reconhecer os sinais de phishing, smishing e deepfakes, e o que fazer quando um clique já aconteceu.",
    categorySlug: "ciberseguranca",
    seoTitle: "Phishing e Engenharia Social: Guia Prático | VATEK",
    seoDescription:
      "Aprenda a identificar emails, SMS e chamadas fraudulentas, os sinais de alerta do phishing moderno e o protocolo de resposta quando alguém clica num link suspeito.",
    keywords:
      "phishing, engenharia social, segurança de email, smishing, deepfakes, formação de equipas",
    author: "Equipa VATEK",
    featured: false,
    publishedAt: "2026-12-29T07:20:00.000Z",
    tags: ["Cibersegurança", "Phishing", "Formação"],
    content: `Boa parte dos incidentes de segurança começa com uma mensagem aparentemente inofensiva: uma fatura em atraso, uma encomenda retida, um pedido urgente do diretor ou uma oferta de emprego. O phishing e outras formas de engenharia social continuam a ser a porta de entrada mais utilizada porque exploram algo que nenhuma firewall resolve: a confiança e a pressa das pessoas.

## O que é engenharia social

Engenharia social é a arte de manipular pessoas para que revelem informação, cliquem em links, instalem programas ou autorizem operações. Os atacantes aproveitam emoções como medo, urgência, curiosidade, respeito pela autoridade ou vontade de ajudar.

Com a popularização de modelos de linguagem, as mensagens passaram a ser mais convincentes e sem erros gramaticais, o que torna a formação das equipas ainda mais importante.

## Os tipos mais comuns

- **Phishing por email:** mensagens que imitam bancos, fornecedores, transportadoras ou serviços conhecidos.
- **Smishing:** SMS fraudulentos com links para páginas falsas, por exemplo sobre encomendas ou prémios.
- **Vishing:** chamadas telefónicas em que alguém se faz passar pelo banco ou pelo suporte técnico.
- **Fraude de email empresarial:** emails em nome de um diretor ou fornecedor a pedir pagamentos ou alteração de dados bancários.
- **Engenharia social por WhatsApp e redes sociais:** mensagens de contactos conhecidos com pedidos de dinheiro, códigos ou ficheiros.
- **Deepfakes:** vozes ou vídeos simulados que imitam pessoas conhecidas em chamadas ou reuniões.

## Sinais de alerta

- Remetente desconhecido ou domínio muito parecido com o real, com uma letra trocada.
- Sensação de urgência, ameaça de bloqueio de conta ou oportunidade imperdível.
- Pedido para manter o assunto em segredo ou para saltar procedimentos.
- Links para endereços estranhos ou encurtados.
- Anexos inesperados, sobretudo com extensões executáveis ou ficheiros comprimidos.
- Pedido de alteração de IBAN ou de dados de pagamento por email.
- Pedido de palavras-passe, códigos de autenticação ou códigos de cartão.
- Erros de contexto, como uma mensagem de um "fornecedor" habitual a usar um endereço diferente.

## Cenários típicos

**Fatura falsa:** o atacante envia um email com uma fatura de um fornecedor real, mas altera o número de conta para o seu. A vítima paga e o dinheiro desaparece.

**Pedido do diretor:** um email aparentemente enviado pela direção pede uma transferência urgente para um novo fornecedor. O tom é autoritário e o remetente pede discrição.

**SMS de encomenda:** o utilizador recebe uma mensagem a dizer que uma encomenda está retida e que deve pagar uma taxa através de um link.

**Falso suporte técnico:** alguém liga ou escreve dizendo que há um problema no computador e pede acesso remoto ou instalação de software.

## Porque é que a formação sozinha não chega

Formar as equipas é essencial, mas não substitui controlos técnicos. Uma pessoa bem formada pode ter um dia difícil. Para reduzir o risco, combine formação com:

- Filtragem de email e configuração de SPF, DKIM e DMARC.
- Autenticação multifator, preferencialmente resistente a phishing.
- Gestor de palavras-passe que só preenche credenciais no domínio correto.
- Atualizações automáticas e proteção nos dispositivos.
- Um botão ou canal simples para reportar emails suspeitos.

## O que fazer se suspeitar ou clicar

1. **Pare:** não responda, não clique novamente e não reencaminhe para colegas.
2. **Reporte:** avise imediatamente a equipa de TI ou de segurança.
3. **Se introduziu credenciais:** altere a palavra-passe a partir de outro dispositivo seguro e termine sessões ativas.
4. **Verifique o email:** confirme se foram criadas regras de reencaminhamento ou delegações suspeitas.
5. **Se houve pagamento ou dados bancários:** contacte o banco imediatamente, guarde provas e apresente denúncia às autoridades.
6. **Registe e comunique:** documente o que aconteceu para melhorar as defesas e alertar os restantes colaboradores.

## Como testar as defesas da equipa

As simulações de phishing, com autorização da direção e regras claras, ajudam a medir a taxa de cliques, a taxa de reporte e o tempo médio de reação. O objetivo não é castigar ninguém, mas criar uma cultura em que reportar rapidamente é valorizado.

Sessões curtas e frequentes funcionam melhor do que uma formação longa uma vez por ano. Mensalmente, partilhe um exemplo real anonimizado e explique o que faria diferente.

## Conclusão

O phishing moderno é convincente e não desaparecerá. A melhor defesa é combinar pessoas atentas, processos simples de reporte e controlos técnicos que limitam o dano. Reconhecer os sinais e saber o que fazer nos primeiros minutos faz toda a diferença.

A [VATEK ajuda equipas a reforçar a sua postura de cibersegurança](/ciberseguranca-mocambique), incluindo formação e simulações de phishing. [Contacte-nos](/contacto) para avaliar a preparação da sua organização.`,
  },
  {
    title: "Website Profissional em 2026: O Que Realmente Importa para Converter Visitas em Clientes",
    slug: "website-profissional-2026-o-que-importa-converter-clientes",
    excerpt:
      "Ter presença online não basta. Do posicionamento à velocidade, da clareza da oferta ao contacto por WhatsApp, veja o que distingue um website que gera negócio.",
    categorySlug: "desenvolvimento-web",
    seoTitle: "Website Profissional em 2026: Guia para Converter Clientes",
    seoDescription:
      "O que deve ter um website profissional em 2026: proposta de valor clara, experiência móvel, velocidade, SEO, acessibilidade, prova de confiança e chamadas à ação.",
    keywords:
      "website profissional, criação de websites Moçambique, conversão, presença digital, web design Maputo",
    author: "Equipa VATEK",
    featured: true,
    publishedAt: "2026-12-29T08:40:00.000Z",
    tags: ["Desenvolvimento Web", "Websites", "Conversão"],
    content: `Ter um website já não é um diferencial. Hoje, a maioria das empresas tem uma página na Internet. A diferença está na capacidade de transformar visitantes em contactos, propostas e vendas. Um website profissional em 2026 não é o mais ornamentado: é o que comunica com clareza, carrega rápido, aparece nas pesquisas certas e facilita o próximo passo ao cliente.

## O website é um vendedor, não um cartão de visita

Um cartão de visita digital limita-se a dizer quem é a empresa. Um website que gera negócio percebe que quem o visita tem uma dúvida, um problema ou uma necessidade. A página deve responder às perguntas essenciais em poucos segundos:

- O que faz esta empresa e para quem?
- Que problema resolve e como?
- Porque deve o visitante confiar?
- Qual é o próximo passo e como o dar?

Se estas respostas não estiverem claras na primeira página, o visitante mais provável sai para procurar um concorrente.

## Clareza acima de criatividade

Um design bonito sem mensagem clara perde clientes. Antes de pensar em animações e efeitos, defina a proposta de valor: uma frase que explica o que a empresa faz, para quem e com que benefício. Teste-a junto de pessoas fora do negócio.

A hierarquia visual também importa: um título forte, um subtítulo que explica, uma imagem ou elemento visual que reforça a mensagem e uma chamada à ação visível sem ter de procurar.

## Comece pelo telemóvel

Em Moçambique, como em grande parte da região, o telemóvel é frequentemente o principal ponto de acesso à Internet. O website tem de ser pensado primeiro para ecrãs pequenos:

- Texto legível sem ampliação.
- Botões grandes e bem espaçados.
- Navegação simples e menu acessível.
- Formulários curtos e fáceis de preencher.
- Contacto telefónico e WhatsApp visíveis com um toque.
- Páginas leves, para redes com largura de banda limitada.

Se o site funciona bem no telemóvel, funcionará ainda melhor no computador.

## Velocidade e experiência de utilização

Ninguém gosta de esperar. Os motores de busca também não. As métricas de experiência do utilizador conhecidas como Core Web Vitals avaliam três aspetos:

- **LCP (Largest Contentful Paint):** tempo até ao elemento principal da página ficar visível. O objetivo recomendado é cerca de 2,5 segundos ou menos.
- **INP (Interaction to Next Paint):** tempo de resposta às interações. O ideal é ficar abaixo de 200 milissegundos.
- **CLS (Cumulative Layout Shift):** estabilidade visual da página. Quanto mais próxima de zero, melhor, sendo 0,1 o limite aconselhado.

Para melhorar estes valores, otimize imagens, reduza scripts desnecessários, use formatos modernos, controle as fontes e aloje o site numa infraestrutura adequada com distribuição por proximidade.

## SEO técnico e conteúdo útil

Aparecer no Google quando um potencial cliente procura o que a empresa oferece é uma das formas mais rentáveis de atrair visitas. Um website profissional deve ter:

- Títulos e descrições únicos para cada página.
- Estrutura de endereços limpa e hierarquia correta de cabeçalhos.
- Sitemap e ficheiro de rastreamento corretos.
- Dados estruturados para ajudar os motores a compreender a organização e os artigos.
- Conteúdo original que responda a perguntas reais de clientes.
- Presença consistente em ferramentas de pesquisa local, como o perfil da empresa no Google.

Evite encher páginas com palavras-chave repetidas. O Google valoriza conteúdo útil, bem escrito e alinhado com a intenção de quem pesquisa.

## Confiança e prova de existência

Antes de contactar, o visitante quer saber se a empresa é real, competente e segura. Inclua:

- Página sobre a empresa com equipa, localização e contactos verificáveis.
- Casos de projetos e testemunhos reais, com autorização dos clientes.
- Política de privacidade e termos aplicáveis.
- Certificado HTTPS válido, essencial para proteger dados dos formulários.
- Informação clara sobre serviços, preços de referência ou forma de orçamento.

Nunca invente números, prémios ou clientes. A confiança constrói-se com transparência.

## Chamada à ação e canais de contacto

Um website pode ter uma chamada à ação principal clara e poucas alternativas secundárias. Se a empresa vende através de WhatsApp, coloque um botão direto. Se o melhor é uma reunião, permita agendar. Se recebe pedidos de orçamento, crie um formulário curto.

Depois, responda rápido. A melhor página do mundo perde para um concorrente que responde em minutos.

## Acessibilidade: não é um extra

A acessibilidade garante que pessoas com diferentes capacidades conseguem usar o site. Contraste suficiente, textos alternativos nas imagens, navegação por teclado, formulários com rótulos claros e cabeçalhos bem estruturados beneficiam todos os utilizadores e também os motores de busca. As diretrizes WCAG 2.2 são a referência internacional para orientar estas decisões.

## Erros que custam clientes

- Sites lentos e difíceis de usar no telemóvel.
- Textos institucionais vagos, sem explicar benefícios concretos.
- Contactos escondidos ou formulários intermináveis.
- Blog abandonado com notícias desatualizadas.
- Avisos e janelas pop-up a atrapalhar a leitura.
- Ausência de manutenção e de atualizações de segurança.

## Como escolher quem constrói o seu website

Pergunte ao fornecedor como vai medir a velocidade e o SEO técnico, quem fica proprietário do domínio e da hospedagem, quais os custos mensais e anuais, que manutenção está incluída e como funciona o suporte. Um bom website deve ser um ativo da empresa, não uma dependência difícil de gerir.

## Conclusão

Um website profissional em 2026 é claro, rápido, acessível, bem posicionado e orientado para a conversão. Comece pelo essencial e melhore continuamente com base em dados reais.

A [VATEK cria websites profissionais para empresas em Moçambique](/websites-mocambique), desenhados para gerar contactos e transmitir confiança. [Solicite uma proposta](/contacto) e veja como podemos ajudar a sua empresa a crescer online.`,
  },
  {
    title: "Velocidade, SEO e Acessibilidade: Os Três Pilares de um Website que Trabalha pela Sua Empresa",
    slug: "velocidade-seo-acessibilidade-pilares-website-profissional",
    excerpt:
      "Um website bonito que demora a carregar, não aparece no Google ou exclui utilizadores perde clientes todos os dias. Veja como equilibrar os três pilares técnicos.",
    categorySlug: "desenvolvimento-web",
    seoTitle: "Velocidade, SEO e Acessibilidade: Guia dos 3 Pilares",
    seoDescription:
      "Descubra como a velocidade, o SEO técnico e a acessibilidade se reforçam entre si e o que medir para ter um website profissional rápido, visível e inclusivo.",
    keywords:
      "velocidade do website, SEO técnico, acessibilidade web, Core Web Vitals, WCAG, performance web",
    author: "Equipa VATEK",
    featured: false,
    publishedAt: "2026-12-29T07:00:00.000Z",
    tags: ["Desenvolvimento Web", "SEO", "Performance", "Acessibilidade"],
    content: `Muitas empresas tratam a velocidade, o SEO e a acessibilidade como projetos separados, executados em momentos diferentes e por pessoas diferentes. Na prática, são três pilares do mesmo objetivo: garantir que o maior número possível de pessoas encontra o website, consegue usá-lo e completa a ação pretendida.

## Três pilares, um único objetivo

A velocidade determina se o visitante espera ou desiste. O SEO determina se ele chega a encontrar o site. A acessibilidade determina se consegue perceber e operar a página, independentemente das suas capacidades ou do dispositivo que usa.

As três disciplinas reforçam-se mutuamente. Um website rápido e bem estruturado é mais bem indexado e mais acessível. Um conteúdo claro e semântico serve pessoas e motores de busca ao mesmo tempo.

## Pilar 1: Velocidade

### O que medir

As métricas essenciais são as Core Web Vitals: LCP, que mede o tempo de carregamento do maior elemento visível e deve ficar idealmente em 2,5 segundos ou menos; INP, que avalia a resposta às interações e deve ficar abaixo de 200 milissegundos; e CLS, que mede instabilidade visual e deve ficar abaixo de 0,1.

### Causas comuns de lentidão

- Imagens muito grandes ou em formatos antigos.
- Excesso de JavaScript e de extensões desnecessárias.
- Fontes personalizadas mal carregadas.
- Servidores distantes dos utilizadores.
- Falta de cache e de compressão.
- Scripts de terceiros, como chat, publicidade e mapas, carregados sem controlo.

### Boas práticas

- Comprimir e converter imagens para formatos modernos e dimensões adequadas.
- Carregar imagens e vídeos apenas quando forem visíveis.
- Eliminar código e dependências que não são usados.
- Usar uma rede de distribuição de conteúdos e cache adequada.
- Medir com PageSpeed Insights, Lighthouse e dados reais de utilizadores.

## Pilar 2: SEO técnico e de conteúdo

### Ser encontrado

Para que os motores de busca descubram e compreendam o site, são necessários fundamentos técnicos: rastreamento permitido, sitemap atualizado, endereços limpos, páginas rápidas, versão móvel funcional e ligações internas coerentes.

### Metadados e dados estruturados

Cada página deve ter um título e uma descrição únicos, um cabeçalho principal claro e, quando faz sentido, dados estruturados que descrevem a organização, os artigos e outros conteúdos. O canonical ajuda a evitar duplicações.

### Conteúdo com intenção

O melhor SEO é conteúdo que responde à pergunta de quem pesquisa. Escreva para pessoas, com linguagem clara, exemplos concretos e informação verificável. Atualize regularmente os artigos e mostre autoria e experiência, aquilo a que se chama hoje E-E-A-T: experiência, especialização, autoridade e confiança.

### Erros a evitar

- Repetir palavras-chave sem sentido.
- Copiar texto de outros sites.
- Publicar páginas finas sem valor.
- Comprar links em vez de investir em conteúdo.
- Esquecer-se de acompanhar resultados no Search Console.

## Pilar 3: Acessibilidade

### O que significa

Um site acessível pode ser usado por pessoas com deficiência visual, auditiva, motora ou cognitiva, incluindo quem navega apenas por teclado ou com leitores de ecrã. As WCAG 2.2, do consórcio W3C, organizam os requisitos em quatro princípios: percebível, operável, compreensível e robusto.

### Práticas fundamentais

- Contraste suficiente entre texto e fundo.
- Textos alternativos descritivos nas imagens informativas.
- Navegação completa por teclado com foco visível.
- Rótulos associados aos campos dos formulários e mensagens de erro claras.
- Cabeçalhos hierárquicos e estrutura semântica.
- Legendas em vídeos e audiodescrição quando necessário.
- Respeito pelas preferências do utilizador, como redução de movimento.

### Vantagens para o negócio

A acessibilidade amplia o público, reduz erros de utilização, melhora o SEO e reforça a reputação da marca. Em alguns contextos, pode ainda ser exigida por lei ou por políticas de contratação pública.

## Onde os pilares se cruzam

- **Imagens otimizadas com texto alternativo:** carregam mais rápido, são indexáveis e descrevem o conteúdo para quem não vê.
- **Cabeçalhos semânticos:** ajudam leitores de ecrã e motores de busca a compreender a estrutura.
- **Formulários simples e bem rotulados:** aumentam a conversão, reduzem erros e são acessíveis.
- **HTML limpo e código leve:** melhora a velocidade, a robustez e a manutenção.
- **Textos claros e objetivos:** servem pessoas e SEO ao mesmo tempo.

## Como medir e priorizar

Comece por uma auditoria técnica com ferramentas automáticas e testes manuais. Analise os dados reais de utilizadores, identifique as páginas mais visitadas e as que têm pior desempenho, e corrija primeiro o que afeta mais pessoas.

Defina um orçamento de desempenho simples para a equipa: por exemplo, limitar o peso das páginas, fixar metas de Core Web Vitals e exigir testes de acessibilidade antes de publicar alterações.

## Checklist rápida

- A página principal carrega em menos de 2,5 segundos na maioria dos telemóveis?
- O site pode ser totalmente navegado apenas com o teclado?
- Os formulários têm rótulos e mensagens de erro compreensíveis?
- Existe um título e uma descrição únicos por página?
- O sitemap está atualizado e sem endereços inválidos?
- As imagens têm texto alternativo adequado?
- O conteúdo responde a perguntas reais de clientes?

## Conclusão

Velocidade, SEO e acessibilidade não são luxos técnicos: são partes integrantes de um website profissional que trabalha pela empresa todos os dias. Ao tratá-los em conjunto, reduz custos, amplia o alcance e melhora a experiência de todos os visitantes.

A [VATEK desenvolve e otimiza websites profissionais em Moçambique](/websites-mocambique) com estes três pilares como base. [Peça uma avaliação do seu site atual](/contacto).`,
  },
  {
    title: "Transformação Digital para PMEs: Roteiro em 5 Fases para Modernizar sem Desperdiçar Recursos",
    slug: "transformacao-digital-pmes-roteiro-5-fases",
    excerpt:
      "Transformação digital não é comprar ferramentas caras. É redesenhar processos com tecnologia adequada. Conheça um roteiro faseado, realista e ajustado às PMEs.",
    categorySlug: "tecnologia-empresarial",
    seoTitle: "Transformação Digital para PMEs: Roteiro em 5 Fases",
    seoDescription:
      "Roteiro prático de transformação digital para pequenas e médias empresas: diagnóstico, priorização, digitalização de processos, dados, cultura e melhoria contínua.",
    keywords:
      "transformação digital Moçambique, digitalização de processos, tecnologia empresarial, PME, automação",
    author: "Equipa VATEK",
    featured: false,
    publishedAt: "2026-12-29T08:00:00.000Z",
    tags: ["Tecnologia Empresarial", "Transformação Digital", "Gestão"],
    content: `A transformação digital é frequentemente apresentada como uma revolução tecnológica dispendiosa, reservada a grandes empresas. Na realidade, para uma pequena ou média empresa, começa muitas vezes por eliminar papel, centralizar informação, automatizar tarefas repetitivas e tomar decisões com dados que já existem. O objetivo não é ter a tecnologia mais avançada, mas sim uma operação mais simples, rápida e competitiva.

## O que transformação digital é e não é

Transformação digital é a utilização de tecnologia para melhorar a forma como a empresa vende, atende clientes, opera e decide. Não é apenas criar um website, comprar um programa novo ou passar tudo para a nuvem. É repensar processos com pessoas, ferramentas e dados alinhados.

Também não exige mudar tudo de uma vez. As PMEs beneficiam de avanços faseados, com resultados visíveis em cada etapa e espaço para ajustar o rumo.

## Fase 1: Diagnóstico honesto

Antes de investir, compreenda o ponto de partida:

- Que processos existem e quem participa em cada um?
- Onde circula a informação: papel, folhas de cálculo, email, WhatsApp, sistemas?
- Que tarefas consomem mais tempo e geram mais erros?
- Que ferramentas já são pagas e quais estão subutilizadas?
- Que competências digitais existem na equipa?
- Que riscos de segurança e continuidade precisam de atenção?

Um exercício simples e revelador é pedir a cada área que liste as dez tarefas que mais tempo consomem numa semana. Muitas oportunidades de melhoria aparecem imediatamente.

## Fase 2: Priorizar por impacto e esforço

Com a lista de problemas, classifique cada oportunidade pelo impacto no negócio, pela frequência com que ocorre e pelo esforço de implementação. Comece pelos ganhos rápidos: problemas frequentes, com solução conhecida e baixo risco.

Exemplos comuns em PMEs:

- Centralizar propostas, contratos e documentos num repositório com controlo de acessos.
- Adotar um CRM simples para acompanhar contactos, propostas e seguimentos.
- Automatizar avisos de pagamento, agendamentos e lembretes.
- Digitalizar folhas de ponto, despesas e aprovações internas.
- Criar um website profissional com Pedidos de orçamento bem encaminhados.
- Organizar o atendimento por WhatsApp com respostas rápidas aprovadas e encaminhamento para a pessoa certa.

## Fase 3: Digitalizar processos sem os complicar

A tecnologia deve simplificar, não burocratizar. Escolha ferramentas que a equipa consiga usar com facilidade, que se integrem entre si e que permitam exportar dados. Evite adaptar toda a empresa a um sistema rígido só porque tem muitas funcionalidades.

Boas práticas nesta fase:

- Começar com um piloto numa equipa ou processo.
- Documentar o novo processo de forma simples.
- Formar as pessoas antes e durante a mudança.
- Definir um responsável interno por cada ferramenta.
- Recolher feedback nas primeiras semanas e ajustar.

## Fase 4: Dados e decisões

Quando os processos estão organizados, os dados tornam-se úteis. Defina poucos indicadores, mas relevantes: vendas, margem, cobranças em atraso, número de propostas, taxa de conversão, tempo de resposta a clientes e produtividade por equipa.

Um painel simples e atualizado com regularidade vale mais do que relatórios complicados que ninguém consulta. E antes de pensar em inteligência artificial, garanta que os dados estão limpos, acessíveis e protegidos.

## Fase 5: Pessoas, cultura e melhoria contínua

A tecnologia só produz resultados se as pessoas a adotarem. A direção deve comunicar o porquê da mudança, reconhecer quem se adapta e criar hábitos de melhoria.

Sugestões práticas:

- Nomear um campeão digital em cada equipa.
- Reservar tempo mensal para revisão de processos e ferramentas.
- Medir a adoção real, não apenas se a ferramenta foi comprada.
- Rever o plano de transformação a cada trimestre.

## Erros que fazem projetos falharem

- Comprar ferramentas antes de definir o problema.
- Avançar com projetos gigantes e prazos irrealistas.
- Não envolver quem faz o trabalho no dia a dia.
- Ignorar a formação e a gestão da mudança.
- Manter dados duplicados em folhas de cálculo paralelas.
- Não definir indicadores de sucesso.
- Deixar a segurança e os backups para o fim.

## Tempo e custo

Um ganho rápido costuma levar poucas semanas; um projeto estruturante, como substituir um ERP ou migrar sistemas para a nuvem, pode demorar alguns meses. O orçamento depende sempre do âmbito, do número de utilizadores e das integrações necessárias.

A estratégia mais segura é começar pequeno, medir resultados e reinvestir as poupanças na fase seguinte. Assim, cada investimento é justificado pelo anterior.

## Conclusão

A transformação digital das PMEs é uma jornada de gestão antes de ser uma jornada técnica. Diagnóstico, prioridades, processos simples, dados úteis e pessoas preparadas são a base de qualquer avanço sustentável.

A [VATEK acompanha empresas em projetos de transformação digital e infraestrutura tecnológica](/servicos). [Fale connosco](/contacto) para construir um roteiro realista para a sua empresa.`,
  },
  {
    title: "Backups, Cloud e Continuidade de Negócio: Quanto Custa Realmente uma Paragem de Sistemas?",
    slug: "backups-cloud-continuidade-negocio-paragem-sistemas",
    excerpt:
      "Um sistema parado significa equipa parada, clientes à espera e receita perdida. Saiba como calcular o impacto de uma paragem e montar uma estratégia de backup e continuidade realista.",
    categorySlug: "tecnologia-empresarial",
    seoTitle: "Backups, Cloud e Continuidade de Negócio | Guia Prático",
    seoDescription:
      "Entenda a diferença entre backup, alta disponibilidade e recuperação de desastres, como estimar o custo de uma paragem e que estratégia adotar numa PME.",
    keywords:
      "continuidade de negócio, backup 3-2-1, cloud computing, recuperação de desastres, RTO, RPO",
    author: "Equipa VATEK",
    featured: false,
    publishedAt: "2026-12-29T06:40:00.000Z",
    tags: ["Tecnologia Empresarial", "Cloud", "Backups", "Continuidade de Negócio"],
    content: `Um corte de energia, um disco avariado, um ataque de ransomware ou uma conta de email comprometida podem parar uma empresa inteira em poucos minutos. Muitas PMEs só descobrem o verdadeiro custo de uma paragem quando já estão a vivê-la. Planear os backups, a nuvem e a continuidade do negócio é um investimento com retorno claro: reduzir o tempo de paragem, evitar perda de dados e proteger a confiança dos clientes.

## Uma paragem custa mais do que parece

O custo de um sistema em baixo inclui:

- **Receita perdida:** vendas que não acontecem, serviços que não são prestados.
- **Produtividade parada:** colaboradores que não conseguem trabalhar ou trabalham com soluções improvisadas.
- **Custos de recuperação:** horas extraordinárias, técnicos de emergência, equipamento substituído.
- **Penalizações e perdas contratuais:** incumprimento de prazos com clientes ou parceiros.
- **Dano reputacional:** clientes que procuram alternativas depois de uma falha prolongada.
- **Perda de dados:** informação que não pode ser reconstruída.

Os custos indiretos são muitas vezes maiores do que os diretos, sobretudo em empresas que dependem de prazos, dados de clientes ou sistemas de faturação.

## Backup, alta disponibilidade e recuperação de desastres

Estes termos não significam o mesmo:

- **Backup:** cópia dos dados que pode ser restaurada numa versão anterior. Protege contra apagamento, corrupção e ransomware.
- **Alta disponibilidade:** sistemas redundantes que continuam a funcionar quando um componente falha. Reduz o tempo de paragem.
- **Recuperação de desastres:** plano e processos para restaurar sistemas e operações após um incidente grave.
- **Continuidade de negócio:** visão mais ampla, que inclui pessoas, instalações, fornecedores, comunicações e tecnologia.

Ter backups não substitui a alta disponibilidade, e ter servidores redundantes não dispensa backups.

## Quanto custa uma paragem? Uma fórmula simples

Para estimar o custo por hora de paragem, some:

1. A margem de contribuição perdida por hora de vendas ou serviços interrompidos.
2. O custo das horas de trabalho paradas de toda a equipa afetada.
3. Custos adicionais de recuperação urgente, como técnicos e horas extraordinárias.
4. Penalizações contratuais previsíveis.
5. Uma estimativa do impacto na reputação e na retenção de clientes.

**Exemplo meramente ilustrativo:** imagine uma empresa com dez colaboradores e uma margem média de 20.000 MZN por hora de operação. Se uma paragem de cinco horas impedir metade das operações habituais, a margem perdida pode rondar 50.000 MZN, aos quais se somam horas de trabalho paradas, recuperação urgente e possível perda de clientes. Os valores reais variam em cada negócio, mas o exercício mostra porque é que um plano de continuidade pode pagar-se rapidamente.

## RTO e RPO em linguagem simples

- **RTO (Recovery Time Objective):** quanto tempo a empresa aceita ficar sem o sistema.
- **RPO (Recovery Point Objective):** quantos dados a empresa aceita perder, medidos em tempo. Um RPO de uma hora significa que, em caso de falha, se aceita restaurar dados até uma hora antes.

Defina estes objetivos por sistema. O email pode admitir algumas horas de paragem, enquanto um sistema de faturação ou um servidor de vendas pode exigir recuperação quase imediata.

## A regra 3-2-1 para backups

A regra clássica recomenda:

- **3 cópias** dos dados.
- **2 suportes ou tecnologias diferentes.**
- **1 cópia fora do local principal.**

A versão mais completa acrescenta **1 cópia offline ou imutável**, para resistir a ransomware, e **0 erros de verificação**, ou seja, testes regulares de restauro. Sem este último ponto, os outros valem pouco.

## Cloud: vantagens e cuidados

A nuvem pode simplificar muito a continuidade de uma PME. Email, ficheiros, CRM, faturação e até servidores podem funcionar na nuvem, com acesso a partir de qualquer lugar e com cópias geridas pelo fornecedor.

Antes de migrar, avalie:

- **Onde ficam os dados** e que legislação de proteção de dados se aplica.
- **Quem é responsável por quê:** na nuvem, a segurança é uma responsabilidade partilhada entre fornecedor e cliente.
- **Acessos:** autenticação multifator, permissões mínimas e revisão regular de contas.
- **Disponibilidade:** que garantias existem no contrato e como são comunicadas as falhas.
- **Dependência do fornecedor:** é possível exportar os dados e sair sem perder informação?
- **Internet:** se o acesso à nuvem depender da ligação local, precisa de redundância ou de um plano alternativo.

## Testar é o que transforma um backup em proteção

Um backup só é útil se for possível restaurá-lo. Crie uma rotina de testes:

- Restauro de ficheiros críticos mensalmente.
- Simulação de recuperação de um sistema completo a cada trimestre.
- Registo do tempo real de recuperação e comparação com o RTO definido.
- Revisão dos erros encontrados e correção do plano.

## Plano mínimo de continuidade para uma PME

1. Liste os sistemas e dados críticos, com um responsável por cada.
2. Classifique-os pelo impacto de uma paragem.
3. Defina RTO e RPO para cada um.
4. Implemente backups segundo a regra 3-2-1, com cópia offline.
5. Proteja contas críticas com autenticação multifator.
6. Escreva um plano de resposta a incidentes com contactos e procedimentos.
7. Teste o plano e atualize-o sempre que algo mudar na empresa.

## Conclusão

A continuidade do negócio não depende de uma única ferramenta, mas de um conjunto de decisões simples: conhecer o que é crítico, proteger os dados, limitar acessos, testar recuperações e saber o que fazer quando algo falha.

A [VATEK ajuda empresas em Moçambique a estruturar backups, soluções cloud e planos de continuidade](/it-infraestrutura-mocambique). [Fale connosco](/contacto) para avaliar a resiliência dos seus sistemas.`,
  },
];

function tagSlugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

/**
 * Semeia as categorias e os artigos editoriais oficiais na base de dados.
 * Executa apenas uma vez por versão de seed (controlada pela tabela settings).
 */
export async function seedEditorialArticles(driver: SqlDriver): Promise<void> {
  const current = await driver.first<{ value: string }>("SELECT value FROM settings WHERE key = ?", [
    "editorial_seed_version",
  ]);
  if (current?.value === EDITORIAL_SEED_VERSION) return;

  for (const category of EDITORIAL_CATEGORIES) {
    await driver.run("INSERT OR IGNORE INTO categories (name, slug, description) VALUES (?, ?, ?)", [
      category.name,
      category.slug,
      category.description,
    ]);
  }

  for (const article of EDITORIAL_ARTICLES) {
    const exists = await driver.first<{ id: number }>("SELECT id FROM articles WHERE slug = ?", [article.slug]);
    if (!exists) {
      const category = await driver.first<{ id: number }>("SELECT id FROM categories WHERE slug = ?", [
        article.categorySlug,
      ]);
      await driver.run(
        `INSERT OR IGNORE INTO articles (title, slug, excerpt, content, cover_image, category_id, status, seo_title, seo_description, keywords, canonical, author, featured, published_at, created_at, updated_at)
         VALUES (?, ?, ?, ?, NULL, ?, 'published', ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          article.title,
          article.slug,
          article.excerpt,
          article.content,
          category?.id ?? null,
          article.seoTitle,
          article.seoDescription,
          article.keywords,
          `https://www.vatek.co.mz/blog/${article.slug}`,
          article.author,
          article.featured ? 1 : 0,
          article.publishedAt,
          article.publishedAt,
          article.publishedAt,
        ],
      );
    }

    const row = await driver.first<{ id: number }>("SELECT id FROM articles WHERE slug = ?", [article.slug]);
    if (!row) continue;

    for (const tagName of article.tags) {
      const tagSlug = tagSlugify(tagName);
      await driver.run("INSERT OR IGNORE INTO tags (name, slug) VALUES (?, ?)", [tagName, tagSlug]);
      const tag = await driver.first<{ id: number }>("SELECT id FROM tags WHERE slug = ?", [tagSlug]);
      if (tag) {
        await driver.run("INSERT OR IGNORE INTO article_tags (article_id, tag_id) VALUES (?, ?)", [row.id, tag.id]);
      }
    }
  }

  // Arquiva os artigos de demonstração criados pelo seed inicial do CMS.
  await driver.run(
    "UPDATE articles SET status = 'archived', updated_at = ? WHERE slug IN ('bem-vindo-ao-blog-vatek', 'rascunho-exemplo-backups-pmes') AND status IN ('published', 'draft')",
    [new Date().toISOString()],
  );

  await driver.run(
    "INSERT INTO settings (key, value) VALUES ('editorial_seed_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    [EDITORIAL_SEED_VERSION],
  );
}
