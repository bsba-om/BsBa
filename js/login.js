// ========================================
// Login Page JavaScript
// ========================================
import { createParticles } from './particles.js';

// ========================================
// Dropdown Functionality
// ========================================
function initDropdown() {
    const trigger = document.getElementById('dropdownTrigger');
    const menu = document.getElementById('dropdownMenu');
    const arrow = document.getElementById('dropdownArrow');
    const selectedRoleText = document.getElementById('selectedRole');
    const items = document.querySelectorAll('.dropdown-item');
    let isOpen = false;
    let selectedValue = null;

    if (!trigger || !menu) return () => null;

    function toggleDropdown() {
        isOpen = !isOpen;
        if (isOpen) {
            menu.classList.add('open');
            trigger.classList.add('active');
            arrow.classList.add('rotated');
        } else {
            menu.classList.remove('open');
            trigger.classList.remove('active');
            arrow.classList.remove('rotated');
        }
    }

    function closeDropdown() {
        isOpen = false;
        menu.classList.remove('open');
        trigger.classList.remove('active');
        arrow.classList.remove('rotated');
    }

    function selectItem(item) {
        const value = item.getAttribute('data-value');
        const title = item.querySelector('.dropdown-item-title').textContent;

        selectedValue = value;
        selectedRoleText.textContent = title;
        selectedRoleText.classList.remove('placeholder');

        items.forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');

        closeDropdown();
    }

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown();
    });

    items.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            selectItem(item);
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-wrapper')) {
            closeDropdown();
        }
    });

    // Set initial placeholder style
    selectedRoleText.classList.add('placeholder');

    return () => selectedValue;
}

// ========================================
// Password Toggle
// ========================================
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (!toggleBtn || !passwordInput) return;

    toggleBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        const icon = toggleBtn.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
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

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// Form Submission
// ========================================
function initForm(getSelectedRole) {
    const form = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const role = getSelectedRole();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!role) {
            showToast('Please select a role first!', true);
            const trigger = document.getElementById('dropdownTrigger');
            trigger.style.borderColor = '#E74C3C';
            setTimeout(() => {
                trigger.style.borderColor = '';
            }, 2000);
            return;
        }

        if (!username) {
            showToast('Please enter your username or email!', true);
            return;
        }

        if (!password) {
            showToast('Please enter your password!', true);
            return;
        }

        // Loading state
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;

        // Simulate login
        setTimeout(() => {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;

            const roleLabel = role === 'program_head' ? 'Program Head' : 'Instructor';
            showToast(`Welcome! Logged in as ${roleLabel}`);

            // Reset form after success
            setTimeout(() => {
                form.reset();
                document.getElementById('selectedRole').textContent = 'Select Role';
                document.getElementById('selectedRole').classList.add('placeholder');
                document.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('selected'));
            }, 2000);
        }, 1500);
    });
}

// ========================================
// Input Focus Animation
// ========================================
function initInputAnimations() {
    const inputs = document.querySelectorAll('.input-wrapper input');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            const icon = input.closest('.input-wrapper').querySelector('.input-icon');
            if (icon) icon.style.color = '#D4A843';
        });

        input.addEventListener('blur', () => {
            const icon = input.closest('.input-wrapper').querySelector('.input-icon');
            if (icon) icon.style.color = '#B8860B';
        });
    });
}

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles('particles');
    const getSelectedRole = initDropdown();
    initPasswordToggle();
    initForm(getSelectedRole);
    initInputAnimations();
});