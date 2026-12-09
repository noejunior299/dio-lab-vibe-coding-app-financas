# ✅ Minha entrega — App de Organização de Finanças Pessoais com Vibe Coding

**Autor:** Noé Júnior Dombaxi Idagi · Bootcamp Afya - Agentes de IA Para Desenvolvedores (DIO, plano Basic/free) · Fork do repo-base `digitalinnovationone/dio-lab-vibe-coding-app-financas`

## Conceito do app

**Finança Fácil** — controle financeiro pessoal por conversa, sem planilha e sem formulário: o usuário escreve em linguagem natural ("gastei 30 no mercado", "recebi 5000 de salário", "guardar 500 para reserva") e o agente registra, classifica automaticamente a transação, atualiza o resumo do mês (receitas, despesas, saldo e gastos por categoria), acompanha metas de economia e devolve uma dica simples baseada na maior categoria de gasto.

Problema que ataca: apps de finanças exigem entrada manual repetitiva; muita gente desiste por isso. A conversa reduz o atrito a uma frase.

## Prompt final (PRD refinado)

```txt
# Contexto
Quero criar um aplicativo de Organização de Finanças Pessoais que funcione por meio de conversas com o usuário em linguagem natural, igual a uma conversa com um assistente. Facilitar o controle financeiro de forma simples e natural, sem formulários manuais ou planilhas complexas.

# Problema
Muitas pessoas desistem de controlar seus gastos porque os apps atuais exigem muita entrada manual e pouca personalização. Resolver com experiência de conversa e recomendações automáticas de economia.

# Público-alvo
Pessoas que querem começar a organizar suas finanças de forma prática, principalmente iniciantes.

# Funcionalidades-chave
1. Registrar receitas e gastos via chat em linguagem natural (ex.: "gastei R$ 30 no mercado").
2. Classificar automaticamente as transações por categoria (alimentação, transporte, moradia, saúde, receita, educação, outros).
3. Definir e acompanhar metas financeiras (ex.: "guardar 500 para reserva").
4. Receber dicas de economia do agente com base na maior categoria de gasto.
5. Visualizar relatórios simples: saldo, receitas, despesas e gastos por categoria.

# Entregável esperado da IA
Plano de MVP com as principais telas (dashboard + chat), recursos necessários e validação inicial. Tom educativo, linguagem acessível em português, sem emojis no prompt final.

# Regras
- Não inventar transações que o usuário não informou.
- Classificação automática é sugestão: o usuário confere na resposta do agente.
- Dados ficam só no navegador do usuário neste MVP (sem conta, sem servidor).
```

## Protótipo executável entregue

Além do conceito, construí e testei um MVP local mínimo em `app/` (HTML + JS puro, sem servidor):

- `app/index.html` — dashboard + chat conversacional
- `app/finance-core.js` — lógica pura (`parseMessage`, `classify`, `summarize`, `goalProgress`), reutilizável e testada em Node (`node` executou as asserções: parse de gasto/receita/meta, resumo com saldo 4900, maior categoria, progresso de meta — **todos os testes passaram**)
- Como rodar: abrir `app/index.html` no navegador (ou qualquer servidor estático). Experimente: `recebi 5000 de salário`, `gastei 70 com transporte`, `guardar 500 para reserva`.

### Prints

![Dashboard e chat do MVP](prints/app-dashboard.png)

## Nota honesta sobre o Lovable

Nas aulas, o fluxo esperado é gerar o protótipo no Lovable a partir do PRD. **Não criei conta no Lovable nem usei o serviço**: o protótipo acima foi construído localmente neste repositório, comigo (agente de IA) como parceiro de vibe coding, seguindo o mesmo PRD. Onde o Lovable geraria telas/banco a partir do prompt, aqui o MVP é um arquivo estático com dados no navegador. Publicar esse mesmo PRD no Lovable continua sendo o próximo passo natural para virar um produto com login e banco de dados — e é trabalho que exige a conta do próprio titular, por isso não foi simulado.

## Reflexão

Aprendi que o PRD é a parte difícil: o prompt genérico "faça um app de finanças" devolve telas bonitas e vazias; o prompt com problema, público, funcionalidades com exemplos ("gastei R$ 30 no mercado") e regras ("não invente transações") devolve algo testável. No meu MVP, a regra mais importante foi tratar a classificação automática como sugestão conferível, não como verdade — foi ela que definiu o formato das respostas do chat. Também ficou claro que vibe coding não elimina conferência: rodei a lógica em testes antes de confiar no resumo da tela. Próximos passos naturais: login por usuário, metas com aportes, gráfico mensal e, só então, publicação via uma plataforma como o Lovable.

---

# 💸 App de Organização de Finanças Pessoais com Vibe Coding

Aprenda a **criar soluções com IA** de forma criativa, guiando ferramentas como o **Copilot** e o **Lovable** com uma comunicação simples e natural. O foco é desenvolver o conceito de um **App de Organização de Finanças Pessoais**, mas, acima de tudo, aprender o **jeito Vibe de programar com IA**.

## ✨ O que é Vibe Coding

**Vibe Coding** é uma forma leve e criativa de desenvolver com IA, baseada em **conversas naturais e bem estruturadas**. Você não precisa escrever código linha por linha. Em vez disso, aprende a **guiar a IA** descrevendo suas ideias de forma clara, com **intenção e contexto**. Em outras palavras:

> Você mostra a vibe da sua ideia e a IA transforma em solução (ou em um caminho para ela).

## 🎯 Desafio

Problema: Muitas pessoas não conseguem manter um controle financeiro porque os aplicativos exigem muita entrada de dados manual, e a criação de orçamentos é vista como algo tedioso. 

Precisamos de uma solução que permita **controlar as finanças por meio de uma conversa simples**, com **agentes de IA** capazes de criar **planos de economia personalizados e automatizados**. Você deve utilizar as ideias de **Vibe Coding** e **MVP (Produto Mínimo Viável)** para desenvolver o **conceito de um aplicativo** que resolva o problema citado.

> [!IMPORTANT]
> Você **não precisa construir o código**! O foco está em **usar a IA como sua parceira criativa**, transformando boas ideias e prompts em conceitos funcionais que simulam um produto real.

## 🪄 Etapas do Desafio

### 1. Saber o que Pedir é a Chave! Otimize seus Prompts!

Antes de pedir para a IA "criar um app", é importante definir com clareza o que você quer construir e por quê. Para isso, você vai criar um **PRD (Product Requirements Document)** simplificado, uma especificação que serve como _briefing_ para a IA entender sua ideia.

Um bom PRD deve descrever o problema, quem será beneficiado, as principais funcionalidades e o que você espera que a IA entregue. Use o modelo abaixo como ponto de partida e adapte conforme o seu estilo:

```txt
# Contexto
Quero criar um aplicativo de Organização de Finanças Pessoais que funcione por meio de conversas com o usuário.  
A ideia é facilitar o controle financeiro de forma simples e natural, sem formulários manuais ou planilhas complexas.

# Problema
Muitas pessoas desistem de controlar seus gastos porque os apps atuais exigem muita entrada manual e pouca personalização.  
Quero resolver isso com uma experiência de conversa e recomendações automáticas de economia.

# Público-Alvo
Pessoas que querem começar a organizar suas finanças de forma prática e sem complicação, principalmente iniciantes.

# Funcionalidades-Chave
1. Registrar gastos via chat em linguagem natural.  
2. Classificar automaticamente as transações.  
3. Definir e acompanhar metas financeiras.  
4. Receber dicas de economia do “Agente Financeiro”.  
5. Visualizar relatórios simples e personalizados.

# Entregável da IA
Gerar um plano de MVP com as principais telas, recursos necessários e um esboço de validação inicial.  
Usar tom educativo e linguagem acessível, em português.
```

Depois de preencher o modelo, use o Copilot Web para revisar e melhorar o seu prompt antes de ir ao Lovable. A ideia é lapidar o texto até que ele fique claro, direto e reflita exatamente a sua intenção.

> [!TIP]
> Pense no PRD/Prompt como “o briefing que a IA precisa para entender sua vibe”. Portanto, quanto mais claro e intencional for o texto, mais próximas do ideal serão as respostas da IA.

### 2. Explorando o Lovable na Prática

Com seu PRD pronto e revisado, é hora de colocar a IA em ação. Abra o Lovable, cole seu prompt completo e peça o plano inicial do MVP do seu aplicativo. Como o plano gratuito limita você a 5 interações por dia, seja estratégico:
- Faça perguntas diretas e construtivas, como “crie o fluxo de telas com base nas funcionalidades listadas” ou “gere uma versão resumida do plano de MVP”;
- Priorize clareza nas instruções para aproveitar ao máximo cada resposta;

Durante essa etapa, você pode orientar a IA para três entregas principais:
1. Agente Financeiro: defina o comportamento e o tom de voz de um consultor financeiro pessoal, alinhado ao público e objetivo do app.
2. Fluxo de Telas: peça à IA para gerar o fluxo conceitual de telas com base nas funcionalidades descritas no PRD, simulando a interação por conversa.
3. Plano de MVP: solicite um resumo das 5 funcionalidades principais, dos recursos necessários e um plano de validação inicial (como medir se o app cumpre seu propósito).

> [!TIP]
> Se preferir, você pode fazer tudo com o **Copilot**. O importante é exercitar a habilidade de transformar intenções em instruções claras e testar os limites da IA como parceira criativa.

### 3. Entregando o Desafio na DIO

Finalize seu projeto criando um **repositório no GitHub** (pode ser um **fork** deste).  
No README do seu repositório, inclua:

- Seu **prompt final** (PRD);  
- Prints ou pequenos vídeos das interações com a IA;  
- Um resumo do que o seu **App de Finanças Pessoais** faz;  
- Uma breve **reflexão sobre o processo**:
  - O que funcionou bem?  
  - O que não funcionou como o esperado?  
  - O que aprendeu sobre conversar com IAs?

> [!TIP]
> Publique seu repositório e compartilhe o link na plataforma da DIO! Sua entrega é a prova de que você domina o raciocínio de Vibe Coding, mesmo sem escrever uma única linha de código.

## 💬 Conclusão

Vibe Coding é sobre clareza, curiosidade e criatividade, não sobre perfeição técnica. O verdadeiro objetivo aqui é aprender a pensar junto com a IA, transformando ideias em conceitos reais e enxergando a tecnologia como uma extensão do seu raciocínio criativo. Cada interação é um experimento, quanto mais clara for sua intenção, mais surpreendente será o resultado.
