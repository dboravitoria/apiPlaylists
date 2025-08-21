# 🎶 Playlist API

API simples para gerenciar playlists e músicas, construída com Node.js + Express.

---

## 🚀 Funcionalidades

 - Listar todas as playlists
 - Buscar uma playlist pelo ID
 - Criar novas playlists (com ou sem músicas)
 - Atualizar nome e tags de uma playlist
 - Excluir uma playlist
 - Adicionar músicas em uma playlist
 - Remover músicas de uma playlist

---

### ⚙️ Instalação

 - git clone https://github.com/dboravitoria/apiPlaylists.git
 - cd apiPlaylists
 - npm install
 - crie um .env e rode na porta 8435
 - npm run start

 ---

## 📌 Rotas da API

### ▶️ Playlists

#### GET / → retorna "Hello World" (rota de teste)
#### GET /playlists → lista todas as playlists
#### GET /playlists/:id → retorna uma playlist específica
#### POST /playlists → cria uma nova playlist
```js
//Exemplo de body:
{
  "nome": "Chill Vibes",
  "tags": ["lofi", "study"],
  "musicas": []
}
```
#### PUT /playlists/:id/update → atualiza nome/tags de uma playlist

```js
//Exemplo de body:

{
  "nome": "Workout Mix",
  "tags": ["treino", "energia"]
}
```
#### DELETE /playlists/:id → exclui uma playlist

### 🎵 Músicas

#### POST /playlists/:id/addMusic → adiciona uma música em uma playlist
```js
//Exemplo de body:

{
  "titulo": "Night Owl",
  "ano": 2020,
  "artista": "Galimatias",
  "album": "Renaissance Boy"
}
```
#### DELETE /playlists/:id/delete/:musicId → remove uma música da playlist
---
