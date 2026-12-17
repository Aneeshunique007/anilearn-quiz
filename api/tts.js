import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

export default async function handler(req, res) {
  const rawText = typeof req.query?.text === 'string' ? req.query.text.trim() : '';
  if (!rawText || rawText.length > 300) {
    res.status(400).json({ error: 'Invalid text parameter' });
    return;
  }

  const rateNum = Number(req.query?.rate);
  const ratePct =
    Number.isFinite(rateNum) && rateNum > 0.4 && rateNum < 1.6
      ? `${Math.round((rateNum - 1) * 100)}%`
      : '-12%';

  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(
      'ja-JP-NanamiNeural',
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
    );

    const { audioStream } = tts.toStream(rawText, { rate: ratePct });
    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    tts.close();

    const buffer = Buffer.concat(chunks);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.status(200).send(buffer);
  } catch (err) {
    console.error('Edge TTS error:', err);
    res.status(502).json({ error: 'TTS generation failed' });
  }
}
