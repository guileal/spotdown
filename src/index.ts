import 'dotenv/config' // Garante leitura do .env
import express from 'express'
import type { Request, Response } from 'express'
// Adicione getPlaylistTracks na importação

import { getTrackMetadata, getPlaylistTracks } from './spotifyService.js'
import { downloadTrack } from './downloadService.js'

const app = express()
app.use(express.json())

// --- ROTA 1: Download de Música Única ---
app.get('/download-test/:id', async (req: Request, res: Response) => {
  const { id } = req.params

  if (!id || typeof id !== 'string') {
    return res
      .status(400)
      .json({ error: 'ID da track é obrigatório e deve ser uma string.' })
  }

  try {
    const trackInfo = await getTrackMetadata(id)
    const downloadResult = await downloadTrack(trackInfo.name, trackInfo.artist)

    res.json({
      message: 'Processamento concluído',
      metadata: trackInfo,
      download: downloadResult,
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// --- ROTA 2: Download de Playlist (NOVA) ---
app.get('/playlist/:id', async (req: Request, res: Response) => {
  const { id } = req.params

  // CORREÇÃO: Validação de tipo (Type Guard)
  // Garante que 'id' é string antes de passar para a função
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'ID da playlist inválido.' })
  }

  try {
    console.log(`Processando Playlist: ${id}`)

    const tracks = await getPlaylistTracks(id)
    const results = []

    for (const [index, track] of tracks.entries()) {
      console.log(`[${index + 1}/${tracks.length}] Baixando: ${track.name}`)

      try {
        const result = await downloadTrack(track.name, track.artist)
        results.push({
          name: track.name,
          status: 'success',
          path: result.path,
        })
      } catch (err) {
        console.error(`Erro ao baixar ${track.name}`)
        results.push({
          name: track.name,
          status: 'error',
        })
      }
    }

    res.json({
      message: 'Processamento finalizado',
      total_processed: tracks.length,
      details: results,
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Backend em TS rodando na porta ${PORT}`))
