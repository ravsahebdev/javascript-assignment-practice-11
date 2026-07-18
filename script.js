// -----------------------------------------------------------
// Q1 - Change Heading Text
// -----------------------------------------------------------
document.getElementById('q1-btn').addEventListener('click', function () {
    document.getElementById('q1-title').textContent = 'Welcome to JavaScript DOM';
});

// -----------------------------------------------------------
// Q2 - Change Background Color
// -----------------------------------------------------------
document.getElementById('q2-btn').addEventListener('click', function () {
    document.getElementById('q2-box').style.backgroundColor = 'lightblue';
});

// -----------------------------------------------------------
// Q3 - Display Input Value
// -----------------------------------------------------------
document.getElementById('q3-btn').addEventListener('click', function () {
    const val = document.getElementById('q3-username').value;
    document.getElementById('q3-output').textContent = val || '—';
});

// -----------------------------------------------------------
// Q4 - Hide and Show Text
// -----------------------------------------------------------
let q4Hidden = false;
document.getElementById('q4-btn').addEventListener('click', function () {
    const msg = document.getElementById('q4-message');
    msg.style.display = q4Hidden ? 'block' : 'none';
    q4Hidden = !q4Hidden;
});

// -----------------------------------------------------------
// Q5 - Add New List Item
// -----------------------------------------------------------
document.getElementById('q5-btn').addEventListener('click', function () {
    const li = document.createElement('li');
    li.textContent = 'Banana';
    document.getElementById('q5-list').appendChild(li);
});

// -----------------------------------------------------------
// Q6 - Remove a Card
// -----------------------------------------------------------
document.getElementById('q6-btn').addEventListener('click', function () {
    this.closest('.card').remove();
});

// -----------------------------------------------------------
// Q7 - Counter App
// -----------------------------------------------------------
let count = 0;
const q7Count = document.getElementById('q7-count');
document.getElementById('q7-plus').addEventListener('click', function () {
    q7Count.textContent = ++count;
});
document.getElementById('q7-minus').addEventListener('click', function () {
    q7Count.textContent = --count;
});

// -----------------------------------------------------------
// Q8 - Live Character Counter
// -----------------------------------------------------------
const q8Textarea = document.getElementById('q8-textarea');
const q8Count = document.getElementById('q8-count');
q8Textarea.addEventListener('input', function () {
    q8Count.textContent = 'Characters: ' + this.value.length;
});

// -----------------------------------------------------------
// Q9 - Todo List
// -----------------------------------------------------------
document.getElementById('q9-btn').addEventListener('click', function () {
    const input = document.getElementById('q9-input');
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.textContent = text;
    document.getElementById('q9-list').appendChild(li);
    input.value = '';
});

// -----------------------------------------------------------
// Q10 - Image Gallery
// -----------------------------------------------------------
const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4'];
let slideIdx = 0;
const q10Img = document.getElementById('q10-image');
document.getElementById('q10-btn').addEventListener('click', function () {
    slideIdx = (slideIdx + 1) % slides.length;
    q10Img.textContent = slides[slideIdx];
});

// -----------------------------------------------------------
// Q11 - Dark Mode Toggle
// -----------------------------------------------------------
document.getElementById('q11-btn').addEventListener('click', function () {
    document.body.classList.toggle('light-mode');
    this.textContent = document.body.classList.contains('light-mode') ?
        '☀️ Light Mode' :
        '🌙 Dark Mode';
});

// -----------------------------------------------------------
// Q12 - Mini Student Manager
// -----------------------------------------------------------
let students = [];
let nextId = 1;
const q12Name = document.getElementById('q12-name');
const q12Course = document.getElementById('q12-course');
const q12Container = document.getElementById('q12-students');
const q12Total = document.getElementById('q12-total');

function renderStudents() {
    q12Container.innerHTML = '';
    students.forEach(s => {
        const card = document.createElement('div');
        card.className = 'student-card';

        const info = document.createElement('div');
        info.className = 'who';
        info.innerHTML = `<b>${s.name}</b><span>${s.course}</span>`;

        const del = document.createElement('button');
        del.className = 'btn btn-ghost';
        del.textContent = 'Delete';
        del.addEventListener('click', function () {
            students = students.filter(st => st.id !== s.id);
            renderStudents();
        });

        card.appendChild(info);
        card.appendChild(del);
        q12Container.appendChild(card);
    });
    q12Total.textContent = 'Total Students: ' + students.length;
}

document.getElementById('q12-btn').addEventListener('click', function () {
    const name = q12Name.value.trim();
    const course = q12Course.value.trim();
    if (!name || !course) return;
    students.push({ id: nextId++, name, course });
    q12Name.value = '';
    q12Course.value = '';
    renderStudents();
});

renderStudents(); 