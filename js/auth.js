const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const submitBtn = document.getElementById('submitBtn');
const helpBtn = document.getElementById('helpBtn');
const mainTitle = document.getElementById('mainTitle');
const mainSubtitle = document.getElementById('mainSubtitle');
const nameGroup = document.getElementById('nameGroup');
const passwordHint = document.getElementById('passwordHint');

let activeMode = 'login';

loginTab.addEventListener('click', () => {
    activeMode = 'login';
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    mainTitle.textContent = 'Welcome Back!';
    mainSubtitle.textContent = 'Enter your details to access your account';
    nameGroup.style.display = 'none';
    passwordHint.style.display = 'none';
    submitBtn.textContent = 'Next Step';
});

signupTab.addEventListener('click', () => {
    activeMode = 'signup';
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    mainTitle.textContent = 'Join TaskMaster';
    mainSubtitle.textContent = 'Create an account to boost your productivity';
    nameGroup.style.display = 'block';
    passwordHint.style.display = 'block';
    submitBtn.textContent = 'Create Account';
});

submitBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (activeMode === 'signup' && !name) {
        alert('Please enter your full name');
        nameInput.focus();
        return;
    }

    if (!email || !password) {
        alert('Please fill in all fields');
        if (!email) emailInput.focus();
        else passwordInput.focus();
        return;
    }

    if (!email.includes('@')) {
        alert('Please enter a valid email address');
        emailInput.focus();
        return;
    }

    if (activeMode === 'signup' && password.length < 6) {
        alert('Password must be at least 6 characters long');
        passwordInput.focus();
        return;
    }

    const firstName = activeMode === 'signup' && name ? name.split(' ')[0] : email.split('@')[0];

    const userData = {
        name: firstName,
        fullName: name || firstName,
        email: email,
        loggedIn: true,
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('taskmaster_user', JSON.stringify(userData));
    window.location.href = 'dashboard.html';
});

helpBtn.addEventListener('click', () => {
    alert('Need help? Contact support at support@taskmaster.com');
});

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitBtn.click();
});