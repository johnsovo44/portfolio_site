const storageKey = 'vonn-portfolio:recently-read';
const recentlyRead = document.getElementById('recently-read');
const articleList = document.getElementById('article-list');
const articleCard = document.getElementById('article-card');

// Look up the saved story so readers see its current title on their next visit.
try {
    const savedId = localStorage.getItem(storageKey);
    const savedArticle = articles.find((article) => article.id === savedId);

    if (savedArticle) {
        recentlyRead.textContent = savedArticle.title;
    } else if (savedId !== null) {
        // The story is gone, so discard its old bookmark.
        localStorage.removeItem(storageKey);
    }
} catch {
    // If the browser blocks storage, readers can still open stories on this page.
}

if (articles.length === 0) {
    articleList.textContent = 'No articles available.';
}

// Give each story its own copy of the blank card, including its title and paragraph.
for (const article of articles) {
    const card = articleCard.content.firstElementChild.cloneNode(true);

    card.querySelector('summary').textContent = article.title;
    card.querySelector('p').textContent = article.body;

    card.addEventListener('toggle', () => {
        // Opening and closing both trigger this code. Only opening counts as reading.
        if (!card.open) {
            return;
        }

        // Show the title first so readers see it even if saving fails.
        recentlyRead.textContent = article.title;

        try {
            localStorage.setItem(storageKey, article.id);
        } catch {
            // The browser may not remember this choice after a reload.
        }
    });

    articleList.append(card);
}
