const entryForm = document.getElementById('entry-form');
const entriesList = document.getElementById('entries-list');
const searchBox = document.getElementById('search-box');
const moodFilter = document.getElementById('mood-filter');
const formTitle = document.getElementById('form-title');

const moodEmoji = {
  Happy: '😄', Excited: '🤩', Grateful: '🙏', Neutral: '😐', Sad: '😢', Anxious: '😰', Angry: '😠',
};

function buildQuery() {
  const params = new URLSearchParams();
  if (searchBox.value) params.set('search', searchBox.value);
  if (moodFilter.value) params.set('mood', moodFilter.value);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

async function loadEntries() {
  const entries = await apiGet('entries', buildQuery());
  entriesList.innerHTML = entries.map((e) => `
    <div class="entry-card">
      <div class="entry-card-header">
        <h3>${moodEmoji[e.mood] || ''} ${e.title}</h3>
      </div>
      <div class="entry-meta">${new Date(e.date).toLocaleString()}</div>
      <div class="entry-content">${e.content}</div>
      ${(e.tags && e.tags.length) ? `<div class="entry-tags">#${e.tags.join(' #')}</div>` : ''}
      <div class="entry-actions">
        <button class="action-btn edit-btn" onclick="editEntry('${e._id}')">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteEntry('${e._id}')">Delete</button>
      </div>
    </div>
  `).join('') || '<p>No entries yet. Write your first one above!</p>';
}

entryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('entry-id').value;
  const tagsRaw = document.getElementById('entry-tags').value;
  const data = {
    title: document.getElementById('entry-title').value,
    mood: document.getElementById('entry-mood').value,
    content: document.getElementById('entry-content').value,
    tags: tagsRaw ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean) : [],
  };
  if (id) await apiUpdate('entries', id, data);
  else await apiCreate('entries', data);
  entryForm.reset();
  document.getElementById('entry-id').value = '';
  formTitle.textContent = 'New Entry';
  await loadEntries();
});

document.getElementById('entry-cancel').addEventListener('click', () => {
  entryForm.reset();
  document.getElementById('entry-id').value = '';
  formTitle.textContent = 'New Entry';
});

async function editEntry(id) {
  const entry = await apiGet(`entries/${id}`);
  document.getElementById('entry-id').value = entry._id;
  document.getElementById('entry-title').value = entry.title;
  document.getElementById('entry-mood').value = entry.mood;
  document.getElementById('entry-tags').value = (entry.tags || []).join(', ');
  document.getElementById('entry-content').value = entry.content;
  formTitle.textContent = 'Edit Entry';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteEntry(id) {
  if (!confirm('Delete this entry?')) return;
  await apiDelete('entries', id);
  await loadEntries();
}

searchBox.addEventListener('input', loadEntries);
moodFilter.addEventListener('change', loadEntries);

loadEntries();
