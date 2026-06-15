# Verificação de Perguntas — Quiz Caldeira

## Status por etapa

| Etapa | Arquivo | Total | Fáceis | Médias | Difíceis | Status |
|---|---|---|---|---|---|---|
| 2 | perguntas-etapa-2.json | 100 | 40 | 40 | 20 | ✅ OK |
| 3 | perguntas-etapa-3.json | 100 | 40 | 40 | 20 | ✅ OK |
| 4 | perguntas-etapa-4.json | 20 | 8 | 8 | 4 | ✅ OK |
| 5 | perguntas-etapa-5.json | 20 | 8 | 8 | 4 | ✅ OK |
| 6 | perguntas-etapa-6.json | 20 | 8 | 8 | 4 | ✅ OK |

**Regras verificadas em todos os arquivos:**
- `correta` entre 0 e 3 ✅
- Exatamente 4 alternativas por pergunta ✅
- Dificuldades: `facil`, `medio` ou `dificil` ✅
- Distribuição mínima de pool: 4F + 4M + 2D por etapa ✅

---

## Etapa 2 — Pensamento Computacional (100 perguntas)

Cursos cobertos: `comecando-programacao` (25), `inteligencia-emocional` (25), `aprender-a-aprender` (25), `pensamento-computacional` (25).

> Arquivo bem formado. 100 perguntas, 40F/40M/20D. Nenhum problema encontrado.

---

## Etapa 3 — Git, Python com Dados e Python para Dados (100 perguntas)

Cursos cobertos: `python-com-dados` (50), `python-para-dados` (50).

> Arquivo bem formado. 100 perguntas, 40F/40M/20D. Nenhum problema encontrado.

---

## Etapa 4 — Python AI (20 perguntas)

### Fáceis (8)

**1.** Uma desenvolvedora precisa chamar a API da OpenAI a partir de um script Python para gerar textos automaticamente. Qual biblioteca oficial ela deve instalar?
- A) pip install openai ← **CORRETA**
- B) pip install gpt4
- C) pip install chatgpt
- D) pip install langchain

> A biblioteca oficial da OpenAI para Python é `openai`. Langchain é um framework de orquestração, não o cliente oficial.

---

**2.** Um analista quer usar o modelo GPT-4o da OpenAI e precisa autenticar sua aplicação. Onde deve armazenar a chave de API com segurança?
- A) Diretamente no código-fonte
- B) Em um arquivo .env fora do repositório ← **CORRETA**
- C) Em um comentário no topo do script
- D) No README do projeto

> Chaves de API nunca devem estar no código ou no README. O padrão seguro é usar variáveis de ambiente em um arquivo .env que está no .gitignore.

---

**3.** No contexto de modelos de linguagem como o GPT, o que é um 'token'?
- A) Uma senha de autenticação da API
- B) Uma unidade de texto processada pelo modelo (parte de palavra, palavra ou pontuação) ← **CORRETA**
- C) Um arquivo de configuração do modelo
- D) Um tipo especial de variável Python

> Tokens são as unidades mínimas de texto que um LLM processa. O custo das APIs é calculado por token consumido.

---

**4.** Um estudante está configurando seu primeiro prompt para a API OpenAI e precisa entender os papéis das mensagens. O que representa o role 'system'?
- A) A resposta do modelo
- B) A pergunta do usuário final
- C) Instruções de comportamento e personalidade que guiam o modelo ← **CORRETA**
- D) O log de erros da API

> O role 'system' define o comportamento, tom e restrições do assistente. O role 'user' é a mensagem do usuário, e 'assistant' é a resposta do modelo.

---

**5.** Uma equipe quer controlar o nível de criatividade das respostas de um LLM. Qual parâmetro da API OpenAI controla a aleatoriedade das respostas?
- A) max_tokens
- B) frequency_penalty
- C) temperature ← **CORRETA**
- D) top_p

> Temperature controla a aleatoriedade: 0 = determinístico e focado, 1 = mais variado e criativo.

---

**6.** Uma desenvolvedora chama a API OpenAI e precisa limitar o tamanho da resposta gerada para economizar créditos. Qual parâmetro ela deve usar?
- A) max_length
- B) token_limit
- C) max_tokens ← **CORRETA**
- D) response_size

> max_tokens define o número máximo de tokens na resposta gerada.

---

**7.** Um time de dados quer usar IA para classificar e-mails automaticamente. Qual das alternativas descreve corretamente o conceito de 'prompt engineering'?
- A) Instalar e configurar modelos de IA localmente
- B) Criar e otimizar instruções de texto para obter melhores respostas de um LLM ← **CORRETA**
- C) Treinar um modelo do zero com dados próprios
- D) Converter código Python em prompts de IA

> Prompt engineering é a prática de elaborar e refinar instruções (prompts) para extrair respostas mais úteis, precisas e consistentes de modelos de linguagem.

---

**8.** Uma analista usa a API OpenAI e percebe que o modelo às vezes 'inventa' informações que não existem. Como esse fenômeno é chamado?
- A) Overfitting
- B) Hallucination (alucinação) ← **CORRETA**
- C) Tokenization error
- D) Context overflow

> Hallucination é quando um LLM gera informações falsas mas apresentadas com confiança. Acontece porque o modelo prediz tokens plausíveis, não verifica fatos.

---

### Médias (8)

**9.** Um chatbot precisa manter o contexto de uma conversa de 10 turnos ao chamar a API OpenAI. Como o histórico deve ser estruturado na chamada?
- A) Enviar apenas a última mensagem do usuário
- B) Concatenar todas as mensagens em uma string única no campo 'system'
- C) Passar uma lista de objetos com role e content no campo 'messages' ← **CORRETA**
- D) Usar o parâmetro 'history' da API

> A API OpenAI é stateless — cada chamada é independente. Para manter contexto, você passa toda a lista de mensagens anteriores no parâmetro 'messages'.

---

**10.** Uma empresa quer que seu chatbot responda perguntas usando apenas documentos internos, sem inventar informações. Qual arquitetura é mais adequada?
- A) Fine-tuning do modelo com os documentos
- B) RAG — Retrieval-Augmented Generation ← **CORRETA**
- C) Aumentar o max_tokens da requisição
- D) Usar temperature=0 em qualquer modelo

> RAG combina busca semântica (encontra trechos relevantes dos documentos) com geração de texto (o LLM responde baseado nesses trechos). Evita alucinações ao fornecer contexto factual.

---

**11.** Uma desenvolvedora precisa que seu script Python leia a chave OPENAI_API_KEY do arquivo .env sem expô-la no código. Qual biblioteca e função fazem isso?
- A) import secrets; secrets.load('.env')
- B) from dotenv import load_dotenv; load_dotenv() ← **CORRETA**
- C) import os; os.read('.env')
- D) import config; config.load_env()

> A biblioteca `python-dotenv` com `load_dotenv()` carrega variáveis do .env para o ambiente. Depois, use `os.getenv('OPENAI_API_KEY')` para acessar o valor.

---

**12.** Um analista quer usar embeddings para buscar documentos similares. O que é um embedding no contexto de IA?
- A) Um arquivo comprimido de dados de treino
- B) Uma representação numérica (vetor) do significado semântico de um texto ← **CORRETA**
- C) O processo de tokenizar texto antes de enviar ao modelo
- D) Uma técnica para reduzir o custo da API

> Embeddings são vetores de números gerados por modelos de IA que capturam o significado semântico do texto. Textos com significados similares têm vetores próximos no espaço vetorial.

---

**13.** Uma equipe quer que o modelo resolva problemas matemáticos complexos de forma mais confiável. Qual técnica de prompting os ajuda a conseguir isso?
- A) Zero-shot prompting
- B) Chain-of-thought prompting (pedir que o modelo 'pense passo a passo') ← **CORRETA**
- C) Aumentar o temperature para 1.0
- D) Usar o role 'system' vazio

> Chain-of-thought prompting incentiva o modelo a decompor o raciocínio em etapas intermediárias antes da resposta final, melhorando muito o desempenho em problemas lógicos e matemáticos.

---

**14.** Um desenvolvedor quer que o modelo siga um formato específico de resposta (JSON, lista numerada etc.). Qual abordagem é mais eficaz?
- A) Definir o formato apenas no role 'user'
- B) Incluir um exemplo do formato esperado no prompt (few-shot) e/ou usar response_format ← **CORRETA**
- C) Usar max_tokens muito baixo para forçar respostas curtas
- D) Chamar a API várias vezes até o formato aparecer

> Few-shot examples e o parâmetro response_format (para JSON mode) são as formas mais confiáveis de controlar o formato da saída.

---

**15.** Uma startup quer reduzir os custos de API evitando reprocessar partes fixas do contexto (como um manual grande) em cada chamada. Qual recurso a API Anthropic/OpenAI oferece para isso?
- A) Compression API
- B) Prompt caching — armazena tokens de prefixo fixos entre chamadas ← **CORRETA**
- C) Token reuse via session_id
- D) Batch processing com desconto automático

> Prompt caching armazena tokens de prefixo fixos entre chamadas, reduzindo custo e latência quando o início do prompt não muda.

---

**16.** Um analista percebe que seu chatbot perde o contexto após muitas mensagens porque a conversa ultrapassa o limite de tokens do modelo. Qual estratégia é mais comum para resolver isso?
- A) Reiniciar a conversa a cada 5 mensagens
- B) Resumir automaticamente mensagens antigas com um LLM antes de anexar ao contexto ← **CORRETA**
- C) Aumentar o max_tokens da resposta
- D) Remover o role 'system' para liberar espaço

> Quando o histórico excede o context window, a estratégia padrão é criar um resumo das mensagens mais antigas usando o próprio LLM e substituí-las pelo resumo.

---

### Difíceis (4)

**17.** Em uma pipeline RAG, um sistema busca os 5 trechos mais similares e os injeta no prompt. O desenvolvedor percebe que respostas pioram quando múltiplos trechos contradizem um ao outro. Qual é a abordagem mais robusta?
- A) Aumentar o número de trechos para 20
- B) Implementar um passo de re-ranking que avalia relevância e consistência antes de injetar no contexto ← **CORRETA**
- C) Diminuir a temperature para 0
- D) Remover todos os trechos e confiar apenas no modelo

> Re-ranking é um passo intermediário que avalia a qualidade e relevância de cada trecho recuperado antes de injetar no contexto. Elimina ruído e contradições.

---

**18.** Um time precisa que um LLM execute ações reais (buscar na web, ler arquivos, chamar APIs) com base em decisões autônomas. Qual padrão arquitetural permite isso?
- A) Pipeline de embeddings
- B) Agente com tool use (function calling) — o modelo decide quando e quais ferramentas chamar ← **CORRETA**
- C) Batch processing com CSV
- D) Fine-tuning com dados de ações anteriores

> Agentes com tool use permitem que o LLM declare que quer chamar uma função, o código executa e retorna o resultado, e o modelo continua o raciocínio.

---

**19.** Uma desenvolvedora compara busca por palavras-chave (BM25) vs busca semântica por embeddings. Em qual situação o sistema com embeddings tende a performar melhor?
- A) Quando a query usa as mesmas palavras exatas do documento
- B) Quando o usuário usa sinônimos, paráfrases ou conceitos relacionados ao invés das palavras exatas ← **CORRETA**
- C) Quando os documentos são muito curtos (menos de 50 palavras)
- D) Quando a base de dados tem menos de 100 documentos

> Embeddings capturam significado semântico — 'cão' e 'cachorro' ficam próximos no espaço vetorial. BM25 falha com sinônimos; embeddings ganham quando há variação de vocabulário.

---

**20.** Um time implementa um sistema multi-agente onde um agente 'planejador' divide tarefas para agentes 'executores' especializados. Ao projetar a comunicação entre eles, qual problema deve ser explicitamente tratado?
- A) Escolha da linguagem de programação dos agentes
- B) Loops infinitos — quando agentes ficam chamando uns aos outros sem convergir para uma resposta ← **CORRETA**
- C) Número máximo de usuários simultâneos
- D) Tamanho mínimo dos embeddings

> Sistemas multi-agente podem criar loops onde agentes se chamam mutuamente sem convergir. É necessário implementar limites de iteração ou condições de parada explícitas.

---

## Etapa 5 — Trabalhando com Dados e Data Storytelling (20 perguntas)

### Fáceis (8)

**1.** Uma analista de dados precisa criar um gráfico de barras simples a partir de um DataFrame pandas para apresentar em reunião. Qual biblioteca Python é a mais usada para visualizações rápidas?
- A) seaborn
- B) matplotlib ← **CORRETA**
- C) plotly
- D) bokeh

> Matplotlib é a biblioteca base para visualização em Python e integra diretamente com pandas via df.plot().

---

**2.** Uma cientista de dados quer criar um banco de dados relacional local para armazenar resultados de análises sem precisar de um servidor. Qual banco de dados é ideal para isso?
- A) MySQL
- B) PostgreSQL
- C) SQLite ← **CORRETA**
- D) Oracle

> SQLite é um banco de dados relacional que armazena tudo em um único arquivo .db, sem necessidade de servidor. É integrado ao Python via biblioteca padrão sqlite3.

---

**3.** Um analista precisa criar uma tabela 'vendas' no SQLite com Python. Qual comando SQL é usado para isso?
- A) INSERT TABLE vendas
- B) MAKE TABLE vendas
- C) CREATE TABLE vendas ← **CORRETA**
- D) NEW TABLE vendas

> CREATE TABLE é o comando DDL padrão em SQL para criar uma nova tabela. INSERT é para adicionar linhas, não criar estrutura.

---

**4.** Uma apresentadora precisa mostrar dados de vendas por região de forma que a audiência entenda a tendência em segundos. Isso é um exemplo de qual conceito?
- A) Data mining
- B) Data storytelling ← **CORRETA**
- C) Feature engineering
- D) Data warehousing

> Data storytelling é a arte de comunicar insights de dados usando narrativa, visualizações e contexto para que qualquer público entenda a mensagem rapidamente.

---

**5.** Um time quer buscar todas as linhas de uma tabela 'clientes' no SQLite usando Python. Qual método do cursor retorna todas as linhas do resultado?
- A) cursor.getall()
- B) cursor.fetchall() ← **CORRETA**
- C) cursor.readall()
- D) cursor.selectall()

> fetchall() retorna uma lista com todas as linhas do resultado de uma query executada com cursor.execute().

---

**6.** Uma analista criou um dashboard com 10 gráficos complexos para um relatório executivo. Qual é o principal erro de data storytelling nessa situação?
- A) Usar cores demais
- B) Excesso de informação — dificulta a identificação da mensagem principal ← **CORRETA**
- C) Não usar gráfico de pizza
- D) Falta de dados históricos

> Data storytelling eficaz foca em uma mensagem clara por vez. Excesso de gráficos dispersa a atenção e dificulta que o público absorva o insight mais importante.

---

**7.** Um desenvolvedor Python quer conectar ao banco SQLite 'dados.db' na pasta atual. Qual código faz isso corretamente?
- A) import sqlite3; db = sqlite3.open('dados.db')
- B) import sqlite3; conn = sqlite3.connect('dados.db') ← **CORRETA**
- C) import sql; conn = sql.connect('dados.db')
- D) import sqlite; conn = sqlite.database('dados.db')

> sqlite3.connect('arquivo.db') abre (ou cria) um banco SQLite. O módulo se chama sqlite3 e é da biblioteca padrão do Python.

---

**8.** Para comparar a participação de cada categoria no total de vendas, qual tipo de gráfico é mais indicado?
- A) Gráfico de linha
- B) Histograma
- C) Gráfico de pizza ou barras empilhadas ← **CORRETA**
- D) Scatter plot

> Gráfico de pizza mostra proporções de partes em relação ao todo. Barras empilhadas são preferidas quando há muitas categorias ou comparação entre períodos.

---

### Médias (8)

**9.** Uma analista carregou dados de vendas no pandas e quer criar uma pivot table mostrando total de vendas por mês e região. Qual método ela deve usar?
- A) df.groupby(['mes','regiao']).pivot()
- B) df.pivot_table(values='vendas', index='mes', columns='regiao', aggfunc='sum') ← **CORRETA**
- C) df.melt(id_vars=['mes','regiao'])
- D) df.stack(['mes','regiao'])

> pivot_table() cria tabelas dinâmicas: values define o campo a agregar, index e columns definem as dimensões, e aggfunc define a operação.

---

**10.** Ao fazer JOIN entre duas tabelas SQLite em Python, um desenvolvedor obtém duplicatas inesperadas. Qual é a causa mais provável?
- A) Erro na conexão com o banco
- B) Múltiplas linhas na tabela direita correspondendo a cada linha da tabela esquerda (relação 1:N não tratada) ← **CORRETA**
- C) Uso de fetchall() em vez de fetchone()
- D) Falta de commit() após a query SELECT

> JOINs em relações 1:N multiplicam as linhas. Use agregação (GROUP BY + SUM) ou filtre antes do JOIN para evitar duplicatas.

---

**11.** Uma cientista de dados quer saber se há correlação entre horas de estudo e nota dos alunos. Qual visualização e método são mais adequados?
- A) Gráfico de pizza + moda
- B) Scatter plot + df.corr() para calcular o coeficiente de correlação ← **CORRETA**
- C) Histograma + média
- D) Gráfico de linha + contagem

> Scatter plot visualiza a relação entre duas variáveis contínuas. df.corr() calcula o coeficiente de correlação de Pearson (-1 a 1).

---

**12.** Um analista precisa inserir 1000 linhas em uma tabela SQLite eficientemente a partir de uma lista Python. Qual método é mais performático?
- A) Chamar cursor.execute() 1000 vezes em loop
- B) cursor.executemany() com a lista de tuplas ← **CORRETA**
- C) Criar um arquivo CSV e importar manualmente
- D) Usar INSERT INTO com uma string concatenada para cada linha

> executemany() é otimizado para inserções em lote — processa múltiplas linhas em uma única transação. É muito mais rápido e mais seguro (evita SQL injection).

---

**13.** Numa apresentação de data storytelling, qual é a diferença entre 'insight' e 'dado'?
- A) Dado e insight são sinônimos em análise de dados
- B) Dado é o fato bruto; insight é o significado e implicação do dado para uma decisão ← **CORRETA**
- C) Insight é um tipo de gráfico avançado
- D) Dado é sempre numérico; insight sempre textual

> Dado é o fato bruto (ex: 'vendas caíram 15% em março'). Insight é a interpretação com contexto e implicação (ex: 'a queda coincide com o lançamento do concorrente').

---

**14.** Uma desenvolvedora quer que mudanças em um DataFrame pandas sejam salvas permanentemente em um banco SQLite. Qual método pandas faz isso diretamente?
- A) df.save('banco.db', 'tabela')
- B) df.to_sql('tabela', conn, if_exists='replace', index=False) ← **CORRETA**
- C) df.export(conn, format='sqlite')
- D) df.commit(conn, 'tabela')

> to_sql() salva um DataFrame diretamente em uma tabela SQL. if_exists='replace' recria a tabela; 'append' adiciona linhas sem recriar.

---

**15.** Um analista precisa encontrar os 3 produtos mais vendidos por categoria usando apenas SQL no SQLite. Qual cláusula é necessária além de GROUP BY?
- A) HAVING
- B) ORDER BY + LIMIT ← **CORRETA**
- C) DISTINCT
- D) UNION

> ORDER BY + LIMIT é a combinação para obter os N maiores. GROUP BY agrupa, ORDER BY DESC ordena do maior pro menor, e LIMIT 3 retorna só os 3 primeiros.

---

**16.** Uma apresentação de dados mostra um gráfico de linha com 15 anos de dados de vendas. A linha sobe muito no último mês. Qual erro de storytelling pode distorcer a percepção do público?
- A) Usar linhas em vez de barras
- B) Eixo Y que não começa em zero, exagerando visualmente a variação recente ← **CORRETA**
- C) Incluir mais de 10 anos de dados
- D) Usar cores para diferenciar linhas

> Truncar o eixo Y amplifica visualmente variações que são pequenas em termos absolutos. Em gráficos de barras isso é particularmente enganoso.

---

### Difíceis (4)

**17.** Uma analista usa pandas para ler uma tabela SQLite com 2 milhões de linhas, mas o processo fica lento e consome muita memória. Qual é a solução mais eficiente?
- A) Aumentar a RAM do computador
- B) Ler os dados em chunks com chunksize e processar incrementalmente, ou fazer a agregação direto no SQL antes de carregar ← **CORRETA**
- C) Converter o arquivo .db para CSV antes de usar pandas
- D) Usar df.sample(10000) para trabalhar com amostra

> Processar no banco SQL (agregações, filtros, GROUP BY) antes de carregar reduz drasticamente os dados transferidos. Quando inevitável ler tudo, pd.read_sql com chunksize processa em lotes.

---

**18.** Num banco SQLite com tabela 'pedidos' (10M linhas), a query `SELECT * FROM pedidos WHERE cliente_id = 123` está lenta. Qual é a solução correta?
- A) Converter a tabela para CSV e filtrar com pandas
- B) Criar um índice: CREATE INDEX idx_cliente ON pedidos(cliente_id) ← **CORRETA**
- C) Usar SELECT TOP 100 para limitar resultados
- D) Aumentar o LIMIT da query

> Índices permitem que o SQLite localize linhas sem varrer a tabela inteira. Um índice em cliente_id reduz a busca de O(n) para O(log n).

---

**19.** Uma cientista de dados detecta que um gráfico de linha mostrando crescimento de usuários está enganoso porque o eixo X não é linear no tempo (meses irregulares). O que ela deve fazer?
- A) Trocar para gráfico de barras
- B) Garantir que o eixo X represente tempo real (datetime), não apenas índices sequenciais, para preservar a proporção entre períodos ← **CORRETA**
- C) Remover o eixo X completamente
- D) Adicionar mais variáveis ao gráfico

> Quando o eixo X representa tempo, gaps irregulares devem ser refletidos geometricamente. Usar índices sequenciais distorce a taxa de variação e engana sobre velocidade de crescimento.

---

**20.** Uma analista precisa combinar dados de vendas do SQLite com dados de clientes de uma API REST em um único DataFrame para análise. Qual é o fluxo correto?
- A) Importar o CSV da API direto para o SQLite e fazer JOIN lá
- B) Chamar a API, normalizar a resposta JSON em DataFrame com pd.json_normalize(), e depois usar pd.merge() com o DataFrame do SQLite ← **CORRETA**
- C) Converter o SQLite para JSON e comparar manualmente
- D) Usar apenas SQL para todo o processo

> pd.json_normalize() planifica JSON aninhado em colunas tabulares. Depois pd.merge() une os DataFrames pela chave em comum. É o padrão para combinar fontes heterogêneas.

---

## Etapa 6 — Scrum e Redes e Protocolos (20 perguntas)

### Fáceis (8)

**1.** Uma equipe de desenvolvimento adotou Scrum para gerenciar um projeto de software. O que é uma 'Sprint' no Scrum?
- A) Uma reunião diária de 15 minutos
- B) Um período fixo de trabalho (geralmente 1–4 semanas) no qual o time entrega um incremento do produto ← **CORRETA**
- C) O documento que lista todos os requisitos do projeto
- D) Uma ferramenta para rastrear bugs

> Sprint é o timebox fixo (1–4 semanas) onde o time seleciona itens do Product Backlog e entrega um incremento funcional do produto ao final.

---

**2.** Num contexto de redes de computadores, o que é um endereço IP?
- A) O nome do computador na rede
- B) Um identificador numérico único que identifica um dispositivo em uma rede ← **CORRETA**
- C) A senha de acesso ao roteador
- D) O protocolo usado para enviar e-mails

> IP (Internet Protocol) é o identificador numérico de cada dispositivo na rede. IPv4 tem formato x.x.x.x e IPv6 usa 128 bits para suportar mais endereços.

---

**3.** Durante uma Sprint, a equipe de desenvolvimento tem uma reunião curta todos os dias. Como ela é chamada no Scrum?
- A) Sprint Review
- B) Sprint Planning
- C) Daily Scrum (ou Daily Stand-up) ← **CORRETA**
- D) Retrospectiva

> O Daily Scrum é uma reunião diária de no máximo 15 minutos onde o time sincroniza o trabalho e identifica impedimentos.

---

**4.** Qual protocolo garante a entrega confiável de dados entre computadores, retransmitindo pacotes perdidos?
- A) UDP
- B) IP
- C) TCP ← **CORRETA**
- D) HTTP

> TCP (Transmission Control Protocol) estabelece conexão, garante ordem dos pacotes e retransmite os perdidos. UDP é mais rápido mas sem garantia.

---

**5.** No Scrum, quem é responsável por maximizar o valor do produto e gerenciar o Product Backlog?
- A) Scrum Master
- B) Dev Team
- C) Product Owner ← **CORRETA**
- D) Stakeholder

> O Product Owner (PO) define as prioridades do Product Backlog e é responsável por maximizar o valor entregue ao negócio.

---

**6.** Uma desenvolvedora acessa uma API REST e recebe o status HTTP 404. O que isso significa?
- A) A requisição foi bem-sucedida
- B) O servidor teve um erro interno
- C) O recurso solicitado não foi encontrado ← **CORRETA**
- D) A autenticação falhou

> HTTP 404 (Not Found) significa que o servidor não encontrou o recurso na URL solicitada. 200=sucesso, 401=não autenticado, 403=sem permissão, 500=erro interno.

---

**7.** O que é o Product Backlog no Scrum?
- A) A lista de bugs do sistema
- B) A lista priorizada de tudo que o produto precisa ter, mantida pelo Product Owner ← **CORRETA**
- C) O relatório de horas trabalhadas pelo time
- D) O cronograma de Sprints do projeto

> O Product Backlog é a lista ordenada por valor de todos os itens (features, bugs, melhorias) que o produto precisa.

---

**8.** Qual a diferença entre HTTP e HTTPS?
- A) HTTPS é mais lento e deve ser evitado
- B) HTTPS adiciona uma camada de criptografia SSL/TLS, tornando a comunicação segura ← **CORRETA**
- C) HTTP é exclusivo para APIs, HTTPS para sites
- D) Não há diferença prática entre os dois

> HTTPS usa TLS para criptografar os dados em trânsito, protegendo contra interceptação. Hoje é o padrão obrigatório.

---

### Médias (8)

**9.** Uma equipe Scrum termina a Sprint mas o cliente pede mudanças em itens que estavam 'prontos'. O Scrum Master explica que o cliente pode dar esse feedback na próxima cerimônia. Qual é ela?
- A) Daily Scrum
- B) Sprint Planning
- C) Sprint Review ← **CORRETA**
- D) Sprint Retrospective

> A Sprint Review é a cerimônia onde o time demonstra o incremento para os stakeholders e coleta feedback. Mudanças vão para o Product Backlog.

---

**10.** Um desenvolvedor precisa fazer uma requisição GET autenticada a uma API REST em Python. Qual biblioteca é padrão para isso e como passar o token?
- A) import urllib; urllib.request.urlopen(url, token=token)
- B) import requests; requests.get(url, headers={'Authorization': 'Bearer TOKEN'}) ← **CORRETA**
- C) import http; http.get(url, auth=token)
- D) import curl; curl.get(url, bearer=TOKEN)

> A biblioteca `requests` é o padrão Python para HTTP. Tokens Bearer são passados no header Authorization. Bearer é o esquema mais comum em APIs REST modernas (OAuth 2.0).

---

**11.** A equipe Scrum completou a Sprint Review, mas percebe que vários processos internos precisam melhorar. Qual cerimônia é dedicada a isso?
- A) Daily Scrum
- B) Sprint Retrospective ← **CORRETA**
- C) Sprint Planning
- D) Product Backlog Refinement

> A Sprint Retrospective é a cerimônia onde o time inspeciona seu próprio processo (o 'como') e define melhorias concretas para a próxima Sprint.

---

**12.** Um analista recebe uma resposta JSON de uma API REST com status 200 mas os dados parecem inconsistentes. Qual é o primeiro passo de investigação?
- A) Reiniciar o servidor
- B) Verificar o corpo da resposta (response.json()) e comparar com a documentação da API ← **CORRETA**
- C) Aumentar o timeout da requisição
- D) Trocar o método de GET para POST

> Status 200 indica sucesso na requisição, mas o conteúdo pode estar errado. response.json() inspeciona o corpo retornado.

---

**13.** No contexto de redes, o que é DNS?
- A) Um protocolo para enviar arquivos pela rede
- B) O sistema que traduz nomes de domínio (como google.com) em endereços IP ← **CORRETA**
- C) O protocolo de criptografia usado no HTTPS
- D) A velocidade máxima de transferência de dados

> DNS (Domain Name System) é o 'catálogo telefônico' da internet — traduz nomes legíveis para endereços IP que os computadores entendem.

---

**14.** Uma equipe Scrum usa Story Points para estimar User Stories. O que Story Points medem?
- A) Horas exatas necessárias para implementar a feature
- B) Complexidade relativa e esforço da tarefa, não tempo absoluto ← **CORRETA**
- C) O número de linhas de código que serão escritas
- D) O custo em reais de cada feature

> Story Points representam complexidade, incerteza e esforço relativo — não horas. Uma story de 8 pontos é mais complexa que uma de 4, mas não necessariamente leva o dobro do tempo.

---

**15.** Um time faz requisições a uma API externa e percebe que às vezes recebe erro 429. O que deve fazer?
- A) Ignorar o erro e tentar novamente imediatamente
- B) Implementar retry com exponential backoff — esperar intervalos crescentes antes de tentar novamente ← **CORRETA**
- C) Mudar o endpoint da API
- D) Enviar todas as requisições simultaneamente para compensar

> HTTP 429 (Too Many Requests) significa que a API está limitando sua taxa de chamadas. Exponential backoff (1s, 2s, 4s...) é o padrão para respeitar o limite.

---

**16.** Num processo Scrum, o que significa 'Definition of Done' (DoD)?
- A) O prazo final do projeto
- B) Critérios compartilhados que definem quando um item do backlog está realmente concluído e pronto para entrega ← **CORRETA**
- C) A lista de bugs aceitos pelo cliente
- D) O documento de requisitos do produto

> A Definition of Done é um acordo formal da equipe sobre o que é necessário para considerar um item 'pronto' (ex: código revisado, testes passando, documentação atualizada).

---

### Difíceis (4)

**17.** Um time Scrum tem 6 membros e está na 3ª Sprint. O velocity das 2 Sprints anteriores foi 32 e 28 pontos. O Product Backlog tem 150 pontos. Como estimar quantas Sprints faltam?
- A) 150 ÷ 6 membros = 25 Sprints
- B) Usar o velocity médio: (32+28)÷2 = 30 pts/Sprint → 150÷30 = 5 Sprints restantes ← **CORRETA**
- C) Impossível estimar sem um Gantt chart
- D) 150 ÷ 28 (último velocity) = 5,4 → arredondar para 6 sempre

> Velocity médio das últimas Sprints é o estimador mais confiável. Com média 30 pts/Sprint: 150÷30 = 5 Sprints. Usar apenas o último ignora variabilidade natural.

---

**18.** Uma requisição HTTPS passa por vários nós de rede antes de chegar ao servidor. Em qual camada do modelo TCP/IP a criptografia TLS opera?
- A) Camada de Rede (IP)
- B) Camada de Transporte (TCP) — antes do payload HTTP ser enviado
- C) Entre a camada de Aplicação (HTTP) e a de Transporte (TCP) ← **CORRETA**
- D) Camada de Enlace (Ethernet)

> TLS opera entre a camada de Aplicação (HTTP) e a de Transporte (TCP) — por isso HTTPS = HTTP sobre TLS sobre TCP.

---

**19.** Uma empresa usa uma API REST interna com autenticação OAuth 2.0. O access token expirou durante uma operação longa. Qual mecanismo evita que o usuário precise fazer login novamente?
- A) Aumentar o tempo de expiração do access token para 30 dias
- B) Usar o refresh token para obter um novo access token sem interação do usuário ← **CORRETA**
- C) Armazenar a senha do usuário e refazer o login automaticamente
- D) Desabilitar a expiração de tokens na configuração da API

> OAuth 2.0 usa dois tokens: access token (curta duração) e refresh token (longa duração). Quando o access expira, o cliente usa o refresh token para obter um novo — sem nova senha.

---

**20.** Um time Scrum percebe que itens do Product Backlog adicionados pelo cliente no meio da Sprint estão causando falhas na entrega. Como o Scrum aborda essa situação?
- A) O PO pode adicionar qualquer item a qualquer momento se for urgente
- B) O time deve aceitar toda mudança do cliente para manter o relacionamento
- C) A Sprint é um timebox protegido — novos itens vão para o Backlog da próxima Sprint; só o PO pode cancelar a Sprint inteira em casos extremos ← **CORRETA**
- D) O Scrum Master deve reportar o cliente ao diretor

> A Sprint é um container protegido contra mudanças — isso garante previsibilidade e foco. Itens novos entram no Backlog e são priorizados para a próxima Sprint.

---

## Comandos para carregar no banco

```bash
# Etapas 4, 5 e 6 (se ainda não carregadas)
node seed/load-perguntas.mjs seed/perguntas-etapa-4.json 4
node seed/load-perguntas.mjs seed/perguntas-etapa-5.json 5
node seed/load-perguntas.mjs seed/perguntas-etapa-6.json 6

# SQL de correção das etapas (se ainda não rodado)
# → Rodar seed/fix-etapas.sql no SQL Editor do Supabase
```
