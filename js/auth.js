// Simulated User Database (Local Storage)
// Structure: { users: [{ id, name, password }], currentUser: { id, name } }

document.addEventListener('DOMContentLoaded', () => {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // UI Tab Switching
    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    });

    registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Check if user is already logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        window.location.href = 'dashboard.html';
    }

    // Initialize blank users list if none exists
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }

    // Handle Registration
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value;
        const id = document.getElementById('regId').value;
        const password = document.getElementById('regPassword').value;
        const msgEl = document.getElementById('regMessage');

        const users = JSON.parse(localStorage.getItem('users'));
        
        // Simple validation
        if (users.find(u => u.id === id)) {
            msgEl.textContent = 'User ID already exists.';
            msgEl.className = 'feedback-msg error-msg';
            return;
        }

        users.push({ id, name, password });
        localStorage.setItem('users', JSON.stringify(users));
        
        msgEl.textContent = 'Registration successful! Please login.';
        msgEl.className = 'feedback-msg success-msg';
        registerForm.reset();
        
        setTimeout(() => loginTab.click(), 1500);
    });

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const id = document.getElementById('loginUsername').value;
        const psw = document.getElementById('loginPassword').value;
        const msgEl = document.getElementById('loginError');

        const users = JSON.parse(localStorage.getItem('users'));
        const user = users.find(u => u.id === id && u.password === psw);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify({ id: user.id, name: user.name }));
            window.location.href = 'dashboard.html';
        } else {
            msgEl.textContent = 'Invalid ID or Password.';
        }
    });
});
