import { createRequire } from 'module'
import path from 'path'
import fs from 'fs'

// 1. Cria a ponte para importar bibliotecas antigas (CommonJS) dentro do ESM
const require = createRequire(import.meta.url)
const youtubedl = require('youtube-dl-exec')

// 2. Garante que a pasta downloads existe
const outputDir = path.resolve('downloads')
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir)
}

export async function downloadTrack(trackName: string, artist: string) {
  // Adiciona "audio" na busca para melhorar a precisão do YouTube
  const query = `ytsearch1:${trackName} ${artist} audio`

  // Sanitização: Remove caracteres especiais e espaços para evitar erros no Sistema Operacional
  const safeFileName = `${trackName}-${artist}`.replace(/[^a-z0-9-]/gi, '_')

  // Caminho final esperado (após conversão)
  const finalFilePath = path.join(outputDir, `${safeFileName}.mp3`)

  console.log(`\n⬇️  Iniciando download: ${query}`)

  try {
    await youtubedl(query, {
      extractAudio: true,
      audioFormat: 'mp3',
      output: path.join(outputDir, `${safeFileName}.%(ext)s`), // Template do yt-dlp
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      addHeader: ['referer:youtube.com', 'user-agent:googlebot'], // Ajuda a evitar bloqueios
    })

    console.log(`✅ Download concluído: ${safeFileName}.mp3`)
    return { success: true, path: finalFilePath }
  } catch (error: any) {
    console.error('❌ Erro no download:', error.message)
    throw new Error(
      'Falha ao processar o download. Verifique se o Python/yt-dlp está instalado.',
    )
  }
}
