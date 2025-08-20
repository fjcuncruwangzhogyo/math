@echo off
chcp 65001 >nul
echo 正在启动AI公式转换器...
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if errorlevel 1 (
    echo 错误：未找到Python，请先安装Python 3.6或更高版本
    echo 下载地址：https://www.python.org/downloads/
    pause
    exit /b 1
)

REM 检查依赖包是否安装
echo 检查依赖包...
pip show python-docx >nul 2>&1
if errorlevel 1 (
    echo 正在安装依赖包...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo 依赖包安装失败，请检查网络连接
        pause
        exit /b 1
    )
)

echo 启动程序...
python formula_converter.py

if errorlevel 1 (
    echo 程序运行出错
    pause
)