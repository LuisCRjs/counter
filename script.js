const output = document.querySelector('#count');
const btn = document.querySelector('#btn');

let count = Number(localStorage.getItem('count')) || 0;
output.textContent = count;

btn.addEventListener('click', () => {
    count++;
    output.textContent = count;
    localStorage.setItem('count', count);
});