document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const preview = document.getElementById('preview');
    const clearBtn = document.getElementById('clear-btn');

    // Default markdown content
    const defaultMarkdown = `# Welcome to my Markdown Previewer!

## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is multi-line code:

function anotherExample(firstLine, lastLine) {
  if (firstLine == '\`\`\`' && lastLine == '\`\`\`') {
    return multiLineCode;
  }
}
\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also [links](https://www.freecodecamp.org), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.


1. And there are numbered lists too.
1. Use just 1s if you want!
1. And last but not least, let's not forget embedded images:

![Markdown Logo](https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg)
`;

    // Initialize the parser
    marked.setOptions({
        breaks: true, // Add <br> on a single line break
        gfm: true     // GitHub Flavored Markdown
    });

    function updatePreview() {
        const markdownText = editor.value;
        const rawHtml = marked.parse(markdownText);
        const safeHtml = DOMPurify.sanitize(rawHtml);
        preview.innerHTML = safeHtml;
    }

    // Event listeners
    editor.addEventListener('input', updatePreview);

    clearBtn.addEventListener('click', () => {
        editor.value = '';
        updatePreview();
        editor.focus();
    });

    // Set initial content and render
    editor.value = defaultMarkdown;
    updatePreview();
});
