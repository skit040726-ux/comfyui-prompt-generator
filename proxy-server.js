import { createServer } from 'http';
import { request } from 'https';
import { createHash } from 'crypto';
import { existsSync, statSync, createReadStream } from 'fs';
import { resolve, extname } from 'path';

const PORT = 3000;
const BAIDU_API_URL = 'fanyi-api.baidu.com';

const generateSign = (appid, q, salt, secret) => {
    const signStr = appid + q + salt + secret;
    return createHash('md5').update(signStr, 'utf8').digest('hex');
};

const contentTypeMap = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml'
};

const server = createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.url.startsWith('/api/')) {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const params = new URLSearchParams(body);
                const appid = params.get('appid');
                const q = params.get('q');
                const from = params.get('from');
                const to = params.get('to');
                const salt = params.get('salt') || Date.now().toString();
                const secret = params.get('secret');
                
                console.log('[PROXY] 收到翻译请求:', { appid, q, from, to, salt });
                
                if (!appid || !q || !secret) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: '缺少必要参数' }));
                    return;
                }
                
                const sign = generateSign(appid, q, salt, secret);
                console.log('[PROXY] 生成签名:', sign);
                
                const requestBody = new URLSearchParams({
                    q: q,
                    from: from || 'auto',
                    to: to || 'zh',
                    appid: appid,
                    salt: salt,
                    sign: sign
                });
                
                const options = {
                    hostname: BAIDU_API_URL,
                    path: '/api/trans/vip/translate',
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Content-Length': Buffer.byteLength(requestBody.toString())
                    }
                };
                
                const proxyReq = request(options, (proxyRes) => {
                    let data = '';
                    proxyRes.on('data', (chunk) => {
                        data += chunk;
                    });
                    proxyRes.on('end', () => {
                        console.log('[PROXY] 收到百度API响应:', data);
                        res.writeHead(proxyRes.statusCode, { 'Content-Type': 'application/json' });
                        res.end(data);
                    });
                });
                
                proxyReq.on('error', (error) => {
                    console.error('[PROXY] 请求百度API失败:', error);
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: '请求百度API失败', message: error.message }));
                });
                
                proxyReq.write(requestBody.toString());
                proxyReq.end();
                
            } catch (error) {
                console.error('[PROXY] 处理请求失败:', error);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: '处理请求失败', message: error.message }));
            }
        });
    } else {
        let filePath = resolve('.', req.url === '/' ? 'index.html' : req.url);
        
        if (!existsSync(filePath)) {
            res.writeHead(404);
            res.end('Not Found');
            return;
        }
        
        const stat = statSync(filePath);
        const ext = extname(filePath);
        const contentType = contentTypeMap[ext] || 'application/octet-stream';
        
        res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': stat.size,
            'Cache-Control': 'no-cache'
        });
        
        const fileStream = createReadStream(filePath);
        fileStream.pipe(res);
    }
});

server.listen(PORT, () => {
    console.log(`[PROXY] Server running at http://localhost:${PORT}`);
    console.log(`[PROXY] API proxy path: http://localhost:${PORT}/api/trans/vip/translate`);
});