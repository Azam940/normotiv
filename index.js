const div = document.querySelector('#container')
const btn = document.querySelector('button')
btn.addEventListener("click", () => {
    div.style.backgroundColor = 'green'
})
const p = document.querySelector('#p')
p.addEventListener("mouseover", () => {
    p.style.color = 'red'
})
p.addEventListener("mouseout", () => {
    p.style.color = 'black'
})

const myDiv = document.getElementById('myDiv');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    myDiv.classList.toggle('highlight');
});

const img = document.getElementById('myImage');
const toggleImg = document.getElementById('toggleImgBtn');

toggleImg.addEventListener('click', () => {
    if (img.style.display === 'none') {
        img.style.display = 'block';
    } else {
        img.style.display = 'none';
    }
});
const inp = document.querySelector('#input')


inp.addEventListener('input', () => {
    if (inp.value.length > 5) {
        inp.style.border = '2px solid green';
    } else {
        inp.style.border = '2px solid red';
    }
});


const btn1 = document.querySelector('#btn1')
const btn2 = document.querySelector('#btn2')
const btn3 = document.querySelector('#btn3')
const div1 = document.querySelector('.div1')

btn1.addEventListener('click', () => {
    div1.style.background = 'red'
})
btn2.addEventListener('click', () => {
    div1.style.background = 'green'
})
btn3.addEventListener('click', () => {
    div1.style.background = 'blue'
})

const togglBtn = document.getElementById('toggleBtn');
const body = document.body;

togglBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    
    const icon = togglBtn.querySelector('.icon');
    icon.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
});
