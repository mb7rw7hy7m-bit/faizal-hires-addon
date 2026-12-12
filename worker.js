async function handleSearch(request, env) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q");

  if (!query || query.trim().length === 0) {
    return Response.json({
      results: []
    });
  }

  try {
    const response = await fetch(
      `${env.CATALOG_API_URL}?q=${encodeURIComponent(query)}`,
      {
        headers: {
          "Authorization": `Bearer ${env.CATALOG_API_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error("Search provider error");
    }

    const data = await response.json();

    return Response.json({
      results: (data.results || []).map(track => ({
        id: String(track.id),
        title: track.title,
        artist: track.artist,
        album: track.album,
        artwork: track.artwork
      }))
    });

  } catch (error) {
    return Response.json({
      error: "Search failed"
    }, { status: 502 });
  }
}
