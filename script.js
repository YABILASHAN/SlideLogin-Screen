const container = document.getElementById('container');
const loginBtn = document.getElementById('Login');
const registerBtn = document.getElementById('Register');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});
