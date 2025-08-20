// AI公式转换器 JavaScript 主文件
class FormulaConverter {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setupExamples();
        this.updateStatus('就绪');
    }

    initializeElements() {
        this.inputText = document.getElementById('inputText');
        this.previewArea = document.getElementById('previewArea');
        this.statusText = document.getElementById('statusText');
        this.clearBtn = document.getElementById('clearBtn');
        this.previewBtn = document.getElementById('previewBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.loadingModal = document.getElementById('loadingModal');
    }

    bindEvents() {
        this.clearBtn.addEventListener('click', () => this.clearInput());
        this.previewBtn.addEventListener('click', () => this.previewConversion());
        this.exportBtn.addEventListener('click', () => this.exportToWord());
        
        // 绑定示例按钮
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exampleType = e.target.getAttribute('data-example');
                this.loadExample(exampleType);
            });
        });

        // 输入框变化时自动预览
        this.inputText.addEventListener('input', () => {
            if (this.inputText.value.trim()) {
                this.previewConversion();
            }
        });
    }

    setupExamples() {
        this.examples = {
            basic: `基础数学公式示例：

这是一个二次方程：$ax^2 + bx + c = 0$

它的解为：$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

其中判别式为：$\\Delta = b^2 - 4ac$

当 $\\Delta > 0$ 时，方程有两个不同的实根。
当 $\\Delta = 0$ 时，方程有一个重根。
当 $\\Delta < 0$ 时，方程有两个复数根。`,

            complex: `复杂数学公式示例：

微积分基本定理：$$\\int_a^b f(x)dx = F(b) - F(a)$$

其中 $F(x)$ 是 $f(x)$ 的原函数。

泰勒级数展开：$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n$$

欧拉公式：$e^{i\\pi} + 1 = 0$

正态分布概率密度函数：$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$`,

            physics: `物理学公式示例：

爱因斯坦质能方程：$E = mc^2$

牛顿第二定律：$F = ma$

万有引力定律：$$F = G\\frac{m_1 m_2}{r^2}$$

薛定谔方程：$$i\\hbar\\frac{\\partial}{\\partial t}\\Psi = \\hat{H}\\Psi$$

麦克斯韦方程组：
$$\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}$$
$$\\nabla \\cdot \\vec{B} = 0$$
$$\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$$
$$\\nabla \\times \\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\vec{E}}{\\partial t}$$`
        };
    }

    loadExample(type) {
        if (this.examples[type]) {
            this.inputText.value = this.examples[type];
            this.previewConversion();
            this.updateStatus(`已加载${type}示例`);
        }
    }

    clearInput() {
        this.inputText.value = '';
        this.previewArea.innerHTML = '<p class="placeholder-text">点击"预览转换"查看转换效果...</p>';
        this.updateStatus('内容已清空');
    }

    convertLatexFormulas(text) {
        // LaTeX公式转换规则
        const patterns = [
            // 行间公式 $$...$$
            {
                pattern: /\$\$([^$]+)\$\$/g,
                replacement: (match, formula) => `<div class="math-block">${this.processFormula(formula)}</div>`
            },
            // 行内公式 $...$
            {
                pattern: /\$([^$]+)\$/g,
                replacement: (match, formula) => `<span class="math-inline">${this.processFormula(formula)}</span>`
            },
            // \[...\] 行间公式
            {
                pattern: /\\\[([^\]]+)\\\]/g,
                replacement: (match, formula) => `<div class="math-block">${this.processFormula(formula)}</div>`
            },
            // \(...\) 行内公式
            {
                pattern: /\\\(([^)]+)\\\)/g,
                replacement: (match, formula) => `<span class="math-inline">${this.processFormula(formula)}</span>`
            }
        ];

        let convertedText = text;
        patterns.forEach(({ pattern, replacement }) => {
            convertedText = convertedText.replace(pattern, replacement);
        });

        return convertedText;
    }

    processFormula(formula) {
        // 数学符号转换映射
        const symbolMap = {
            '\\\\frac\\{([^}]+)\\}\\{([^}]+)\\}': '($1)/($2)',
            '\\\\sqrt\\{([^}]+)\\}': '√($1)',
            '\\\\sum': 'Σ',
            '\\\\int': '∫',
            '\\\\alpha': 'α',
            '\\\\beta': 'β',
            '\\\\gamma': 'γ',
            '\\\\delta': 'δ',
            '\\\\epsilon': 'ε',
            '\\\\theta': 'θ',
            '\\\\lambda': 'λ',
            '\\\\mu': 'μ',
            '\\\\pi': 'π',
            '\\\\rho': 'ρ',
            '\\\\sigma': 'σ',
            '\\\\phi': 'φ',
            '\\\\omega': 'ω',
            '\\\\Omega': 'Ω',
            '\\\\infty': '∞',
            '\\\\leq': '≤',
            '\\\\geq': '≥',
            '\\\\neq': '≠',
            '\\\\approx': '≈',
            '\\\\pm': '±',
            '\\\\times': '×',
            '\\\\div': '÷',
            '\\\\cdot': '·',
            '\\\\nabla': '∇',
            '\\\\partial': '∂',
            '\\\\hbar': 'ℏ',
            '\\\\_': '_',
            '\\\\\\\\': '<br>',
            '\\\\hat\\{([^}]+)\\}': '$1̂',
            '\\\\vec\\{([^}]+)\\}': '$1⃗',
            '\\\\varepsilon': 'ε',
            '\\\\mu_0': 'μ₀',
            '\\\\varepsilon_0': 'ε₀'
        };

        let processedFormula = formula;
        
        // 应用符号转换
        Object.entries(symbolMap).forEach(([pattern, replacement]) => {
            const regex = new RegExp(pattern, 'g');
            processedFormula = processedFormula.replace(regex, replacement);
        });

        // 处理上标和下标
        processedFormula = processedFormula.replace(/\^(\w+)/g, '<sup>$1</sup>');
        processedFormula = processedFormula.replace(/\^{([^}]+)}/g, '<sup>$1</sup>');
        processedFormula = processedFormula.replace(/_(\w+)/g, '<sub>$1</sub>');
        processedFormula = processedFormula.replace(/_{([^}]+)}/g, '<sub>$1</sub>');

        return processedFormula;
    }

    previewConversion() {
        const inputContent = this.inputText.value.trim();
        if (!inputContent) {
            this.previewArea.innerHTML = '<p class="placeholder-text">请先输入要转换的内容！</p>';
            this.updateStatus('请输入内容');
            return;
        }

        try {
            const convertedContent = this.convertLatexFormulas(inputContent);
            
            // 处理段落
            const paragraphs = convertedContent.split('\n\n');
            let htmlContent = '';
            
            paragraphs.forEach(para => {
                if (para.trim()) {
                    // 处理普通段落中的换行
                    const processedPara = para.replace(/\n/g, '<br>');
                    htmlContent += `<p>${processedPara}</p>`;
                }
            });

            this.previewArea.innerHTML = htmlContent || '<p class="placeholder-text">转换结果为空</p>';
            this.updateStatus('预览转换完成');
        } catch (error) {
            console.error('转换错误:', error);
            this.previewArea.innerHTML = '<p style="color: red;">转换过程中出现错误，请检查输入格式</p>';
            this.updateStatus('转换失败');
        }
    }

    async exportToWord() {
        const inputContent = this.inputText.value.trim();
        if (!inputContent) {
            alert('请先输入要转换的内容！');
            return;
        }

        this.showLoading();
        this.updateStatus('正在生成Word文档...');

        try {
            // 转换内容
            const convertedContent = this.convertLatexFormulas(inputContent);
            
            // 创建Word文档
            const doc = new docx.Document({
                sections: [{
                    properties: {},
                    children: [
                        // 标题
                        new docx.Paragraph({
                            children: [
                                new docx.TextRun({
                                    text: "AI生成内容转换文档",
                                    bold: true,
                                    size: 32,
                                    font: "Times New Roman"
                                })
                            ],
                            alignment: docx.AlignmentType.CENTER,
                            spacing: { after: 400 }
                        }),
                        
                        // 分隔线
                        new docx.Paragraph({
                            children: [
                                new docx.TextRun({
                                    text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
                                    color: "666666"
                                })
                            ],
                            alignment: docx.AlignmentType.CENTER,
                            spacing: { after: 400 }
                        }),
                        
                        // 处理内容段落
                        ...this.createWordParagraphs(convertedContent)
                    ]
                }]
            });

            // 生成并下载文档
            const buffer = await docx.Packer.toBlob(doc);
            const fileName = `AI公式转换文档_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.docx`;
            
            saveAs(buffer, fileName);
            
            this.hideLoading();
            this.updateStatus(`Word文档已生成: ${fileName}`);
            
        } catch (error) {
            console.error('导出错误:', error);
            this.hideLoading();
            this.updateStatus('导出失败');
            alert('导出Word文档时出现错误，请重试');
        }
    }

    createWordParagraphs(content) {
        const paragraphs = [];
        const lines = content.split('\n');
        
        let currentParagraph = '';
        
        for (const line of lines) {
            if (line.trim() === '') {
                if (currentParagraph.trim()) {
                    paragraphs.push(this.createWordParagraph(currentParagraph));
                    currentParagraph = '';
                }
            } else {
                currentParagraph += (currentParagraph ? '\n' : '') + line;
            }
        }
        
        if (currentParagraph.trim()) {
            paragraphs.push(this.createWordParagraph(currentParagraph));
        }
        
        return paragraphs;
    }

    createWordParagraph(text) {
        // 移除HTML标签，保留纯文本
        const cleanText = text
            .replace(/<div class="math-block">(.*?)<\/div>/g, '\n[$1]\n')
            .replace(/<span class="math-inline">(.*?)<\/span>/g, '[$1]')
            .replace(/<br>/g, '\n')
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, ' ')
            .trim();

        // 检查是否包含公式（方括号包围的内容）
        const hasFormula = /\[.*\]/.test(cleanText);
        
        return new docx.Paragraph({
            children: [
                new docx.TextRun({
                    text: cleanText,
                    font: hasFormula ? "Cambria Math" : "Times New Roman",
                    size: hasFormula ? 24 : 22
                })
            ],
            alignment: hasFormula && cleanText.includes('\n[') ? docx.AlignmentType.CENTER : docx.AlignmentType.LEFT,
            spacing: { after: 200 }
        });
    }

    showLoading() {
        this.loadingModal.style.display = 'block';
    }

    hideLoading() {
        this.loadingModal.style.display = 'none';
    }

    updateStatus(message) {
        this.statusText.textContent = message;
        console.log('状态更新:', message);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new FormulaConverter();
    console.log('AI公式转换器已初始化');
});

// 添加一些实用工具函数
window.FormulaConverterUtils = {
    // 复制文本到剪贴板
    copyToClipboard: async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('复制失败:', err);
            return false;
        }
    },
    
    // 格式化日期
    formatDate: (date = new Date()) => {
        return date.toISOString().slice(0, 19).replace(/:/g, '-');
    },
    
    // 验证LaTeX公式
    validateLatex: (text) => {
        const patterns = [
            /\$[^$]*\$/g,  // $...$
            /\$\$[^$]*\$\$/g,  // $$...$$
            /\\\([^)]*\\\)/g,  // \(...\)
            /\\\[[^\]]*\\\]/g   // \[...\]
        ];
        
        return patterns.some(pattern => pattern.test(text));
    }
};