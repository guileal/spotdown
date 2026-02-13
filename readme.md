# Spotify Playlist API

Microserviço em Node.js para consultar playlists via API do Spotify.

## Requisitos

- Node.js
- Conta no Spotify for Developers

## Instalação

```bash
npm install
```

## Configuração

1. Renomeie `.your-env` para `.env`.
2. Configure as variáveis:

```
PORT=3000
SPOTIFY_CLIENT_ID=seu_client_id
SPOTIFY_CLIENT_SECRET=seu_client_secret
```

## Execução

```bash
npm run dev
```

## Endpoints

### GET /playlist/:id

Retorna os dados de uma playlist.

**Exemplo**

Playlist:

```
https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
```

ID:

```
37i9dQZF1DXcBWIGoYBM5M
```

Requisição:

```
http://localhost:3000/playlist/37i9dQZF1DXcBWIGoYBM5M
```

---

### GET /download-test/:id

Endpoint auxiliar para testes de download.
