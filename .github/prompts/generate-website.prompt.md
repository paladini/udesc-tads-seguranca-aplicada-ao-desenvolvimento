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