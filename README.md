# Radio Metadata API

A lightweight serverless API built for Vercel that fetches live track metadata from Icecast/Shoutcast radio streams. Designed to work around CORS restrictions that prevent browsers from accessing stream metadata directly.

## Features

- 🎵 Fetches live "Now Playing" info from radio streams
- 🚀 Serverless deployment (runs on Vercel's free tier)
- 🌐 CORS-enabled (works from any website)
- ⚡ Fast response times (<1 second)
- 🔒 No API keys required

## Supported Stations

Currently configured for:
- **WFMU** - Freeform radio from Jersey City
- **WGBH** - Boston public radio
- **WXNA** - Nashville community radio

## API Usage

### Endpoint

```
GET https://your-project.vercel.app/api/metadata?station={station-id}
```

### Parameters

- `station` (required): One of `wfmu`, `wgbh`, or `wxna`

### Example Request

```bash
curl https://your-project.vercel.app/api/metadata?station=wfmu
```

### Example Response

```json
{
  "station": "WFMU",
  "track": "The Beatles - Come Together",
  "timestamp": "2025-02-02T14:30:00.000Z",
  "error": null
}
```

### Error Response

```json
{
  "station": "WFMU",
  "track": null,
  "error": "Could not parse metadata",
  "timestamp": "2025-02-02T14:30:00.000Z"
}
```

## Deployment

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions.

Quick deploy:

```bash
npm install -g vercel
vercel --prod
```

## How It Works

1. Client requests metadata via HTTP GET request
2. Serverless function connects to radio stream
3. Reads Icecast metadata headers from stream
4. Parses "StreamTitle" field
5. Returns JSON response to client

This runs **server-side**, avoiding CORS restrictions that browsers face.

## File Structure

```
.
├── api/
│   └── metadata.js      # Serverless function handler
├── package.json         # Node.js project config
├── vercel.json         # Vercel deployment config
└── README.md           # This file
```

## Adding New Stations

Edit `api/metadata.js` and add to the `STATIONS` object:

```javascript
'your-station-id': {
    name: 'Your Station Name',
    url: 'https://stream.url/here'
}
```

Then redeploy:

```bash
vercel --prod
```

## Limitations

- Only works with Icecast/Shoutcast streams that include metadata
- 10-second timeout per request
- Free tier: 100GB bandwidth, 150K function invocations/month

## License

MIT

## Related

This API was built to provide metadata for a custom web-based radio player. The player fetches from this API every 30 seconds to display live track information.
