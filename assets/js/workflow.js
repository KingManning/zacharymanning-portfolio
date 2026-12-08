// The local SVG stays visible unless the optional animated diagram renders successfully.
const workflowViewport = window.matchMedia("(min-width: 769px)");
const fallback = document.getElementById("workflow-fallback");
const enhanced = document.getElementById("workflow-enhanced");
const lines = document.getElementById("workflow-source").content.textContent.split("\n");
// Remove the HTML indentation while preserving the YAML configuration's nesting.
const indentation = Math.min(...lines.filter(line => line.trim()).map(line => line.search(/\S/)));
const source = lines.map(line => line.slice(indentation)).join("\n").trim();
let started = false;

async function renderWorkflow() {
    if (!workflowViewport.matches || started) return;
    started = true;

    try {
        const { default: mermaid } = await import(
            "https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.esm.min.mjs"
        );
        mermaid.initialize({ startOnLoad: false, suppressErrorRendering: true });
        await document.fonts.ready;
        const { svg } = await mermaid.render("workflow-diagram", source);
        enhanced.innerHTML = svg;
        enhanced.hidden = false;
        fallback.hidden = true;
    } catch {
        // Offline, blocked CDN, or rendering error: keep the readable local SVG.
    }
}

workflowViewport.addEventListener("change", renderWorkflow);
renderWorkflow();
