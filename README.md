# 🧮 AI公式转换器 - 在线版

将ChatGPT、DeepSeek、腾讯元宝等AI工具生成的数学公式转换为Word文档的在线工具。

## 🌟 功能特点

- 📝 **智能识别** - 自动识别LaTeX格式的数学公式
- 👁️ **实时预览** - 即时查看转换效果
- 📄 **一键导出** - 生成专业格式的Word文档
- 📱 **响应式设计** - 完美支持手机、平板、电脑
- 🚀 **无需安装** - 浏览器直接使用
- 🎯 **多种示例** - 内置丰富的公式模板

## 🔗 在线使用

访问地址：`https://您的用户名.github.io/ai-formula-converter`

## 📖 使用方法

1. **输入内容** - 粘贴包含数学公式的AI生成内容
2. **预览转换** - 查看公式转换效果
3. **导出文档** - 下载格式化的Word文档

## 🧪 支持的公式格式

| 输入格式 | 示例 | 转换结果 |
|---------|------|----------|
| 行内公式 | `$E = mc^2$` | [E = mc²] |
| 行间公式 | `$$\int_a^b f(x)dx$$` | [∫ₐᵇ f(x)dx] |
| 分数 | `\frac{a}{b}` | (a)/(b) |
| 根号 | `\sqrt{x}` | √(x) |
| 希腊字母 | `\alpha, \beta` | α, β |

## 💡 使用示例

### 基础数学
```
二次方程：$ax^2 + bx + c = 0$
解为：$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
```

### 微积分
```
导数定义：$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$
```

### 物理公式
```
爱因斯坦质能方程：$E = mc^2$
万有引力：$$F = G\frac{m_1 m_2}{r^2}$$
```

## 🛠️ 技术栈

- **前端**: HTML5 + CSS3 + JavaScript
- **文档生成**: docx.js
- **文件下载**: FileSaver.js
- **部署**: GitHub Pages

## 📱 兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ 移动端浏览器

## 🚀 本地开发

```bash
# 克隆仓库
git clone https://github.com/您的用户名/ai-formula-converter.git

# 进入目录
cd ai-formula-converter

# 启动本地服务器
python -m http.server 8000

# 访问 http://localhost:8000
```

## 📄 许可证

MIT License - 可自由使用和修改

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个项目！

## 📞 支持

如果您在使用过程中遇到问题，请：
1. 查看内置的使用示例
2. 检查公式格式是否正确
3. 在GitHub Issues中反馈问题

---

**让数学公式转换变得简单！** 🎉