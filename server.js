const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// 存储所有连接的WebSocket客户端
const clients = new Set();

// 中间件：解析JSON请求体
app.use(express.json());

// 静态文件服务：提供前端页面
app.use(express.static('public'));

// POST /log - 接收日志
app.post('/log', (req, res) => {
  try {
    const logData = req.body;
    
    // 添加时间戳
    const logEntry = {
      ...logData,
      timestamp: new Date().toISOString(),
      receivedAt: Date.now()
    };

    // 广播日志给所有连接的WebSocket客户端
    const message = JSON.stringify(logEntry);
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });

    res.status(200).json({ 
      success: true, 
      message: '日志已接收并推送',
      clients: clients.size 
    });
  } catch (error) {
    console.error('处理日志时出错:', error);
    res.status(500).json({ 
      success: false, 
      message: '处理日志失败',
      error: error.message 
    });
  }
});

// WebSocket连接处理
wss.on('connection', (ws, req) => {
  console.log('新的WebSocket客户端连接', req.socket.remoteAddress);
  
  // 添加到客户端集合
  clients.add(ws);

  // 发送欢迎消息
  ws.send(JSON.stringify({
    type: 'connection',
    message: '已连接到日志服务器',
    timestamp: new Date().toISOString()
  }));

  // 处理客户端消息
  ws.on('message', (message) => {
    console.log('收到客户端消息:', message.toString());
  });

  // 处理连接关闭
  ws.on('close', () => {
    console.log('WebSocket客户端断开连接');
    clients.delete(ws);
  });

  // 处理错误
  ws.on('error', (error) => {
    console.error('WebSocket错误:', error);
    clients.delete(ws);
  });
});

// 启动服务器
const PORT = 9945;
server.listen(PORT, () => {
  console.log(`日志服务器运行在 http://localhost:${PORT}`);
  console.log(`WebSocket服务运行在 ws://localhost:${PORT}`);
  console.log(`打开浏览器访问: http://localhost:${PORT}`);
});
