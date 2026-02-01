// Format and display current date
function setDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    document.getElementById('current-date').textContent = today;
  }
  
  // Load and display articles
  async function loadArticles() {
    const response = await fetch('data/articles.json');
    const articles = await response.json();
  
    // Sort by date, newest first
    articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  
    // Featured article (first/newest)
    const featured = articles[0];
    const featuredContainer = document.getElementById('featured');
  
    featuredContainer.innerHTML = `
      <article>
        <span class="category">${featured.category}</span>
        <h2><a href="article.html?id=${featured.id}">${featured.title}</a></h2>
        <p class="meta">By ${featured.author} · ${formatDate(featured.date)}</p>
        <p class="summary">${featured.summary}</p>
      </article>
    `;
  
    // Remaining articles in grid
    const gridContainer = document.getElementById('news-grid');
    const remaining = articles.slice(1);
  
    remaining.forEach(article => {
      gridContainer.innerHTML += `
        <article>
          <span class="category">${article.category}</span>
          <h3><a href="article.html?id=${article.id}">${article.title}</a></h3>
          <p class="meta">By ${article.author} · ${formatDate(article.date)}</p>
          <p class="summary">${article.summary}</p>
        </article>
      `;
    });
  }
  
  function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }
  
  // Initialize
  setDate();
  loadArticles();
  