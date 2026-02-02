// api/metadata.js
// Vercel Serverless Function to fetch Icecast/Shoutcast metadata

const http = require('http');
const https = require('https');

// Helper to fetch metadata from Icecast/Shoutcast stream
function fetchMetadata(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const options = {
      headers: {
        'Icy-MetaData': '1',
        'User-Agent': 'RadioMetadataFetcher/1.0'
      }
    };

    const timeout = setTimeout(() => {
      req.destroy();
      reject(new Error('Request timeout'));
    }, 10000); // 10 second timeout

    const req = protocol.get(url, options, (res) => {
      clearTimeout(timeout);
      
      // Check if the server supports metadata
      const metaInt = parseInt(res.headers['icy-metaint']);
      
      if (!metaInt || isNaN(metaInt)) {
        req.destroy();
        resolve({ metadata: null, error: 'No metadata available' });
        return;
      }

      let chunks = [];
      let bytesReceived = 0;
      let metadataFound = false;

      res.on('data', (chunk) => {
        if (metadataFound) return;
        
        chunks.push(chunk);
        bytesReceived += chunk.length;

        // Once we have enough data, extract metadata
        if (bytesReceived >= metaInt) {
          const buffer = Buffer.concat(chunks);
          
          // Skip audio data to get to metadata
          const metadataStart = metaInt;
          
          if (buffer.length > metadataStart) {
            const metadataLength = buffer[metadataStart] * 16;
            
            if (metadataLength > 0 && buffer.length >= metadataStart + 1 + metadataLength) {
              const metadataBuffer = buffer.slice(metadataStart + 1, metadataStart + 1 + metadataLength);
              const metadataString = metadataBuffer.toString('utf8').trim();
              
              // Parse StreamTitle from metadata
              const match = metadataString.match(/StreamTitle='([^']*)'/);
              if (match && match[1]) {
                metadataFound = true;
                req.destroy();
                resolve({ 
                  metadata: match[1],
                  error: null 
                });
                return;
              }
            }
          }
        }
      });

      res.on('end', () => {
        clearTimeout(timeout);
        if (!metadataFound) {
          resolve({ metadata: null, error: 'Could not parse metadata' });
        }
      });

      res.on('error', (err) => {
        clearTimeout(timeout);
        reject(err);
      });
    });

    req.on('error', (err) => {
      clearTimeout(timeout);
      reject(err);
    });
  });
}

// Station configurations
const STATIONS = {
  'wfmu': {
    name: 'WFMU',
    url: 'https://stream0.wfmu.org/freeform-128k.mp3'
  },
  'wgbh': {
    name: 'WGBH',
    url: 'https://wgbh-live.streamguys1.com/wgbh'
  },
  'wxna': {
    name: 'WXNA',
    url: 'http://listen.wxnafm.org:8000/stream'
  }
};

// Main handler
module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle OPTIONS request for CORS preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get station from query parameter
  const { station } = req.query;

  if (!station) {
    return res.status(400).json({ 
      error: 'Missing station parameter',
      availableStations: Object.keys(STATIONS)
    });
  }

  const stationConfig = STATIONS[station.toLowerCase()];

  if (!stationConfig) {
    return res.status(404).json({ 
      error: 'Station not found',
      availableStations: Object.keys(STATIONS)
    });
  }

  try {
    const result = await fetchMetadata(stationConfig.url);
    
    return res.status(200).json({
      station: stationConfig.name,
      track: result.metadata,
      timestamp: new Date().toISOString(),
      error: result.error
    });
  } catch (error) {
    console.error('Error fetching metadata:', error);
    return res.status(500).json({
      station: stationConfig.name,
      track: null,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
};
