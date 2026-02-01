async function loadArticles() {
    const response = await fetch('data/articles.json');
    const articles = await response.json();
  
    const container = document.getElementById('news-feed');
  
    articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  
    articles.forEach(article => {
      container.innerHTML += `
        <article class="news-item">
          <span class="category">${article.category}</span>
          <h2><a href="article.html?id=${article.id}">${article.title}</a></h2>
          <time>${article.date}</time>
          <p>${article.summary}</p>
        </article>
      `;
    });
  }
  
  loadArticles();
  