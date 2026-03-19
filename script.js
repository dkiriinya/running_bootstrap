const STORAGE_KEY = 'ideaMachine.ideas';

const ideaForm = document.getElementById('idea-form');
const ideaInput = document.getElementById('idea-input');
const ideaList = document.getElementById('idea-list');

function getStoredIdeas() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function setStoredIdeas(ideas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
}

function renderIdeas() {
  const ideas = getStoredIdeas();
  ideaList.innerHTML = '';

  if (ideas.length === 0) {
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = '<td colspan="3" class="text-center text-muted">No ideas yet; add one!</td>';
    ideaList.appendChild(emptyRow);
    return;
  }

  ideas.forEach((idea, index) => {
    const row = document.createElement('tr');

    const idxCell = document.createElement('td');
    idxCell.textContent = index + 1;

    const descCell = document.createElement('td');
    descCell.textContent = idea.description;

    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.className = 'btn btn-danger btn-sm';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteIdea(idea.id));
    actionCell.appendChild(deleteButton);

    row.appendChild(idxCell);
    row.appendChild(descCell);
    row.appendChild(actionCell);
    ideaList.appendChild(row);
  });
}

function addIdea(description) {
  const trimmed = description.trim();
  if (!trimmed) return;

  const ideas = getStoredIdeas();
  ideas.push({ id: Date.now().toString(), description: trimmed });
  setStoredIdeas(ideas);
  renderIdeas();
}

function deleteIdea(id) {
  const ideas = getStoredIdeas().filter((idea) => idea.id !== id);
  setStoredIdeas(ideas);
  renderIdeas();
}

ideaForm.addEventListener('submit', (event) => {
  event.preventDefault();
  addIdea(ideaInput.value);
  ideaInput.value = '';
  ideaInput.focus();
});

window.addEventListener('DOMContentLoaded', renderIdeas);
