let userData = null;

try {
    userData = JSON.parse(localStorage.getItem('taskmaster_user'));
} catch (e) {
    console.error('Error parsing user data:', e);
}

if (!userData || !userData.loggedIn) {
    window.location.href = 'index.html';
}

class AppSidebar extends HTMLElement {
    connectedCallback() {
        const template = document.getElementById('sidebar-template');
        this.appendChild(template.content.cloneNode(true));
        this.renderNav();
        this.attachEvents();
        this.updateUserInfo();
    }

  updateUserInfo() {
    const displayName = (userData && (userData.fullName || userData.name)) || 'Nancy Karimi';
    const email = (userData && userData.email) || 'kariminancy097@gmail.com';
    const avatarInitial = displayName.charAt(0).toUpperCase();

    const nameEl = this.querySelector('[data-user-name]');
    const emailEl = this.querySelector('[data-user-email]');
    const avatarEl = this.querySelector('[data-user-avatar]');

    if (nameEl) nameEl.textContent = displayName;
    if (emailEl) emailEl.textContent = email;
    if (avatarEl) avatarEl.textContent = avatarInitial;
}


    renderNav() {
        const navItems = [
            { icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z', name: 'Dashboard', active: true },
            { icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01', name: 'Tasks' },
            { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', name: 'Community' },
            { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', name: 'Expenses' },
            { icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', name: 'Notes' },
            { icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z', name: 'Settings' }
        ];

        const nav = this.querySelector('[data-nav]');
        navItems.forEach(item => {
            const navItem = document.createElement('div');
            navItem.className = `nav-item ${item.active ? 'active' : ''}`;
            navItem.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}" />
                </svg>
                ${item.name}
            `;
            nav.appendChild(navItem);
        });
    }

    attachEvents() {
        const logoutBtn = this.querySelector('[data-logout]');
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('taskmaster_user');
            window.location.href = 'index.html';
        });
    }
}

customElements.define('app-sidebar', AppSidebar);

class StatCard extends HTMLElement {
    static get observedAttributes() {
        return ['title', 'value', 'subtitle', 'icon-bg', 'icon'];
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const template = document.getElementById('stat-card-template');
        this.innerHTML = '';
        this.appendChild(template.content.cloneNode(true));

        this.querySelector('[data-title]').textContent = this.getAttribute('title');
        this.querySelector('[data-value]').textContent = this.getAttribute('value');
        this.querySelector('[data-subtitle]').textContent = this.getAttribute('subtitle');
        
        const iconContainer = this.querySelector('[data-icon-container]');
        iconContainer.style.background = this.getAttribute('icon-bg');
        iconContainer.innerHTML = this.getIcon(this.getAttribute('icon'));
    }

    getIcon(type) {
        const icons = {
            task: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>',
            expense: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
            note: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
            chart: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>'
        };
        return icons[type] || icons.task;
    }
}

customElements.define('stat-card', StatCard);

// Web Component: Action Card
class ActionCard extends HTMLElement {
    static get observedAttributes() {
        return ['title', 'subtitle', 'icon-bg', 'icon-color', 'icon'];
    }

    connectedCallback() {
        this.render();
        this.addEventListener('click', () => {
            alert(`${this.getAttribute('title')} feature coming soon!`);
        });
    }

    render() {
        const template = document.getElementById('action-card-template');
        this.innerHTML = '';
        this.appendChild(template.content.cloneNode(true));

        this.querySelector('[data-action-title]').textContent = this.getAttribute('title');
        this.querySelector('[data-action-subtitle]').textContent = this.getAttribute('subtitle');
        
        const iconEl = this.querySelector('[data-action-icon]');
        iconEl.style.background = this.getAttribute('icon-bg');
        iconEl.innerHTML = this.getIcon(this.getAttribute('icon'), this.getAttribute('icon-color'));
    }

    getIcon(type, color) {
        const icons = {
            task: `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>`,
            expense: `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
            note: `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`
        };
        return icons[type] || icons.task;
    }
}

customElements.define('action-card', ActionCard);

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('dashboard-app');
    
    const sidebar = document.createElement('app-sidebar');
    app.appendChild(sidebar);

    const hour = new Date().getHours();
    let greetingText = 'Good morning';
    if (hour >= 12 && hour < 18) greetingText = 'Good afternoon';
    else if (hour >= 18) greetingText = 'Good evening';

    const displayName = (userData && (userData.fullName || userData.name)) || 'Nancy Karimi';
    const displayEmail = (userData && userData.email) || 'kariminancy097@gmail.com';
    const avatarInitial = (displayName && displayName.charAt(0)) ? displayName.charAt(0).toUpperCase() : 'N';

    const main = document.createElement('main');
    main.className = 'main-content';
    main.innerHTML = `
            <h1 class="greeting">${greetingText}, ${displayName}!</h1>
        <p class="subheading">Here's what's happening with your productivity today</p>
        
        <div class="stats-grid">
            <stat-card title="Active Tasks" value="0" subtitle="0 completed" icon="task" icon-bg="#3b82f6"></stat-card>
            <stat-card title="Total Expenses" value="$0.00" subtitle="This period" icon="expense" icon-bg="#14b8a6"></stat-card>
            <stat-card title="Total Notes" value="0" subtitle="Saved notes" icon="note" icon-bg="#10b981"></stat-card>
            <stat-card title="Completion Rate" value="0%" subtitle="Task completion" icon="chart" icon-bg="#8b5cf6"></stat-card>
        </div>
        
        <div class="content-grid">
            <div class="section-card">
                <div class="section-header">
                    <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <h2 class="section-title">Recent Tasks</h2>
                </div>
                <div class="empty-state">
                    <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                    </svg>
                    <p class="empty-text">No tasks yet</p>
                </div>
            </div>
            
            <div class="section-card">
                <div class="section-header">
                    <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    <h2 class="section-title">Quick Actions</h2>
                </div>
                <div class="actions-list">
                    <action-card title="Create New Task" subtitle="Add a task to your list" icon="task" icon-bg="#e0f2fe" icon-color="#3b82f6"></action-card>
                    <action-card title="Track Expense" subtitle="Record a new expense" icon="expense" icon-bg="#ccfbf1" icon-color="#14b8a6"></action-card>
                    <action-card title="Write Note" subtitle="Capture your thoughts" icon="note" icon-bg="#d1fae5" icon-color="#10b981"></action-card>
                </div>
            </div>
        </div>
    `;
    
    app.appendChild(main);
});

(function(){
  const el = document.querySelector('app-sidebar')?.querySelector('[data-user-name]');
  if (!el) return 'no name el';
  const cs = getComputedStyle(el);
  return { text: el.textContent, display: cs.display, visibility: cs.visibility, color: cs.color, opacity: cs.opacity };
})();