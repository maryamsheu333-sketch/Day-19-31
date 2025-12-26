const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const clearBtn = document.getElementById('clear-btn');

// 1. Define initial placeholder content
const defaultMarkdown = `
# Welcome to Markdown!
## Sub-heading here...

You can write **bold** text, *italic* text, or even ~~strikethrough~~.

### List of features:
- Live rendering
- GitHub flavored markdown
- Code blocks like this: \`console.log('Hello World')\`

> "Markdown is the best way to write for the web." - Every developer ever.

\`\`\`javascript
function greet() {
  console.log("Day 19 complete!");
}
\`\`\`
`;

// 2. Function to Update Preview
function updatePreview() {
    const rawValue = editor.value;
    // Use marked library to parse the string into HTML
    preview.innerHTML = marked.parse(rawValue);
    
    // Save to localStorage for persistence
    localStorage.setItem('markdownContent', rawValue);
}

// 3. Handle Events
editor.addEventListener('input', updatePreview);

clearBtn.addEventListener('click', () => {
    if(confirm('Are you sure you want to clear everything?')) {
        editor.value = '';
        updatePreview();
    }
});

// 4. Initialize on Page Load
document.addEventListener('DOMContentLoaded', () => {
    const savedContent = localStorage.getItem('markdownContent');
    
    // Load saved content OR default placeholder
    editor.value = savedContent || defaultMarkdown;
    
    // Initial render
    updatePreview();
});