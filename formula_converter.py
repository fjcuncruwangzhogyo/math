import tkinter as tk
from tkinter import ttk, scrolledtext, filedialog, messagebox
import re
from docx import Document
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Inches
import os
import sys

class FormulaConverter:
    def __init__(self, root):
        self.root = root
        self.root.title("AI公式转换器 - Formula Converter")
        self.root.geometry("800x600")
        
        # 创建主框架
        main_frame = ttk.Frame(root, padding="10")
        main_frame.grid(row=0, column=0, sticky=(tk.W, tk.E, tk.N, tk.S))
        
        # 配置网格权重
        root.columnconfigure(0, weight=1)
        root.rowconfigure(0, weight=1)
        main_frame.columnconfigure(1, weight=1)
        main_frame.rowconfigure(1, weight=1)
        
        # 标题
        title_label = ttk.Label(main_frame, text="AI公式转换器", font=("Arial", 16, "bold"))
        title_label.grid(row=0, column=0, columnspan=2, pady=(0, 10))
        
        # 输入区域标签
        input_label = ttk.Label(main_frame, text="请粘贴AI生成的内容（包含数学公式）：")
        input_label.grid(row=1, column=0, columnspan=2, sticky=tk.W, pady=(0, 5))
        
        # 输入文本框
        self.input_text = scrolledtext.ScrolledText(main_frame, height=15, width=80)
        self.input_text.grid(row=2, column=0, columnspan=2, sticky=(tk.W, tk.E, tk.N, tk.S), pady=(0, 10))
        
        # 按钮框架
        button_frame = ttk.Frame(main_frame)
        button_frame.grid(row=3, column=0, columnspan=2, pady=10)
        
        # 清空按钮
        clear_button = ttk.Button(button_frame, text="清空内容", command=self.clear_input)
        clear_button.pack(side=tk.LEFT, padx=(0, 10))
        
        # 预览按钮
        preview_button = ttk.Button(button_frame, text="预览转换", command=self.preview_conversion)
        preview_button.pack(side=tk.LEFT, padx=(0, 10))
        
        # 导出按钮
        export_button = ttk.Button(button_frame, text="导出Word文档", command=self.export_to_word)
        export_button.pack(side=tk.LEFT)
        
        # 预览区域标签
        preview_label = ttk.Label(main_frame, text="转换预览：")
        preview_label.grid(row=4, column=0, columnspan=2, sticky=tk.W, pady=(20, 5))
        
        # 预览文本框
        self.preview_text = scrolledtext.ScrolledText(main_frame, height=10, width=80, state=tk.DISABLED)
        self.preview_text.grid(row=5, column=0, columnspan=2, sticky=(tk.W, tk.E, tk.N, tk.S))
        
        # 状态栏
        self.status_var = tk.StringVar()
        self.status_var.set("就绪")
        status_bar = ttk.Label(main_frame, textvariable=self.status_var, relief=tk.SUNKEN)
        status_bar.grid(row=6, column=0, columnspan=2, sticky=(tk.W, tk.E), pady=(10, 0))
        
    def clear_input(self):
        """清空输入框"""
        self.input_text.delete(1.0, tk.END)
        self.preview_text.config(state=tk.NORMAL)
        self.preview_text.delete(1.0, tk.END)
        self.preview_text.config(state=tk.DISABLED)
        self.status_var.set("内容已清空")
        
    def convert_latex_formulas(self, text):
        """转换LaTeX公式为Word可识别的格式"""
        # 常见的LaTeX公式模式
        patterns = [
            # 行内公式 $...$
            (r'\$([^$]+)\$', r'[\1]'),
            # 行间公式 $$...$$
            (r'\$\$([^$]+)\$\$', r'\n[\1]\n'),
            # \(...\) 行内公式
            (r'\\?\(([^)]+)\\?\)', r'[\1]'),
            # \[...\] 行间公式
            (r'\\?\[([^\]]+)\\?\]', r'\n[\1]\n'),
            # 常见数学符号转换
            (r'\\frac\{([^}]+)\}\{([^}]+)\}', r'(\1)/(\2)'),
            (r'\\sqrt\{([^}]+)\}', r'√(\1)'),
            (r'\\sum', r'Σ'),
            (r'\\int', r'∫'),
            (r'\\alpha', r'α'),
            (r'\\beta', r'β'),
            (r'\\gamma', r'γ'),
            (r'\\delta', r'δ'),
            (r'\\theta', r'θ'),
            (r'\\lambda', r'λ'),
            (r'\\mu', r'μ'),
            (r'\\pi', r'π'),
            (r'\\sigma', r'σ'),
            (r'\\phi', r'φ'),
            (r'\\omega', r'ω'),
            (r'\\infty', r'∞'),
            (r'\\leq', r'≤'),
            (r'\\geq', r'≥'),
            (r'\\neq', r'≠'),
            (r'\\approx', r'≈'),
            (r'\\pm', r'±'),
            (r'\\times', r'×'),
            (r'\\div', r'÷'),
            (r'\\cdot', r'·'),
            (r'\\_', r'_'),
            (r'\\\\', r'\n'),
        ]
        
        converted_text = text
        for pattern, replacement in patterns:
            converted_text = re.sub(pattern, replacement, converted_text)
            
        return converted_text
        
    def preview_conversion(self):
        """预览转换结果"""
        input_content = self.input_text.get(1.0, tk.END).strip()
        if not input_content:
            messagebox.showwarning("警告", "请先输入要转换的内容！")
            return
            
        converted_content = self.convert_latex_formulas(input_content)
        
        self.preview_text.config(state=tk.NORMAL)
        self.preview_text.delete(1.0, tk.END)
        self.preview_text.insert(1.0, converted_content)
        self.preview_text.config(state=tk.DISABLED)
        
        self.status_var.set("预览转换完成")
        
    def export_to_word(self):
        """导出为Word文档"""
        input_content = self.input_text.get(1.0, tk.END).strip()
        if not input_content:
            messagebox.showwarning("警告", "请先输入要转换的内容！")
            return
            
        # 选择保存位置
        file_path = filedialog.asksaveasfilename(
            defaultextension=".docx",
            filetypes=[("Word文档", "*.docx"), ("所有文件", "*.*")],
            title="选择保存位置"
        )
        
        if not file_path:
            return
            
        try:
            # 转换内容
            converted_content = self.convert_latex_formulas(input_content)
            
            # 创建Word文档
            doc = Document()
            
            # 添加标题
            title = doc.add_heading('AI生成内容转换文档', 0)
            
            # 分段处理内容
            paragraphs = converted_content.split('\n\n')
            
            for para in paragraphs:
                if para.strip():
                    # 检查是否为公式（包含在[]中）
                    if re.search(r'\[.*\]', para):
                        # 公式段落，使用特殊格式
                        p = doc.add_paragraph()
                        p.alignment = 1  # 居中对齐
                        
                        # 分离公式和普通文本
                        parts = re.split(r'(\[.*?\])', para)
                        for part in parts:
                            if part.startswith('[') and part.endswith(']'):
                                # 公式部分，使用特殊字体
                                run = p.add_run(part[1:-1])  # 去掉方括号
                                run.font.name = 'Cambria Math'
                                run.font.size = 12
                                run.bold = True
                            else:
                                # 普通文本
                                if part.strip():
                                    run = p.add_run(part)
                                    run.font.name = 'Times New Roman'
                    else:
                        # 普通段落
                        p = doc.add_paragraph(para)
                        p.style.font.name = 'Times New Roman'
            
            # 保存文档
            doc.save(file_path)
            
            self.status_var.set(f"文档已成功保存到: {file_path}")
            messagebox.showinfo("成功", f"Word文档已成功导出到:\n{file_path}")
            
        except Exception as e:
            error_msg = f"导出失败: {str(e)}"
            self.status_var.set(error_msg)
            messagebox.showerror("错误", error_msg)

def main():
    root = tk.Tk()
    app = FormulaConverter(root)
    root.mainloop()

if __name__ == "__main__":
    main()