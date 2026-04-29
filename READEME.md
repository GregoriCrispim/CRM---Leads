# CRM Lite - Sistema de Triagem de Leads (TechBrabo)

Um microprojeto Full Stack desenvolvido como prova de conceito para integração entre interfaces web modernas, APIs em Python e automação de fluxos. O sistema simula a entrada de novos clientes (leads) e o roteamento desses dados para motores de análise.

## Tecnologias Utilizadas

* **Frontend:** React (via Vite)
* **Backend:** Python 3 com FastAPI (alta performance e documentação automática)
* **Banco de Dados:** SQLite (com ORM SQLAlchemy para gestão de modelos)
* **Automação:** Integração com N8N via Webhooks (disparo assíncrono)
* **Infraestrutura:** Docker e Docker Compose (para orquestração do ecossistema)

---

## Estrutura do Projeto

O repositório é um monorepo contendo tanto o frontend quanto o backend:

```text
techbrabo-crm/
│
├── frontend/              # Aplicação React
│   ├── src/               # Código-fonte (App.jsx, main.jsx)
│   ├── package.json       # Dependências do Node.js
│   └── Dockerfile         # Receita de infraestrutura do Front
│
├── main.py                # Core do Backend (Rotas e Regras de Negócio)
├── requirements.txt       # Dependências do Python
├── leads.db               # Banco de dados local (gerado automaticamente)
├── Dockerfile             # Receita de infraestrutura do Back
└── docker-compose.yml     # Orquestrador dos serviços

---

## Como Executar o Projeto

### Opção 1: Com Docker Compose (Recomendado)

Este método inicia todos os serviços (Backend, Frontend e N8N) em containers isolados.

#### Pré-requisitos
- Docker e Docker Compose instalados
- Porta 8000 disponível (Backend)
- Porta 5173 disponível (Frontend)
- Porta 5678 disponível (N8N)

#### Passos
1. **Clone o repositório:**
```bash
git clone https://github.com/GregoriCrispim/CRM---Leads.git
cd techbrabo-crm
```

2. **Inicie todos os serviços:**
```bash
docker-compose up --build
```

3. **Acesse os serviços:**
- **Frontend:** http://localhost:5173
- **Backend (Swagger Docs):** http://localhost:8000/docs
- **N8N:** http://localhost:5678

#### Parar os serviços
```bash
docker-compose down
```

---

### Opção 2: Execução Local (Serviços Isolados)

Este método instala as dependências localmente e executa cada serviço separadamente.

#### Pré-requisitos
- Python 3.10+
- Node.js 18+ e npm
- Portas 8000 e 5173 disponíveis

#### A. Configurar e rodar o Backend

1. **Instale as dependências do Python:**
```bash
pip install -r requirements.txt
```

2. **Execute o servidor FastAPI:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

3. **Verifique se está funcionando:**
```bash
# Em outro terminal, teste a API
curl http://localhost:8000/docs
```

O backend estará disponível em: **http://localhost:8000**

#### B. Configurar e rodar o Frontend

1. **Acesse o diretório do frontend:**
```bash
cd frontend
```

2. **Instale as dependências do Node.js:**
```bash
npm install
```

3. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse o frontend:**
O aplicativo abrirá em: **http://localhost:5173**

#### C. (Opcional) Configurar N8N localmente

Se desejar usar N8N para automação:

1. **Instale N8N globalmente:**
```bash
npm install -g n8n
```

2. **Inicie o N8N:**
```bash
n8n start
```

3. **Acesse o painel de controle:**
N8N estará disponível em: **http://localhost:5678**

4. **Configure o webhook:**
- Crie um novo workflow no N8N
- Adicione um trigger de webhook
- Configure a URL: `http://localhost:5678/webhook-test/lead`

---

## Endpoints da API

### POST /leads
Cria um novo lead no banco de dados e dispara o webhook para N8N.

**Request:**
```json
{
  "nome": "João Silva",
  "email": "joao@example.com"
}
```

**Response:**
```json
{
  "status": "sucesso",
  "lead_id": 1
}
```

---

## Variáveis de Ambiente

No modo Docker, as variáveis estão configuradas no `docker-compose.yml`:

- `N8N_URL`: URL do webhook do N8N (padrão: `http://n8n:5678/webhook-test/lead`)

Para execução local, você pode editar o `main.py` na linha onde `n8n_webhook_url` é definida.

---

## Estrutura do Banco de Dados

### Tabela: leads
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Integer | Identificador único (PK) |
| nome | String | Nome do lead |
| email | String | Email do lead |

---

## Troubleshooting

### Erro: "Port 8000 already in use"
```bash
# Encontre o processo usando a porta
lsof -i :8000
# Mate o processo
kill -9 <PID>
```

### Erro: "ModuleNotFoundError: No module named 'fastapi'"
Certifique-se de ter instalado as dependências:
```bash
pip install -r requirements.txt
```

### Erro: "Cannot find module '@vitejs/plugin-react'"
Instale as dependências do frontend:
```bash
cd frontend
npm install
```

### N8N webhook não recebe requisições
Verifique se o N8N está rodando e se a URL no `main.py` está correta. No modo Docker, use `http://n8n:5678` (nome do serviço) em vez de `localhost`.

---

## Desenvolvimento

### Estrutura de commits
- Commits devem ser descritivos e em português ou inglês
- Exemplo: `feat: adiciona validação de email` ou `fix: corrige erro de conexão`

### Testing
Para rodar testes (se implementados):
```bash
pytest
```

---

## Próximas Melhorias

- [ ] Adicionar autenticação de usuários
- [ ] Implementar mais endpoints de CRUD para leads
- [ ] Melhorar interface do frontend com mais componentes
- [ ] Adicionar testes automatizados
- [ ] Implementar logging centralizado

---

## Contribuindo

1. Crie uma branch para sua feature: `git checkout -b feature/minha-feature`
2. Commit suas mudanças: `git commit -m 'feat: descrição da feature'`
3. Push para a branch: `git push origin feature/minha-feature`
4. Abra um Pull Request

---

## Licença

Este projeto é de código aberto sob a licença MIT.