
function isAuthenticated() {
    const userData = localStorage.getItem('taskmaster_user');
    if (!userData) return false;
    
    try {
        const user = JSON.parse(userData);
        return user && user.loggedIn === true;
    } catch (e) {
        return false;
    }
}

function getCurrentUser() {
    const userData = localStorage.getItem('taskmaster_user');
    if (!userData) return null;
    
    try {
        return JSON.parse(userData);
    } catch (e) {
        return null;
    }
}

function saveUser(userData) {
    localStorage.setItem('taskmaster_user', JSON.stringify(userData));
}

function logoutUser() {
    localStorage.removeItem('taskmaster_user');
    window.location.href = 'index.html';
}

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}


function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isAuthenticated,
        getCurrentUser,
        saveUser,
        logoutUser,
        formatDate,
        getGreeting
    };
}