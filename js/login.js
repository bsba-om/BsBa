
import { createParticles } from './particles.js';
import { supabase } from './supabase.js';

async function checkExistingSession() {
    try {
        // First try to get session from Supabase
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
            console.log('Session found, checking profile...');
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', session.user.id)
                .single();

            if (profile && profile.role) {
                console.log('Profile found, redirecting to:', profile.role);
                localStorage.setItem('userRole', profile.role);
                redirectToDashboard(profile.role);
                return;
            } else if (session.user.email) {
                // Check by email if no profile by ID
                const { data: profileByEmail } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('email', session.user.email)
                    .single();
                
                if (profileByEmail && profileByEmail.role) {
                    console.log('Profile by email found, redirecting to:', profileByEmail.role);
                    localStorage.setItem('userRole', profileByEmail.role);
                    redirectToDashboard(profileByEmail.role);
                    return;
                }
            }
            
            // If profile exists but no role, still redirect to instructor
            console.log('No role found, redirecting to instructor dashboard');
            localStorage.setItem('userRole', 'instructor');
            redirectToDashboard('instructor');
        } else {
            console.log('No session found');
        }
    } catch (err) {
        console.log('Session check error:', err.message);
    }
}

function redirectToDashboard(role) {
    if (role === 'program_head') {
        window.location.href = './program_head_dashboard.html';
    } else {
        window.location.href = './instructor_dashboard.html';
    }
}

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

        const createAccountSection = document.getElementById('createAccountSection');
        if (createAccountSection) {
            if (value === 'instructor') {
                createAccountSection.style.display = 'block';
                createAccountSection.style.animation = 'fadeInUp 0.4s ease-out';
            } else {
                createAccountSection.style.display = 'none';
            }
        }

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

    selectedRoleText.classList.add('placeholder');

    return () => selectedValue;
}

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
// Google OAuth Sign In (via Supabase) - DISABLED
// Use direct Google Sign-In below instead
// ========================================
/*
function initGoogleOAuth() {
    const googleBtn = document.getElementById('googleOAuthBtn');
    if (!googleBtn) return;

    googleBtn.addEventListener('click', async () => {
        googleBtn.classList.add('loading');

        try {
            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + '/instructor_dashboard.html',
                },
            });

            if (error) {
                showToast(error.message || 'Google sign-in failed. Please try again.', true);
                googleBtn.classList.remove('loading');
            }
        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('Google OAuth error:', err);
            googleBtn.classList.remove('loading');
        }
    });
}
*/
window.handleGoogleCredentialResponse = async function(response) {
    const googleBtn = document.getElementById('googleOAuthBtn');
    if (googleBtn) googleBtn.classList.add('loading');

    try {
        const responsePayload = parseJwt(response.credential);
        
        console.log('Google Sign-In Success:', responsePayload);
        
        // Store Google user info
        localStorage.setItem('googleUser', JSON.stringify({
            email: responsePayload.email,
            name: responsePayload.name,
            picture: responsePayload.picture,
            given_name: responsePayload.given_name,
            family_name: responsePayload.family_name
        }));

        // Check if user exists in profiles table by email
        const { data: existingUser, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('email', responsePayload.email)
            .single();

        if (existingUser && !profileError) {
            // User exists - redirect to their dashboard based on role
            showToast(`Welcome back, ${responsePayload.given_name || 'User'}!`);
            localStorage.setItem('userRole', existingUser.role);
            
            // Small delay then redirect
            await new Promise(resolve => setTimeout(resolve, 500));
            redirectToDashboard(existingUser.role);
        } else {
            // No profile found - check if there's an auth user
            showToast('No account found with this Google email. Please sign up first or contact your administrator.', true);
            localStorage.removeItem('googleUser');
        }

    } catch (err) {
        console.error('Google Sign-In Error:', err);
        showToast('Google sign-in failed. Please try again.', true);
    } finally {
        if (googleBtn) googleBtn.classList.remove('loading');
    }
};

// Helper function to decode JWT
function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}

// Initialize Google Sign-In button rendering
function initGoogleDirectSignIn() {
    // Wait for Google script to load and client ID to be set
    const initGoogleButton = () => {
        const clientId = window.GOOGLE_CLIENT_ID;
        if (!clientId) {
            // Retry after a short delay
            setTimeout(initGoogleButton, 100);
            return;
        }

        // Set the client_id attribute
        const gIdOnload = document.getElementById('g_id_onload');
        if (gIdOnload) {
            gIdOnload.setAttribute('data-client_id', clientId);
        }

        // Render the Google button if needed
        if (google && google.accounts && google.accounts.id) {
            google.accounts.id.renderButton(
                document.getElementById('googleOAuthBtn'),
                {
                    theme: 'outline',
                    size: 'large',
                    width: '100%',
                    text: 'signin_with',
                    logo_alignment: 'left'
                }
            );
        }
    };

    // Start initialization
    if (document.readyState === 'complete') {
        initGoogleButton();
    } else {
        window.addEventListener('load', initGoogleButton);
    }
}

// ========================================
// Form Submission - Supabase Auth
// ========================================
function initForm(getSelectedRole) {
    const form = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const role = getSelectedRole();
        const email = document.getElementById('username').value.trim();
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

        if (!email) {
            showToast('Please enter your email!', true);
            return;
        }

        if (!password) {
            showToast('Please enter your password!', true);
            return;
        }

        // Loading state
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;

        try {
            // Sign in with Supabase Auth
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                showToast(error.message || 'Login failed. Please check your credentials.', true);
                return;
            }

            // Check user's role from profiles table
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role, first_name, last_name')
                .eq('id', data.user.id)
                .single();

            if (profileError) {
                // If profile doesn't exist yet (e.g., Google OAuth user), create one
                showToast('Login successful!');
                localStorage.setItem('userRole', role);
                setTimeout(() => {
                    redirectToDashboard(role);
                }, 1000);
                return;
            }

            // Verify the selected role matches the user's actual role
            if (profile.role !== role) {
                showToast(`Your account is registered as ${profile.role === 'program_head' ? 'Program Head' : 'Instructor'}. Please select the correct role.`, true);
                await supabase.auth.signOut();
                return;
            }

            const roleLabel = role === 'program_head' ? 'Program Head' : 'Instructor';
            showToast(`Welcome back, ${profile.first_name || roleLabel}!`);

            // Store role in localStorage
            localStorage.setItem('userRole', role);

            // Redirect based on role
            setTimeout(() => {
                redirectToDashboard(role);
            }, 1000);

        } catch (err) {
            showToast('An unexpected error occurred. Please try again.', true);
            console.error('Login error:', err);
        } finally {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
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

// =========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles('particles');
    
    // Check for existing session on page load
    checkExistingSession();
    
    // Also listen for auth state changes (for email confirmation redirects)
    supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session) {
            console.log('Auth state changed - signed in:', session);
            checkExistingSession();
        }
    });
    
    const getSelectedRole = initDropdown();
    initPasswordToggle();
    initForm(getSelectedRole);
    // initGoogleOAuth(); // Disabled - using direct Google Sign-In instead
    initGoogleDirectSignIn();
    initInputAnimations();
});