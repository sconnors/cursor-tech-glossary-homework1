// Glossary data
const glossaryEntries = [
    {
        term: "React",
        description: "A JavaScript library for building user interfaces, particularly single-page applications, using a component-based architecture and virtual DOM.",
        tags: ["Frontend", "Framework", "JavaScript"]
    },
    {
        term: "Virtual DOM",
        description: "A programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM, enabling efficient updates and rendering.",
        tags: ["Frontend", "Performance", "React"]
    },
    {
        term: "Component",
        description: "A reusable, self-contained piece of UI that encapsulates its own structure, styling, and behavior, promoting code reusability and maintainability.",
        tags: ["Frontend", "Architecture", "React"]
    },
    {
        term: "State Management",
        description: "The process of managing and synchronizing application state across components, often using libraries like Redux, Zustand, or Context API.",
        tags: ["Frontend", "Architecture", "React"]
    },
    {
        term: "SPA",
        description: "Single Page Application - a web application that loads a single HTML page and dynamically updates content without full page reloads.",
        tags: ["Frontend", "Architecture", "Web Development"]
    },
    {
        term: "CSS-in-JS",
        description: "A styling approach where CSS is written using JavaScript, allowing scoped styles, dynamic styling, and better component encapsulation.",
        tags: ["Frontend", "Styling", "React"]
    },
    {
        term: "TypeScript",
        description: "A typed superset of JavaScript that compiles to plain JavaScript, adding static type definitions to catch errors early in development.",
        tags: ["Frontend", "Programming", "Type Safety"]
    },
    {
        term: "JSX",
        description: "JavaScript XML - a syntax extension that allows writing HTML-like code in JavaScript, making it easier to describe UI components.",
        tags: ["Frontend", "React", "Syntax"]
    }
];

// Tag color mapping
const tagColors = {
    "Frontend": "bg-emerald-100 text-emerald-800",
    "Framework": "bg-blue-100 text-blue-800",
    "JavaScript": "bg-yellow-100 text-yellow-800",
    "Performance": "bg-green-100 text-green-800",
    "React": "bg-cyan-100 text-cyan-800",
    "Architecture": "bg-pink-100 text-pink-800",
    "Web Development": "bg-indigo-100 text-indigo-800",
    "Styling": "bg-purple-100 text-purple-800",
    "Programming": "bg-violet-100 text-violet-800",
    "Type Safety": "bg-rose-100 text-rose-800",
    "Syntax": "bg-orange-100 text-orange-800"
};

// Get color class for a tag
function getTagColor(tag) {
    return tagColors[tag] || "bg-gray-100 text-gray-800";
}

// Filter glossary entries by search term
function filterGlossary(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
        return glossaryEntries;
    }
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return glossaryEntries.filter(entry => {
        // Check if search term matches term
        if (entry.term.toLowerCase().includes(lowerSearchTerm)) {
            return true;
        }
        
        // Check if search term matches description
        if (entry.description.toLowerCase().includes(lowerSearchTerm)) {
            return true;
        }
        
        // Check if search term matches any tag
        if (entry.tags.some(tag => tag.toLowerCase().includes(lowerSearchTerm))) {
            return true;
        }
        
        return false;
    });
}

// Render a single glossary entry
function renderEntry(entry) {
    const tagsHtml = entry.tags.map(tag => 
        `<span class="tag ${getTagColor(tag)}">${tag}</span>`
    ).join(' ');

    return `
        <article class="glossary-entry bg-white rounded-lg shadow-md p-4 col-span-12 md:col-span-6 lg:col-span-3 transition-transform duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-lg">
            <h2 class="text-2xl font-semibold text-gray-900 mb-2">${entry.term}</h2>
            <p class="text-gray-700 mb-4">${entry.description}</p>
            <div class="flex flex-wrap gap-2">
                ${tagsHtml}
            </div>
        </article>
    `;
}

// Render all glossary entries
function renderGlossary(entries = null) {
    const container = document.getElementById('glossary-container');
    if (!container) return;

    const entriesToRender = entries || glossaryEntries;
    const entriesHtml = entriesToRender.map(entry => renderEntry(entry)).join('');
    container.innerHTML = entriesHtml;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    renderGlossary();
    
    // Add search input event listener
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value;
            const filteredEntries = filterGlossary(searchTerm);
            renderGlossary(filteredEntries);
        });
    }
});

// Export for testing
// export { filterGlossary, glossaryEntries };
