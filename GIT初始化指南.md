# Git 初始化指南

## 前提条件

请先安装 Git：
- 下载地址：https://git-scm.com/download/win
- 或使用 winget：`winget install Git.Git`

## 初始化步骤

安装 Git 后，在项目目录下执行以下命令：

```bash
# 1. 初始化 Git 仓库
git init

# 2. 配置用户信息（首次使用需要）
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

# 3. 添加所有文件到暂存区
git add .

# 4. 创建首次提交
git commit -m "初始化项目：极客产品工作室官网"

# 5. （可选）关联远程仓库
git remote add origin <你的远程仓库地址>

# 6. （可选）推送到远程仓库
git branch -M main
git push -u origin main
```

## .gitignore 文件

已创建 `.gitignore` 文件，包含以下忽略规则：
- node_modules/（依赖包）
- dist/（构建产物）
- *.log（日志文件）
- .DS_Store（Mac系统文件）
- .env*（环境变量文件）
- .vscode/（编辑器配置）
- .idea/（IDE配置）

## 常用 Git 命令

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline

# 创建新分支
git checkout -b feature/新功能

# 切换分支
git checkout main

# 合并分支
git merge feature/新功能

# 拉取远程更新
git pull

# 推送到远程
git push
```

## 推荐的提交信息格式

```
feat: 添加新功能
fix: 修复bug
docs: 更新文档
style: 样式调整
refactor: 代码重构
perf: 性能优化
test: 添加测试
chore: 构建/工具链更新
```

## 示例工作流

```bash
# 1. 开发新功能
git checkout -b feature/add-contact-form

# 2. 修改代码后提交
git add .
git commit -m "feat: 添加联系表单验证功能"

# 3. 切回主分支
git checkout main

# 4. 合并功能分支
git merge feature/add-contact-form

# 5. 推送到远程
git push origin main
```

安装 Git 后，你就可以开始版本控制了！
