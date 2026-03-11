import express from 'express';
import request from 'request';
import { URL } from 'url';

const app = express();
const port = 3000;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/proxy', (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).send('URL is required');
  }

  request({ url: url, encoding: null }, (error, response, body) => {
    if (error) {
      return res.status(500).send(error);
    }

    if (url.endsWith('.m3u8')) {
      const baseUrl = new URL(url);
      const manifest = body.toString();
      const rewrittenManifest = manifest.replace(/^(?!#)(.*)$/gm, (match) => {
        if (match.trim() === '') return match;
        const absoluteUrl = new URL(match, baseUrl);
        return `http://localhost:${port}/proxy?url=${encodeURIComponent(absoluteUrl.href)}`;
      });
      res.send(rewrittenManifest);
    } else {
      res.send(body);
    }
  });
});

app.listen(port, () => {
  console.log(`Proxy server listening at http://localhost:${port}`);
});
