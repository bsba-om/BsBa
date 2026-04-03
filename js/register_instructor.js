// ========================================
// Register Instructor Page JavaScript - With Supabase Auth
// ========================================
import { createParticles } from './particles.js';
import { supabase } from './supabase.js';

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
// Password Toggle
// ========================================
function initPasswordToggles() {
    const togglePairs = [
        { toggleId: 'togglePassword', inputId: 'password' },
        { toggleId: 'toggleConfirmPassword', inputId: 'confirmPassword' },
    ];

    togglePairs.forEach(({ toggleId, inputId }) => {
        const toggleBtn = document.getElementById(toggleId);
        const passwordInput = document.getElementById(inputId);

        if (!toggleBtn || !passwordInput) return;

        toggleBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            const icon = toggleBtn.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    });
}

// ========================================
// Password Requirements Validation
// ========================================
function initPasswordRequirements() {
    const passwordInput = document.getElementById('password');
    const reqLength = document.getElementById('reqLength');
    const reqUpper = document.getElementById('reqUpper');
    const reqNumber = document.getElementById('reqNumber');

    if (!passwordInput) return;

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;

        // At least 8 characters
        if (password.length >= 8) {
            reqLength.classList.add('valid');
            reqLength.querySelector('i').className = 'fas fa-check-circle';
        } else {
            reqLength.classList.remove('valid');
            reqLength.querySelector('i').className = 'fas fa-circle';
        }

        // One uppercase letter
        if (/[A-Z]/.test(password)) {
            reqUpper.classList.add('valid');
            reqUpper.querySelector('i').className = 'fas fa-check-circle';
        } else {
            reqUpper.classList.remove('valid');
            reqUpper.querySelector('i').className = 'fas fa-circle';
        }

        // One number
        if (/\d/.test(password)) {
            reqNumber.classList.add('valid');
            reqNumber.querySelector('i').className = 'fas fa-check-circle';
        } else {
            reqNumber.classList.remove('valid');
            reqNumber.querySelector('i').className = 'fas fa-circle';
        }
    });
}

// ========================================
// Registration Form - Supabase Auth SignUp
// ========================================
function initRegisterForm() {
    const form = document.getElementById('registerForm');
    const registerBtn = document.getElementById('registerBtn');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const employeeId = document.getElementById('employeeId') ? document.getElementById('employeeId').value.trim() : '';
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;

        // Validation
        if (!firstName || !lastName) {
            showToast('Please enter your full name!', true);
            return;
        }

        if (!email) {
            showToast('Please enter your email address!', true);
            return;
        }

        if (password.length < 8) {
            showToast('Password must be at least 8 characters!', true);
            return;
        }

        if (!/[A-Z]/.test(password)) {
            showToast('Password must contain at least one uppercase letter!', true);
            return;
        }

        if (!/\d/.test(password)) {
            showToast('Password must contain at least one number!', true);
            return;
        }

        if (password !== confirmPassword) {
            showToast('Passwords do not match!', true);
            return;
        }

        if (!agreeTerms) {
            showToast('Please agree to the Terms of Service and Privacy Policy!', true);
            return;
        }

        // Loading state
        registerBtn.classList.add('loading');
        registerBtn.disabled = true;

        try {
            // Sign up with Supabase Auth
            // The handle_new_user trigger will automatically create the profile
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        first_name: firstName,
                        last_name: lastName,
                        role: 'instructor',
                        employee_id: employeeId,
                    },
                    emailRedirectTo: window.location.origin + '/login.html',
                },
            });

            if (error) {
                showToast(error.message || 'Registration failed. Please try again.', true);
                return;
            }

            // Check if email confirmation is required
            if (data.user && data.user.identities && data.user.identities.length === 0) {
                showToast('An account with this email already exists!', true);
                return;
            }

            // If employee ID provided, save to profiles table
            if (employeeId && data.user) {
                await supabase
                    .from('profiles')
                    .update({ employee_id: employeeId })
                    .eq('id', data.user.id);
            }

            // Registration successful - confirmation email sent
            showToast('Sign up successful! Please check your email to confirm your account.');

            // Show success overlay
            const successOverlay = document.getElementById('successOverlay');
            if (successOverlay) {
                // Update the success message
                const successMsg = successOverlay.querySelector('p');
                if (successMsg) {
                    successMsg.textContent = "We've sent a confirmation link to your email address. Please click the link to verify your account before logging in.";
                }
                successOverlay.classList.add('active');
            }

            // Redirect to login after delay
            setTimeout(() => {
                window.location.href = './login.html';
            }, 4000);

        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('Registration error:', err);
        } finally {
            registerBtn.classList.remove('loading');
            registerBtn.disabled = false;
        }
    });
}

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
    initPasswordToggles();
    initPasswordRequirements();
    initRegisterForm();
    initInputAnimations();
});