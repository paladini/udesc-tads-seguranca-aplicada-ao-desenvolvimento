**Persona:** Atue como um desenvolvedor front-end sênior e especialista em UI/UX, com vasta experiência na criação de experiências de aprendizado interativas (e-learning) e páginas web dinâmicas com HTML5, CSS3 avançado e JavaScript puro (ES6+).

**Objetivo:** Criar o código completo para uma página web estática, única (one-page), com alta interatividade e um design "tech". A página é um "Hub de Conhecimento" sobre segurança da informação para uma campanha educativa interna. O estilo deve ser inspirado em componentes de frameworks como Bootstrap (cards, modais, alertas), mas o código deve ser customizado e sem dependências externas de bibliotecas (exceto Google Fonts).

**Tema e Estilo:**
* **Design:** Moderno, escuro e tecnológico.
* **Paleta de Cores:** Fundo com gradiente de azul escuro (`#0a192f`) para um preto azulado (`#020c1b`). Texto principal branco (`#e6f1ff`). Cor de destaque para elementos interativos em um verde ciano tecnológico (`#64ffda`). Cores de feedback: verde (`#28a745`) para acertos e vermelho (`#dc3545`) para erros.
* **Tipografia:** Fonte 'Roboto Mono' do Google Fonts para um visual mais técnico e legível.

**Estrutura e Conteúdo (em um único `index.html`):**

1.  **Seção de Abertura (`#inicio`):**
    * Ocupa a tela inteira (`100vh`). Fundo com o gradiente escuro e uma animação sutil em CSS de "constelação" ou "partículas" em movimento.
    * Título `<h1>`: "Eleve seu Nível de Segurança." com a cor de destaque.
    * Parágrafo `<p>`: "Explore os pilares da proteção de dados, entenda as ameaças e valide seu conhecimento. Comece sua jornada agora."
    * Botão `<a>` estilizado com efeito "glow" na cor de destaque ao passar o mouse.

2.  **Seção Base de Conhecimento (`#base-conhecimento`):**
    * Título `<h2>`: "Base de Conhecimento: Explore para se Proteger".
    * Use CSS Grid para criar uma grade responsiva com 3 cards.
    * Cada card deve ter um ícone (SVG), título e um botão "Saiba Mais".
    * **Interatividade (JavaScript):** Ao clicar no botão "Saiba Mais", um **Modal** (janela pop-up) deve surgir com uma animação de "fade-in". O modal deve ter um botão para fechar e conter o conteúdo detalhado de cada tópico. O fundo da página deve escurecer enquanto o modal estiver ativo.
        * **Conteúdo Modal 1 (Pilares):** Texto explicando Confidencialidade, Integridade e Disponibilidade.
        * **Conteúdo Modal 2 (Ameaças):** Texto sobre Engenharia Social, Malware e Ameaças Físicas.
        * **Conteúdo Modal 3 (Manual):** Texto com as boas práticas (senhas, e-mails, etc.).

3.  **Seção Quiz Interativo (`#quiz`):**
    * Título `<h2>`: "Teste seu Nível de Segurança".
    * Crie a estrutura HTML para o quiz. Um container principal (`<div id="quiz-container">`) que conterá as perguntas.
    * **Estrutura da Pergunta:** Cada pergunta terá um `div` com o texto da pergunta (`<h3>`), um `div` para as opções e um `div` para o feedback da resposta.
    * **Exemplo de Pergunta 1:**
        * Pergunta: "Um colega envia um e-mail com um link para uma 'Promoção Imperdível', pedindo seus dados. Isso é um exemplo de?"
        * Opções: a) Malware, b) Phishing, c) Vírus, d) Invasão Física.
    * **Exemplo de Pergunta 2:**
        * Pergunta: "Qual das seguintes é a prática MAIS segura para senhas?"
        * Opções: a) Usar "senha123", b) Anotar em um post-it, c) Usar uma frase longa e única com caracteres especiais, d) Compartilhar com um colega de confiança.
    * **Lógica do Quiz (JavaScript):**
        1.  Exiba apenas a primeira pergunta.
        2.  Quando o usuário clicar em uma opção, desabilite as outras.
        3.  Verifique se a opção clicada tem o atributo `data-correct="true"`.
        4.  Aplique a classe CSS `.correct` ou `.incorrect` à opção clicada para dar feedback visual instantâneo.
        5.  Exiba o `div` de feedback com a explicação da resposta correta.
        6.  Mostre o botão "Próxima Pergunta".
        7.  Ao clicar em "Próxima", esconda a pergunta atual e mostre a próxima.
        8.  Mantenha um contador de pontuação.
        9.  Após a última pergunta, exiba um `div` de resultado final com a pontuação e uma mensagem de encerramento.

**Requisitos Técnicos:**
* **Arquivo Único:** Gere todo o código em um `index.html`. O CSS vai na tag `<style>` e o JS na tag `<script>` no final do `<body>`.
* **JavaScript Moderno:** Use funções, `const/let`, e `eventListeners` do ES6+. Crie um array de objetos em JS para conter as perguntas, opções e a resposta correta do quiz, tornando o código limpo e escalável.
* **Acessibilidade:** Use tags HTML semânticas e atributos `aria` onde apropriado.
* **Comentários:** Comente extensivamente o código JavaScript, principalmente a lógica do quiz, para que eu possa entender e modificar facilmente.

**Saída Esperada:** O código completo e pronto para uso do arquivo `index.html`, contendo a estrutura, o estilo e toda a lógica de interatividade descrita.

# Avaliação a Distância 1 (AD1)

A atividade deverá ser realizada individualmente, todo o material produzido deverá ser enviado como anexo a esta atividade.

O prazo máximo para entrega é dia 21/09 - 23:59

Imagine que você trabalha no setor de Tecnologia da Informação de uma empresa de médio porte e a empresa está lançando uma política de segurança da informação para os seus colaboradores.

Com base no conteúdo trabalhado no módulo 1, elabore uma campanha educativa para os colaboradores da empresa, com foco em proteção dos ativos de informação da empresa. A campanha deve conter:

Os riscos associados ao uso indevido dos recursos;
Os cuidados que devem ser tomados por todos para proteger os ativos de informação.
O material pode ser elaborado em:

Flyer;
Página da WEB (simples);
Vídeo;
Outros formatos para divulgação.
Os critérios de avaliação são:

Coerência com o conteúdo abordado no módulo 1;
Criatividade para a produção do material.


Guia Completo de Segurança da Informação: De Zero a Guardião
Ponto de Partida: Por Que a Segurança da Informação é Crucial para Você?

Bem-vindo(a) ao nosso guia essencial de Segurança da Informação. Você pode pensar que "segurança" é um trabalho exclusivo do time de TI, mas a realidade é que a primeira e mais importante linha de defesa da nossa empresa é você.

Cada e-mail que você abre, cada senha que você cria e cada arquivo que você manuseia tem o potencial de proteger ou expor nossa organização. Este guia não é apenas um conjunto de regras; é um manual para capacitá-lo(a) a tomar decisões mais seguras, protegendo nossos clientes, nossos colegas, nossos segredos de negócio e, consequentemente, o seu próprio trabalho. Vamos começar.

Módulo 1: Os Alicerces da Segurança – Dados, Informação e os 3 Pilares Sagrados
Para proteger algo, primeiro precisamos entender o seu valor. No nosso mundo, o bem mais valioso é a informação.

De Dados a Conhecimento:

Dados: São fatos brutos e isolados (ex: o número 35.000).

Informação: São dados com contexto (ex: vendemos 35.000 unidades do produto X).

Conhecimento: É a aplicação dessa informação (ex: com base nas 35.000 unidades vendidas, decidimos aumentar a produção).

Nós protegemos a informação, pois é ela que alimenta nossas decisões e nosso sucesso. Para fazer isso, nos baseamos em três pilares fundamentais, conhecidos como a Tríade CID.

CONFIDENCIALIDADE:

O que é? A garantia de que a informação só é acessível por pessoas devidamente autorizadas. É o princípio do "segredo".

Analogia: Pense em um envelope lacrado. Apenas o destinatário correto pode abri-lo e ler a carta.

Na prática: Proteger relatórios financeiros, dados de clientes e estratégias de marketing contra o acesso de concorrentes ou curiosos.

Como é quebrada? Através de senhas fracas, compartilhamento indevido de arquivos ou um ataque de phishing bem-sucedido.

INTEGRIDADE:

O que é? A garantia de que a informação é precisa, completa e não foi alterada de forma não autorizada. É o princípio da "confiança".

Analogia: Pense na receita de um bolo. Se alguém alterar a quantidade de farinha sem autorização, o resultado será desastroso. A receita perdeu sua integridade.

Na prática: Garantir que o saldo na conta de um cliente esteja correto ou que os resultados de uma pesquisa não sejam manipulados.

Como é quebrada? Através de um acesso indevido que altera um banco de dados ou pela ação de um malware que corrompe arquivos.

DISPONIBILIDADE:

O que é? A garantia de que as pessoas autorizadas possam acessar a informação sempre que precisarem. É o princípio do "acesso".

Analogia: Pense em uma biblioteca. Ela só é útil se estiver aberta durante o horário de funcionamento para que as pessoas possam pegar os livros.

Na prática: Garantir que o site da empresa esteja no ar para os clientes ou que você consiga acessar seus e-mails e arquivos de trabalho durante o expediente.

Como é quebrada? Através de ataques de negação de serviço (DDoS) que derrubam um servidor ou por um ataque de ransomware que criptografa todos os arquivos da empresa.

Conexão: Cada ameaça que discutiremos nos próximos módulos tem como objetivo quebrar um ou mais desses três pilares.

Módulo 2: O Mapa do Tesouro – Identificando e Classificando Nossos Ativos
Agora que entendemos os pilares, precisamos saber o que estamos protegendo. Chamamos isso de Ativos de Informação. Um ativo é qualquer coisa que tenha valor para a empresa.

Tipos de Ativos:

Digitais: Bancos de dados, planilhas, códigos-fonte, e-mails, apresentações.

Físicos: Laptops, servidores, smartphones, documentos impressos.

Humanos: O conhecimento e a experiência dos colaboradores.

Não tratamos todos os ativos da mesma forma. Uma lista telefônica interna não exige o mesmo nível de proteção que a folha de pagamento. Por isso, usamos a Classificação da Informação.

Níveis de Classificação (Exemplo):

Pública: Informação que pode ser livremente divulgada (ex: materiais de marketing, posts de blog).

Interna: Informação para circulação exclusiva entre os colaboradores, cujo vazamento causaria pouco dano (ex: comunicados internos, políticas de férias).

Confidencial: Informação sensível cujo vazamento causaria danos significativos à empresa (ex: dados de clientes, planos estratégicos, informações financeiras). A maioria dos seus dados de trabalho se encaixa aqui.

Restrita: Informação ultrassensível, acessível apenas por um grupo mínimo de pessoas (ex: segredos comerciais, informações de fusões e aquisições).

Sua responsabilidade: Entenda a classificação da informação que você manuseia e aplique os cuidados necessários. Nunca trate uma informação Confidencial como se fosse Pública.

Módulo 3: O Campo Minado – Conhecendo as Ameaças e Vetores de Ataque
O mundo digital está cheio de ameaças que visam quebrar os pilares da segurança e roubar nossos ativos. Conhecer o inimigo é o primeiro passo para a vitória.

A Ameaça nº 1: Engenharia Social
É a arte de manipular pessoas para que elas realizem ações ou divulguem informações confidenciais. O criminoso não ataca o sistema; ele ataca você, a pessoa por trás do teclado.

Phishing: A técnica mais comum.

Como funciona: Você recebe um e-mail ou mensagem que parece ser de uma fonte legítima (banco, TI, governo) criando um senso de urgência ou curiosidade ("Sua conta será bloqueada!", "Você ganhou um prêmio!"). O objetivo é fazer você clicar em um link malicioso e inserir suas credenciais em uma página falsa.

Exemplo Prático: O cenário do "e-mail de atualização urgente do sistema bancário".

Spear Phishing: Um phishing altamente direcionado, que usa informações sobre você ou a empresa para parecer ainda mais convincente.

O Arsenal Digital: Malwares (Softwares Maliciosos)
São programas projetados para se infiltrar e danificar sistemas.

Vírus e Worms: Programas que se replicam e se espalham, corrompendo arquivos e sobrecarregando redes.

Cavalo de Troia (Trojan): Um malware disfarçado de software legítimo. Você acha que está baixando um programa útil, mas ele abre uma porta dos fundos para o invasor.

Spyware: Software espião que monitora secretamente suas atividades, roubando senhas e dados.

Ransomware: A AMEAÇA MAIS DESTRUTIVA HOJE. É um malware que criptografa todos os seus arquivos (e os da empresa). Os criminosos então exigem um resgate (ransom), geralmente em criptomoedas, para devolver o acesso. Se não for pago, os dados podem ser perdidos para sempre ou vazados publicamente.

Ameaças Físicas
A segurança não é só digital.

Tailgating ("Carona"): Entrar em uma área segura aproveitando que outra pessoa abriu a porta com o crachá.

Shoulder Surfing ("Espiada por cima do ombro"): Olhar discretamente para a tela ou teclado de alguém para roubar senhas ou ver informações.

Roubo de Dispositivos: O roubo de um laptop ou smartphone da empresa é o roubo de todos os dados contidos nele.

Módulo 4: O Arsenal da Defesa – Suas Táticas para Proteger a Informação
Agora, a parte mais importante: o que VOCÊ pode fazer.

Crie Fortalezas, Não Apenas Senhas:

Complexidade e Comprimento: Uma senha forte não é Empresa@2025. É uma frase longa como MeuCachorroAm@ChocolateComPimenta!. Use letras maiúsculas, minúsculas, números e símbolos.

Nunca Reutilize Senhas: A senha do seu trabalho deve ser única.

Ative a Autenticação Multifator (MFA/2FA): Esta é a tática de segurança mais eficaz que você pode usar. Mesmo que roubem sua senha, o invasor não consegue entrar sem o segundo fator (como um código no seu celular).

Seja um Detetive de E-mails (Radar Anti-Phishing):

Verifique o Remetente: O nome parece certo, mas o endereço de e-mail é estranho (ex: banco@servico-online.xyz)?

Passe o Mouse sobre os Links: Antes de clicar, passe o mouse sobre o link para ver o endereço real. Se parecer suspeito, não clique.

Desconfie da Urgência e de Erros: E-mails que criam pânico ou contêm erros de português são grandes sinais de alerta.

Na dúvida, a regra é clara: Não clique, não baixe anexos, não responda. Apenas reporte para o setor de TI.

Adote a Disciplina da "Mesa Limpa, Tela Limpa":

Tela Limpa: Sempre bloqueie sua tela (Win + L no Windows) ao se levantar da sua mesa, mesmo que seja por um minuto. Isso previne o acesso indevido.

Mesa Limpa: Não deixe documentos sensíveis, post-its com senhas ou anotações importantes expostos em sua mesa ao final do dia.

Comunicação e Navegação Seguras:

Use os Canais Oficiais: Informações confidenciais da empresa devem ser tratadas apenas nos canais de comunicação corporativos (e-mail, Teams, etc.), nunca em apps pessoais como WhatsApp.

Cuidado com Wi-Fi Público: Evite acessar informações sensíveis em redes Wi-Fi abertas (de cafés, aeroportos). Elas são um prato cheio para interceptação de dados.

Mantenha Tudo Atualizado: As atualizações de software e sistema operacional contêm correções de segurança cruciais. Não as ignore.

Módulo 5: As Leis do Território – Normas, Políticas e a Sua Responsabilidade
Suas ações não acontecem no vácuo. Elas são guiadas por políticas internas e leis externas.

Política de Segurança da Informação (PSI): É o documento mestre da empresa que estabelece as diretrizes de segurança. É sua obrigação conhecê-la e segui-la.

Normas Internacionais (ISO 27001): É um padrão global que ajuda as empresas a gerenciar a segurança da informação de forma estruturada. Seguir essa norma mostra o nosso compromisso com a excelência em segurança.

Leis (LGPD - Lei Geral de Proteção de Dados): A LGPD é a lei brasileira que regula como as empresas coletam, usam e protegem os dados pessoais de clientes e colaboradores. Um vazamento de dados não só causa um dano de reputação, mas também pode resultar em multas milionárias para a empresa. Proteger os dados dos nossos clientes é uma obrigação legal.

Conclusão: Você é o Elo Mais Forte
Costuma-se dizer que o ser humano é o elo mais fraco na corrente da segurança. Nosso objetivo é transformar essa ideia. Com o conhecimento deste guia, você deixa de ser um elo fraco e se torna o elo mais forte: um guardião consciente, capaz de identificar ameaças e agir corretamente.

A segurança da informação é uma jornada contínua e uma responsabilidade compartilhada. Contamos com você.