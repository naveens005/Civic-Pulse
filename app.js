const app = {
    // Start with strictly the login view
    currentViewId: 'view-login',
    sidebarNav: null,

    init() {
        this.sidebarNav = document.getElementById('mainNav');
        this.bindNavigation();
        this.bindCategorySelection();
        this.bindMockSubmit();
        this.bindAccessibility(); // Keyboard navigation wrapper
        
        // Listeners for Auth
        const loginBtn = document.getElementById('doLoginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                this.login();
            });
        }
    },

    bindAccessibility() {
        // Enforce keyboard <Enter> or <Space> clicking for custom interactive components
        document.addEventListener('keydown', (e) => {
            if(e.key === 'Enter' || e.key === ' ') {
                const el = document.activeElement;
                if(el && (
                    el.getAttribute('role') === 'button' ||
                    el.getAttribute('role') === 'tab' ||
                    el.classList.contains('action-card') || 
                    el.classList.contains('c-card') || 
                    el.classList.contains('tab') || 
                    el.classList.contains('cat-card') ||
                    el.classList.contains('trend-item') ||
                    el.classList.contains('setting-item') ||
                    el.classList.contains('nav-item') ||
                    el.classList.contains('p-chip')
                )) {
                    e.preventDefault();
                    el.click();
                }
            }
        });
    },

    login() {
        const loginBtn = document.getElementById('doLoginBtn');
        const origText = loginBtn.innerHTML;
        loginBtn.innerHTML = "Authenticating...";
        
        setTimeout(() => {
            loginBtn.innerHTML = origText;
            
            // Show Navigation
            this.sidebarNav.style.display = ''; 
            
            // Re-bind bottom nav internal active state to HOME
            document.querySelectorAll('.bottom-nav .nav-item').forEach(b => {
                b.classList.remove('active');
                b.removeAttribute('aria-current');
                if(b.getAttribute('data-target') === 'view-home') {
                    b.classList.add('active');
                    b.setAttribute('aria-current', 'page');
                }
            });

            // Route user directly to home page safely
            this.navigate('view-home');
            
        }, 800);
    },
    
    logout() {
        this.sidebarNav.style.display = 'none';
        this.navigate('view-login');
        
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPass').value = '';
    },

    bindNavigation() {
        const navBtns = document.querySelectorAll('.bottom-nav .nav-item');
        navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetId = btn.getAttribute('data-target');
                if (targetId === this.currentViewId) return;

                // Update UI state
                navBtns.forEach(b => {
                    b.classList.remove('active');
                    b.removeAttribute('aria-current');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-current', 'page');

                this.navigate(targetId);
            });
        });
    },

    navigate(targetId) {
        const currentView = document.getElementById(this.currentViewId);
        const targetView = document.getElementById(targetId);
        
        const viewsList = ['view-login', 'view-home', 'view-report', 'view-complaints', 'view-dashboard', 'view-profile'];
        const isForward = viewsList.indexOf(targetId) > viewsList.indexOf(this.currentViewId);
        
        targetView.style.transform = isForward ? 'translateX(20px)' : 'translateX(-20px)';
        
        currentView.classList.remove('active');
        currentView.classList.add(isForward ? 'slide-left' : 'slide-right');

        setTimeout(() => {
            targetView.classList.add('active');
            
            currentView.classList.remove('slide-left');
            currentView.classList.remove('slide-right');
            currentView.style.transform = '';

            this.currentViewId = targetId;
        }, 50);

        // Update nav buttons fallback
        document.querySelectorAll('.bottom-nav .nav-item').forEach(b => {
            if(b.getAttribute('data-target') === targetId) {
                b.classList.add('active');
                b.setAttribute('aria-current', 'page');
            } else if (targetId !== 'view-login') {
                b.classList.remove('active');
                b.removeAttribute('aria-current');
            }
        });
    },

    openDetail() {
        document.getElementById('view-detail').classList.add('active');
        document.querySelector('.detail-content').focus(); // Move focus for screen readers
    },

    closeDetail() {
        document.getElementById('view-detail').classList.remove('active');
    },

    bindCategorySelection() {
        const catCards = document.querySelectorAll('.cat-card');
        catCards.forEach(card => card.addEventListener('click', () => {
            catCards.forEach(c => {
                c.classList.remove('active');
                c.setAttribute('aria-pressed', 'false');
            });
            card.classList.add('active');
            card.setAttribute('aria-pressed', 'true');
        }));

        const pChips = document.querySelectorAll('.p-chip');
        pChips.forEach(chip => chip.addEventListener('click', () => {
            pChips.forEach(c => {
                c.classList.remove('active');
                c.setAttribute('aria-pressed', 'false');
            });
            chip.classList.add('active');
            chip.setAttribute('aria-pressed', 'true');
        }));

        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => tab.addEventListener('click', () => {
            tabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        }));
    },

    bindMockSubmit() {
        const btn = document.getElementById('submitReportBtn');
        if(!btn) return;
        
        btn.addEventListener('click', () => {
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Submitting...';
            setTimeout(() => {
                alert("Report successfully submitted to the authorities.");
                btn.innerHTML = originalText;
                this.navigate('view-complaints'); // Push to complaints
            }, 1000);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
