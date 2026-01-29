const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'vitspect-mern');
const extensions = ['.js', '.jsx', '.css', '.html'];
const excludeDirs = ['node_modules', '.git', 'dist', 'build'];

function removeComments(content, ext) {
    if (ext === '.html') {
        // Remove HTML comments <!-- ... -->
        return content.replace(/<!--[\s\S]*?-->/g, '');
    } else if (ext === '.css') {
        // Remove CSS comments /* ... */
        return content.replace(/\/\*[\s\S]*?\*\//g, '');
    } else {
        // JS/JSX: Handle // and /* */, carefully skipping strings
        // Captures:
        // 1: Double quotes
        // 4: Single quotes
        // 7: Backticks
        // 10: Single line comment // ...
        // 11: Multi line comment /* ... */
        const regex = /("([^"\\]*(\\.[^"\\]*)*)"|'([^'\\]*(\\.[^'\\]*)*)'|`([^`\\]*(\\.[^`\\]*)*)`)|(\/\/.*)|(\/\*[\s\S]*?\*\/)/g;

        return content.replace(regex, (match, double, d1, d2, single, s1, s2, backtick, b1, b2, line, block) => {
            if (double || single || backtick) return match; // Keep strings
            return ''; // Remove comments
        });
    }
}

function processDirectory(directory) {
    if (!fs.existsSync(directory)) {
        console.log(`Directory not found: ${directory}`);
        return;
    }

    const files = fs.readdirSync(directory);

    files.forEach(file => {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            if (!excludeDirs.includes(file)) {
                processDirectory(fullPath);
            }
        } else {
            const ext = path.extname(file).toLowerCase();
            if (extensions.includes(ext)) {
                const content = fs.readFileSync(fullPath, 'utf8');
                const cleaned = removeComments(content, ext);
                if (content !== cleaned) {
                    fs.writeFileSync(fullPath, cleaned, 'utf8');
                    console.log(`Cleaned: ${fullPath}`);
                }
            }
        }
    });
}

console.log('Starting comment removal...');
processDirectory(targetDir);
console.log('Comment removal complete.');
