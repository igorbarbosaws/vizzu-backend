# 🎬 vizzu-backend — API da Biblioteca de Filmes

API REST desenvolvida para a Atividade 3 (App Fullstack). Gerencia a entidade
**Filme** com CRUD completo, persistindo os dados no **MongoDB** via Mongoose.

## 🛠️ Tecnologias

Node.js · Express · Mongoose · MongoDB

## 🚀 Como rodar

```bash
npm install
cp .env.example .env   # no Windows: copy .env.example .env
# edite o .env e cole sua MONGO_URI (veja abaixo)
npm start              # ou: npm run dev (reinicia sozinho ao salvar)
```

No terminal devem aparecer `🚀 API rodando...` e `✅ MongoDB conectado`.

A API sobe em `http://localhost:3000`.

## 🗄️ Banco de dados (MongoDB) — escolha uma opção

**Opção A — MongoDB Atlas (nuvem, grátis, recomendado):**
1. Crie conta em [mongodb.com/atlas](https://www.mongodb.com/atlas) → **Create Deployment** (M0 Free)
2. Em **Database Access**: crie um usuário com senha
3. Em **Network Access**: permita seu IP (ou `0.0.0.0/0` pra qualquer lugar)
4. Em **Connect → Drivers → Node.js**: copie a connection string
5. Cole a string no arquivo `.env`, trocando `<db_password>` pela senha e
   colocando o nome do banco antes do `?`:
   ```
   MONGO_URI=mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/biblioteca-filmes?retryWrites=true&w=majority
   ```
   O `.env` está no `.gitignore` — a senha **não** vai para o GitHub.

**Opção B — MongoDB local:**
Instale o MongoDB Community e rode o `mongod`. O servidor conecta
automaticamente em `mongodb://localhost:27017/biblioteca-filmes`.

## 📡 Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/` | Status da API e do banco |
| `GET` | `/filmes` | Lista todos os filmes |
| `GET` | `/filmes/:id` | Busca um filme |
| `POST` | `/filmes` | Cadastra um filme |
| `PUT` | `/filmes/:id` | Edita um filme |
| `DELETE` | `/filmes/:id` | Exclui um filme |

**Corpo esperado no POST/PUT (JSON):**
```json
{
  "titulo": "Interestelar",
  "ano": 2014,
  "genero": "Ficção científica",
  "nota": 9.5,
  "assistido": true
}
```

Teste rápido: abra `http://localhost:3000/filmes` no navegador após cadastrar algo.

## 🔗 Frontend

App React Native (Expo): https://github.com/igorbarbosaws/vizzu-frontend
