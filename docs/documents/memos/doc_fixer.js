const fs = require('fs').promises;
const path = require('path');

/**
 * 递归处理文件
 * @param {string} dir 目标目录
 */
async function processFiles(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            // 递归子目录，排除 node_modules 等干扰
            if (entry.name !== 'node_modules' && !entry.name.startsWith('.')) {
                await processFiles(fullPath);
            }
        } else {
            const ext = path.extname(entry.name);
            const fileName = entry.name;

            // 1. 处理 meta.json：直接删除
            if (fileName === 'meta.json') {
                await fs.unlink(fullPath);
                console.log(`[Deleted] ${fullPath}`);
                continue;
            }

            // 2. 处理 .mdx：重命名为 .md
            let currentPath = fullPath;
            if (ext === '.mdx') {
                const newPath = fullPath.replace(/\.mdx$/, '.md');
                await fs.rename(fullPath, newPath);
                currentPath = newPath;
                console.log(`[Renamed] ${fileName} -> ${path.basename(newPath)}`);
            }

            // 3. 修改 .md 内容 (包括刚重命名的)
            if (currentPath.endsWith('.md')) {
                await transformMdContent(currentPath);
            }
        }
    }
}

/**
 * 提取 Frontmatter 内容并按要求重写
 */
async function transformMdContent(filePath) {
    let content = await fs.readFile(filePath, 'utf8');

    // 正则匹配 --- title: ... description: ... ---
    // s 标志位允许 . 匹配换行符
    const regex = /^---\s*?\n([\s\S]*?)\n---\s*?\n/;
    const match = content.match(regex);

    if (match) {
        const frontmatter = match[1];
        const titleMatch = frontmatter.match(/title:\s*(.*)/);
        const descMatch = frontmatter.match(/description:\s*(.*)/);

        if (titleMatch) {
            const title = titleMatch[1].trim();
            const description = descMatch ? descMatch[1].trim() : '';

            // 构造插入内容
            // 保持你要求的换行和空格结构
            const insertion = `\n# ${title}\n\n${description ? `> ${description}\n` : ''}`;

            // 检查是否已经转换过，防止重复运行导致重复插入
            if (!content.includes(`# ${title}`)) {
                const newContent = content.replace(regex, `${match[0]}${insertion}`);
                await fs.writeFile(filePath, newContent, 'utf8');
                console.log(`[Updated] ${path.basename(filePath)}`);
            }
        }
    }
}

// 执行脚本
const targetDir = process.cwd(); // 当前执行脚本的目录
console.log(`🚀 开始扫描目录: ${targetDir}`);
processFiles(targetDir)
    .then(() => console.log('\n✅ 所有文件处理完成！'))
    .catch(err => console.error('\n❌ 运行出错:', err));