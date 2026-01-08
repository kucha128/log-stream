# LogStream

> 一个简单的日志HTTP服务器，支持通过WebSocket实时推送日志到前端页面。

**LogStream** 是一个轻量级的实时日志监控服务，让你能够即时查看应用程序的日志输出。

## 功能特性

- ✅ HTTP POST接口接收JSON格式日志
- ✅ WebSocket实时推送日志到前端
- ✅ 美观的前端监控页面
- ✅ 自动重连机制
- ✅ 日志级别支持（info, success, warning, error）
- ✅ 连接状态显示
- ✅ 日志计数统计

## 项目结构

```
logstream/
├── server.js           # 服务器主文件
├── public/             # 前端静态文件
│   └── index.html     # 日志监控页面
├── package.json        # 项目配置文件
├── .gitignore         # Git忽略文件
└── README.md          # 项目说明文档
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务器

```bash
npm start
```

服务器将在端口 **9945** 上启动。

## 使用方法

### 1. 访问前端页面

在浏览器中打开：`http://localhost:9945`

### 2. 发送日志

使用 POST 请求发送日志到服务器：

```bash
curl -X POST http://localhost:9945/log \
  -H "Content-Type: application/json" \
  -d '{"level":"info","message":"这是一条测试日志","module":"myapp"}'
```

或使用 PowerShell（Windows）：

```powershell
Invoke-RestMethod -Uri http://localhost:9945/log -Method POST -ContentType "application/json" -Body '{"level":"info","message":"这是一条测试日志","module":"myapp"}'
```

### 日志格式

发送的日志应为JSON格式，可以包含任意字段。服务器会自动添加时间戳：

```json
{
  "level": "info",
  "message": "日志内容",
  "module": "模块名称",
  "其他字段": "任意值"
}
```

支持的日志级别：
- `info` - 信息（蓝色）
- `success` - 成功（绿色）
- `warning` - 警告（橙色）
- `error` - 错误（红色）

## API接口

### POST /log

接收日志数据并推送给所有连接的WebSocket客户端。

**请求体：** JSON格式

**响应：**
```json
{
  "success": true,
  "message": "日志已接收并推送",
  "clients": 1
}
```

## 技术栈

- Node.js
- Express - HTTP服务器
- ws - WebSocket库
- 原生HTML/CSS/JavaScript - 前端页面

## 开发说明

### 环境要求

- Node.js >= 14.0.0
- npm >= 6.0.0

### 开发模式

修改代码后需要重启服务器以应用更改：

```bash
# 停止服务器 (Ctrl + C)
# 重新启动
npm start
```

### 配置说明

- **端口号**: 在 `server.js` 第 87 行修改 `PORT` 常量
- **前端页面**: 修改 `public/index.html`
- **WebSocket路径**: 默认使用根路径 `/`

## 故障排除

### 端口被占用

如果端口 9945 已被占用，可以修改 `server.js` 中的 `PORT` 变量为其他端口。

### WebSocket连接失败

1. 检查服务器是否正常运行
2. 确认防火墙没有阻止端口
3. 查看浏览器控制台的错误信息

## Git 使用

### 初始化仓库

```bash
git init
git add .
git commit -m "初始提交"
```

### 推送到远程仓库

```bash
git remote add origin <你的仓库地址>
git branch -M main
git push -u origin main
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

