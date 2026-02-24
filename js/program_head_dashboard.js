// ========================================
// Program Head Dashboard JavaScript
// ========================================
import { supabase } from './supabase.js';

// ========================================
// Auth Guard - Redirect if not logged in
// ========================================
async function checkAuth() {
    const loadingOverlay = document.getElementById('loadingOverlay');

    try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error || !session) {
            window.location.href = './login.html';
            return null;
        }

        // Get user profile
        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

        // Hide loading overlay
        if (loadingOverlay) {
            loadingOverlay.classList.add('hidden');
        }

        return { session, profile, user: session.user };
    } catch (err) {
        console.error('Auth check error:', err);
        window.location.href = './login.html';
        return null;
    }
}

// ========================================
// Populate User Info
// ========================================
function populateUserInfo(userData) {
    if (!userData) return;

    const { profile, user } = userData;
    const firstName = profile?.first_name || user?.user_metadata?.first_name || 'Program Head';
    const lastName = profile?.last_name || user?.user_metadata?.last_name || '';
    const fullName = `${firstName} ${lastName}`.trim();

    // Sidebar user name
    const sidebarUserName = document.getElementById('sidebarUserName');
    if (sidebarUserName) sidebarUserName.textContent = fullName;

    // Welcome name
    const welcomeName = document.getElementById('welcomeName');
    if (welcomeName) welcomeName.textContent = firstName;

    // Current date
    const currentDate = document.getElementById('currentDate');
    if (currentDate) {
        const now = new Date();
        currentDate.textContent = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }
}

// ========================================
// Toast Notification
// ========================================
function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = toast.querySelector('.toast-icon');

    toastMessage.textContent = message;

    if (isError) {
        toastIcon.className = 'fas fa-exclamation-circle toast-icon';
        toast.style.borderLeftColor = '#E74C3C';
        toastIcon.style.color = '#E74C3C';
    } else {
        toastIcon.className = 'fas fa-check-circle toast-icon';
        toast.style.borderLeftColor = '#D4A843';
        toastIcon.style.color = '#D4A843';
    }

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========================================
// Logout Functionality
// ========================================
function initLogout() {
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
    const topbarLogoutBtn = document.getElementById('topbarLogoutBtn');

    async function handleLogout() {
        try {
            showToast('Logging out...');
            const { error } = await supabase.auth.signOut();

            if (error) {
                showToast('Logout failed. Please try again.', true);
                return;
            }

            // Clear local storage
            localStorage.removeItem('userRole');

            // Redirect to login
            setTimeout(() => {
                window.location.href = './login.html';
            }, 500);
        } catch (err) {
            console.error('Logout error:', err);
            showToast('An error occurred during logout.', true);
        }
    }

    if (sidebarLogoutBtn) {
        sidebarLogoutBtn.addEventListener('click', handleLogout);
    }

    if (topbarLogoutBtn) {
        topbarLogoutBtn.addEventListener('click', handleLogout);
    }
}

// ========================================
// Mobile Sidebar Toggle
// ========================================
function initSidebarToggle() {
    const toggleBtn = document.getElementById('topbarToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (!toggleBtn || !sidebar) return;

    function openSidebar() {
        sidebar.classList.add('open');
        if (overlay) overlay.classList.add('active');
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }

    toggleBtn.addEventListener('click', () => {
        if (sidebar.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', async () => {
    const userData = await checkAuth();
    if (userData) {
        populateUserInfo(userData);
    }
    initLogout();
    initSidebarToggle();
});