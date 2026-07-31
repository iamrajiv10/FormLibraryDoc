const fs = require('fs');
const path = require('path');

const fieldsDir = path.join(__dirname, 'src', 'pages', 'Fields');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;

    // We want to replace patterns like:
    // <Typography variant="h5" sx={{...}}>
    //     propertyName
    // </Typography>
    // <ContentBlock>
    //     ...description...
    // </ContentBlock>
    // <CodeBlock language="jsx" snippet={...} fullCode={...} />
    
    // This regex looks for Typography with h5, optionally followed by ContentBlock and/or LivePreview, and ends with CodeBlock or just ContentBlock.
    // It's a bit too complex for simple regex. We can just tell the user that we are using the tools to update standard properties one by one, or we can use a more robust regex.

    // A simpler approach: use a regex that captures the title from Typography h5, description from ContentBlock, and snippet/fullCode from CodeBlock.
    const propertyPattern = /<Typography[^>]*variant="h5"[^>]*>[\s\S]*?(?:{|\s)([a-zA-Z]+)[\s\S]*?<\/Typography>\s*(?:<ContentBlock>([\s\S]*?)<\/ContentBlock>)?\s*(?:<LivePreview>([\s\S]*?)<\/LivePreview>)?\s*(?:<CodeBlock[^>]*snippet={([^}]+)}[^>]*fullCode={([^}]+)}[^>]*\/>)?/g;

    content = content.replace(propertyPattern, (match, title, description, livePreview, snippet, fullCode) => {
        let propStr = `<PropertyExample\n  title="${title.trim()}"\n`;
        if (description) {
            propStr += `  description={<>\n${description}\n  }\n`;
        }
        if (snippet) {
            propStr += `  snippet={${snippet}}\n`;
        }
        if (fullCode) {
            propStr += `  fullCode={${fullCode}}\n`;
        }
        propStr += `>`;
        if (livePreview) {
            propStr += `\n  ${livePreview}\n`;
        }
        propStr += `\n</PropertyExample>`;
        return propStr;
    });

    if (content !== original) {
        // Also ensure PropertyExample is imported
        if (!content.includes('PropertyExample,')) {
            content = content.replace('PropsTable,', 'PropsTable,\n    PropertyExample,');
        }
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log('Updated ' + filePath);
    }
}

function traverse(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            traverse(fullPath);
        } else if (fullPath.endsWith('.jsx') && !fullPath.includes('NumberField')) {
            processFile(fullPath);
        }
    }
}

traverse(fieldsDir);
