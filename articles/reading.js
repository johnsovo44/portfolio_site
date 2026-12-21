const storageKey = 'vonn-portfolio:recently-read';
const recentlyRead = document.getElementById('recently-read');
const articleList = document.getElementById('article-list');
const articleCard = document.getElementById('article-card');

try {
    const savedId = localStorage.getItem(storageKey);
    const savedArticle = articles.find((article) => article.id === savedId);

    if (savedArticle) {
        recentlyRead.textContent = savedArticle.title;
    } else if (savedId !== null) {
        localStorage.removeItem(storageKey);
    }
} catch {
    // The page can still track opened articles when browser storage is unavailable.
}

if (articles.length === 0) {
    articleList.textContent = 'No articles available.';
}

for (const article of articles) {
    const card = articleCard.content.firstElementChild.cloneNode(true);
    card.querySelector('summary').textContent = article.title;
    card.querySelector('p').textContent = article.body;

    card.addEventListener('toggle', () => {
        if (!card.open) {
            return;
        }

        recentlyRead.textContent = article.title;

        try {
            localStorage.setItem(storageKey, article.id);
        } catch {
            // The visible title remains available for this page visit.
        }
    });

    articleList.append(card);
}
