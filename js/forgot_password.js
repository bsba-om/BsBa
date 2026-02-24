// ========================================
// Forgot Password Page JavaScript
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
// Step Indicator
// ========================================
function updateStepIndicator(step) {
    const step1Indicator = document.getElementById('step1Indicator');
    const step2Indicator = document.getElementById('step2Indicator');
    const step3Indicator = document.getElementById('step3Indicator');
    const stepLine1 = document.getElementById('stepLine1');
    const stepLine2 = document.getElementById('stepLine2');

    // Reset all
    step1Indicator.className = 'step';
    step2Indicator.className = 'step';
    step3Indicator.className = 'step';
    stepLine1.className = 'step-line';
    stepLine2.className = 'step-line';

    if (step >= 1) {
        step1Indicator.classList.add('active');
    }
    if (step >= 2) {
        step1Indicator.classList.add('completed');
        step1Indicator.classList.remove('active');
        step2Indicator.classList.add('active');
        stepLine1.classList.add('active');
    }
    if (step >= 3) {
        step2Indicator.classList.add('completed');
        step2Indicator.classList.remove('active');
        step3Indicator.classList.add('active');
        stepLine2.classList.add('active');
    }
}

// ========================================
// Step 1: Email Form - Send Password Reset via Supabase
// ========================================
function initEmailForm() {
    const form = document.getElementById('emailForm');
    const sendCodeBtn = document.getElementById('sendCodeBtn');
    const emailInput = document.getElementById('email');
    const emailDisplay = document.getElementById('emailDisplay');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        if (!email) {
            showToast('Please enter your email address!', true);
            return;
        }

        if (!isValidEmail(email)) {
            showToast('Please enter a valid email address!', true);
            return;
        }

        // Loading state
        sendCodeBtn.classList.add('loading');
        sendCodeBtn.disabled = true;

        try {
            // Send password reset email via Supabase
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/forgot_password.html',
            });

            if (error) {
                showToast(error.message || 'Failed to send reset email. Please try again.', true);
            } else {
                showToast('Password reset email sent successfully!');

                // Show email in step 2
                emailDisplay.textContent = email;

                // Move to step 2
                document.getElementById('step1').style.display = 'none';
                document.getElementById('step2').style.display = 'block';
                updateStepIndicator(2);

                // Focus first OTP input
                setTimeout(() => {
                    document.querySelector('.otp-input[data-index="0"]').focus();
                }, 100);
            }
        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('Password reset error:', err);
        } finally {
            sendCodeBtn.classList.remove('loading');
            sendCodeBtn.disabled = false;
        }
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// Step 2: OTP Verification
// ========================================
function initOTPForm() {
    const form = document.getElementById('otpForm');
    const verifyBtn = document.getElementById('verifyBtn');
    const otpInputs = document.querySelectorAll('.otp-input');
    const otpCode = document.getElementById('otpCode');
    const resendLink = document.getElementById('resendLink');

    // OTP input handling
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            const value = e.target.value;

            // Only allow numbers
            if (!/^\d*$/.test(value)) {
                e.target.value = '';
                return;
            }

            // Move to next input
            if (value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }

            // Update hidden OTP code
            updateOTPValue();
        });

        input.addEventListener('keydown', (e) => {
            // Handle backspace
            if (e.key === 'Backspace' && !input.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });

        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pasteData = e.clipboardData.getData('text');
            const digits = pasteData.replace(/\D/g, '').split('').slice(0, 6);

            digits.forEach((digit, i) => {
                if (otpInputs[i]) {
                    otpInputs[i].value = digit;
                }
            });

            // Focus last filled input or first empty
            const lastFilledIndex = Math.min(digits.length, 5);
            otpInputs[lastFilledIndex].focus();

            updateOTPValue();
        });
    });

    function updateOTPValue() {
        let code = '';
        otpInputs.forEach(input => {
            code += input.value;
        });
        otpCode.value = code;
    }

    // Form submission
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const code = otpCode.value;
        const email = document.getElementById('emailDisplay').textContent;

        if (code.length !== 6) {
            showToast('Please enter the complete 6-digit code!', true);
            return;
        }

        // Loading state
        verifyBtn.classList.add('loading');
        verifyBtn.disabled = true;

        try {
            // Verify OTP with Supabase
            const { data, error } = await supabase.auth.verifyOtp({
                email: email,
                token: code,
                type: 'recovery',
            });

            if (error) {
                showToast(error.message || 'Invalid verification code!', true);
                // Clear inputs
                otpInputs.forEach(input => input.value = '');
                otpInputs[0].focus();
            } else {
                showToast('Verification successful!');

                // Move to step 3
                document.getElementById('step2').style.display = 'none';
                document.getElementById('step3').style.display = 'block';
                document.getElementById('step3').classList.add('active');
                updateStepIndicator(3);

                // Focus new password input
                setTimeout(() => {
                    document.getElementById('newPassword').focus();
                }, 100);
            }
        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('OTP verification error:', err);
        } finally {
            verifyBtn.classList.remove('loading');
            verifyBtn.disabled = false;
        }
    });

    // Resend code
    if (resendLink) {
        resendLink.addEventListener('click', async (e) => {
            e.preventDefault();

            const email = document.getElementById('emailDisplay').textContent;

            try {
                const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: window.location.origin + '/forgot_password.html',
                });

                if (error) {
                    showToast(error.message || 'Failed to resend code.', true);
                } else {
                    showToast(`New verification code sent to ${email}!`);
                }
            } catch (err) {
                showToast('Failed to resend code. Please try again.', true);
                console.error('Resend error:', err);
            }

            // Clear OTP inputs
            otpInputs.forEach(input => input.value = '');
            otpInputs[0].focus();
        });
    }
}

// ========================================
// Step 3: Password Reset with Supabase
// ========================================
function initPasswordForm() {
    const form = document.getElementById('passwordForm');
    const resetBtn = document.getElementById('resetBtn');
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    // Password strength indicator
    if (newPassword) {
        newPassword.addEventListener('input', () => {
            const password = newPassword.value;
            updateStrength(password);
        });
    }

    function updateStrength(password) {
        strengthFill.className = 'strength-fill';
        
        if (password.length === 0) {
            strengthText.textContent = '';
            return;
        }

        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength <= 2) {
            strengthFill.classList.add('weak');
            strengthText.textContent = 'Password strength: Weak';
            strengthText.style.color = '#E74C3C';
        } else if (strength <= 3) {
            strengthFill.classList.add('medium');
            strengthText.textContent = 'Password strength: Medium';
            strengthText.style.color = '#F39C12';
        } else {
            strengthFill.classList.add('strong');
            strengthText.textContent = 'Password strength: Strong';
            strengthText.style.color = '#27AE60';
        }
    }

    // Toggle password visibility
    initPasswordToggle('toggleNewPassword', 'newPassword');
    initPasswordToggle('toggleConfirmPassword', 'confirmPassword');

    // Form submission
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const password = newPassword.value;
        const confirm = confirmPassword.value;

        if (password.length < 8) {
            showToast('Password must be at least 8 characters!', true);
            return;
        }

        if (password !== confirm) {
            showToast('Passwords do not match!', true);
            return;
        }

        // Loading state
        resetBtn.classList.add('loading');
        resetBtn.disabled = true;

        try {
            // Update password via Supabase
            const { error } = await supabase.auth.updateUser({
                password: password,
            });

            if (error) {
                showToast(error.message || 'Failed to reset password. Please try again.', true);
            } else {
                showToast('Password reset successfully!');

                // Redirect to login after success
                setTimeout(() => {
                    window.location.href = './login.html';
                }, 1500);
            }
        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('Password reset error:', err);
        } finally {
            resetBtn.classList.remove('loading');
            resetBtn.disabled = false;
        }
    });
}

function initPasswordToggle(toggleId, inputId) {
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
// Check for Recovery Token in URL (from Supabase email link)
// ========================================
async function checkRecoveryToken() {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get('access_token');
    const type = hashParams.get('type');

    if (accessToken && type === 'recovery') {
        // User clicked the recovery link from email, skip to step 3
        try {
            const { error } = await supabase.auth.setSession({
                access_token: accessToken,
                refresh_token: hashParams.get('refresh_token') || '',
            });

            if (!error) {
                // Skip directly to step 3 (new password)
                document.getElementById('step1').style.display = 'none';
                document.getElementById('step2').style.display = 'none';
                document.getElementById('step3').style.display = 'block';
                document.getElementById('step3').classList.add('active');
                updateStepIndicator(3);

                showToast('Please enter your new password.');

                setTimeout(() => {
                    document.getElementById('newPassword').focus();
                }, 100);
            }
        } catch (err) {
            console.error('Recovery token error:', err);
        }
    }
}

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles('particles');
    initEmailForm();
    initOTPForm();
    initPasswordForm();
    initInputAnimations();
    updateStepIndicator(1);
    checkRecoveryToken();
});