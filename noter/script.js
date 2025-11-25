const form = document.getElementById('noteForm');
const notesSection = document.querySelector('.notes-section');
const modeSwitch = document.getElementById('modeSwitch');
const lightIcon = document.getElementById('lightIcon');
const darkIcon = document.getElementById('darkIcon');

let editIndex = null;

let notes = JSON.parse(localStorage.getItem('notes')) || [];

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('Service Worker Registered'));
  });
}

if(localStorage.getItem('mode') === 'dark') {
  document.body.classList.add('dark-mode');
} else {
  document.body.classList.remove('dark-mode');
}

function updateIcon() {
  if(document.body.classList.contains('dark-mode')) {
    darkIcon.style.display = 'block';
    lightIcon.style.display = 'none';
  } else {
    darkIcon.style.display = 'none';
    lightIcon.style.display = 'block';
  }
}
updateIcon();

modeSwitch.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  updateIcon();
  
  if(document.body.classList.contains('dark-mode')){
    localStorage.setItem('mode','dark');
  } else {
    localStorage.setItem('mode','light');
  }
});

function displayNotes() {
  notesSection.innerHTML = '';
  notes.forEach((note, index) => {
    const noteDiv = document.createElement('div');
    noteDiv.classList.add('note');

    const noteTitle = document.createElement('h2');
    noteTitle.textContent = note.title;

    const noteContent = document.createElement('p');
    noteContent.textContent = note.content;

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      document.getElementById('noteTitle').value = note.title;
      document.getElementById('noteContent').value = note.content;
      editIndex = index;
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      notes.splice(index, 1);
      localStorage.setItem('notes', JSON.stringify(notes));
      displayNotes();
    });

    noteDiv.appendChild(noteTitle);
    noteDiv.appendChild(noteContent);
    noteDiv.appendChild(editBtn);
    noteDiv.appendChild(deleteBtn);

    notesSection.appendChild(noteDiv);
  });
}
displayNotes();

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('noteTitle').value;
  const content = document.getElementById('noteContent').value;

  if(editIndex !== null) {
    notes[editIndex] = { title, content };
    editIndex = null;
  } else {
    notes.push({ title, content });
  }

  localStorage.setItem('notes', JSON.stringify(notes));
  form.reset();
  displayNotes();
});
