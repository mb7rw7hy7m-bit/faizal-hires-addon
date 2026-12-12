async function handleStream(request, track) {
  const url = new URL(request.url);
  const quality = url.searchParams.get("quality") || "lossless";

  const audio = await getLicensedAudio(track.id, quality);

  if (!audio) {
    return Response.json(
      { error: "Audio not available" },
      { status: 404 }
    );
  }

  return Response.json({
    url: audio.url,
    format: "flac",
    codec: "flac",
    container: "flac",
    manifest: "none",
    encrypted: false,
    sampleRate: audio.sampleRate,
    bitDepth: audio.bitDepth,
    bitrate: audio.bitrate
  });
}
