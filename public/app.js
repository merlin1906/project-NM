const apiBase = '/api/posts';

async function fetchPosts() {
  const res = await fetch(apiBase);
  const posts = await res.json();
  const list = document.getElementById('posts-list');
  list.innerHTML = '';
  posts.forEach(p => {
    const el = document.createElement('div');
    el.className = 'post';
    el.innerHTML = `<div class="meta">${new Date(p.createdAt).toLocaleString()}</div>
                    <h3>${escapeHtml(p.title)}</h3>
                    <p>${escapeHtml(p.content)}</p>
                    <button data-id="${p._id}" class="delete">Delete</button>`;
    list.appendChild(el);
  });
  document.querySelectorAll('.delete').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = e.target.dataset.id;
      await fetch(apiBase + '/' + id, { method: 'DELETE' });
      fetchPosts();
    });
  });
}

function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

document.getElementById('publish').addEventListener('click', async () => {
  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();
  if (!title || !content) { alert('title and content required'); return; }
  await fetch(apiBase, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ title, content })
  });
  document.getElementById('title').value = '';
  document.getElementById('content').value = '';
  fetchPosts();
});

// initial load
fetchPosts();
