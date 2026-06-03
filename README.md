# ComfyUI 提示词生成器

一个强大的提示词生成工具，支持中文输入、自动翻译和权重调整。

## 功能特性

- 📚 **标签库**：丰富的预设标签，支持自定义分类和标签
- 🌐 **实时翻译**：中文自动翻译为英文
- 🎯 **分类管理**：支持自定义分类和自动分类识别
- ✨ **提示词生成器**：一键生成完整提示词
- 🔍 **提示词分析**：健康度评分和改进建议
- ☁️ **词云展示**：可视化展示标签权重
- 💾 **数据持久化**：本地存储和导入/导出

## 使用方式

### 本地运行

```bash
# 进入项目目录
cd comfyui

# 启动本地服务器
python -m http.server 8000

# 打开浏览器访问
http://localhost:8000
```

### 在线使用

访问 GitHub Pages 部署地址：

[https://your-username.github.io/your-repo-name/](https://your-username.github.io/your-repo-name/)

## 技术栈

- Vue 3
- HTML/CSS/JavaScript
- 纯前端，无需后端

## 项目结构

```
comfyui/
├── index.html    # 主应用文件（包含所有代码）
├── README.md     # 项目说明
└── .gitignore    # Git 忽略配置
```

## 快捷键

- `Ctrl+C`: 复制正向提示词
- `Ctrl+N`: 添加新标签
- `Ctrl+S`: 保存模板
- `Ctrl+E`: 导出数据
- `Ctrl+R`: 生成随机提示词

## 许可证

MIT
