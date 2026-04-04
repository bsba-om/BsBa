<?php include 'database/config.php'; ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="https://public-frontend-cos.metadl.com/mgx/img/favicon_atoms.ico" type="image/x-icon">
    <title>Faculty Management Evaluation System</title>
    <link rel="stylesheet" href="./css/common.css">
    <link rel="stylesheet" href="./css/landing.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body>
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <a href="#" class="nav-brand">
                <img src="./media/nbsc_logo.png" alt="NBSC Logo" class="nav-logo">
                <img src="./media/LOGO.jpg" alt="Logo" class="nav-logo">
                <span class="nav-title">Institute For Business Management</span>
            </a>
            <ul class="nav-links" id="navLinks">
                <li><a href="#" class="nav-login-btn" onclick="openLoginPanel(event)">Login</a></li>
            </ul>
            <div class="nav-toggle" id="navToggle">
                <span></span>
                <span></span>
                <span></span>
                        </div>
                    </div>

                    <div class="input-group" style="margin-bottom: 16px;">
                        <label class="field-label" style="display: block; font-size: 11px; font-weight: 800; color: white; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.8px; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;">Email</label>
                        <div class="input-wrapper" style="position: relative; display: flex; align-items: center;">
                            <i class="fas fa-envelope input-icon" style="position: absolute; left: 18px; top: 50%; transform: translateY(-50%); color: rgba(212, 168, 67, 0.7); font-size: 16px; z-index: 2; transition: all 0.3s ease;"></i>
                            <input type="email" id="username" placeholder="Enter your email" required style="width: 100%; padding: 16px 18px 16px 52px; border: 3px solid rgba(255, 255, 255, 0.6); border-radius: 16px; font-family: 'Poppins', sans-serif; font-size: 15px; font-weight: 500; color: #2D2D2D; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(20px); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); outline: none; box-shadow: 0 8px 24px rgba(212, 168, 67, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.7); box-sizing: border-box; position: relative;">
                            <div class="input-focus-line" style="position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #D4A843; transition: width 0.3s ease;"></div>
                        </div>
                    </div>

                    <div class="input-group" style="margin-bottom: 16px;">
                        <label class="field-label" style="display: block; font-size: 11px; font-weight: 800; color: white; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.8px; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;">Password</label>
                        <div class="input-wrapper" style="position: relative; display: flex; align-items: center;">
                            <i class="fas fa-lock input-icon" style="position: absolute; left: 18px; top: 50%; transform: translateY(-50%); color: rgba(212, 168, 67, 0.7); font-size: 16px; z-index: 2; transition: all 0.3s ease;"></i>
                            <input type="password" id="password" placeholder="Enter your password" required style="width: 100%; padding: 16px 52px 16px 52px; border: 3px solid rgba(255, 255, 255, 0.6); border-radius: 16px; font-family: 'Poppins', sans-serif; font-size: 15px; font-weight: 500; color: #2D2D2D; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(20px); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); outline: none; box-shadow: 0 8px 24px rgba(212, 168, 67, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.7); box-sizing: border-box; position: relative;">
                            <button type="button" class="toggle-password" id="togglePassword" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(212, 168, 67, 0.4); color: rgba(212, 168, 67, 0.9); cursor: pointer; font-size: 12px; padding: 6px 8px; transition: all 0.3s ease; border-radius: 6px; backdrop-filter: blur(8px); z-index: 3; box-shadow: 0 4px 12px rgba(212, 168, 67, 0.2);">
                                <i class="fas fa-eye"></i>
                            </button>
                            <div class="input-focus-line" style="position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #D4A843; transition: width 0.3s ease;"></div>
                        </div>
                    </div>

                    <a href="#" class="forgot-link" id="forgotPasswordBtn" style="color: white; text-decoration: none; font-size: 11px; font-weight: 700; transition: all 0.4s ease; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000; margin-bottom: 16px; display: block; text-align: right;">Forgot Password?</a>

                    <button type="submit" class="login-btn" id="loginBtn" style="width: 100%; padding: 12px 16px; background: linear-gradient(135deg, #D4A843, #FFD700, #B8860B, #F0D68A, #FFF8DC); border: 3px solid rgba(255, 255, 255, 0.4); border-radius: 12px; color: #2D2D2D; font-family: 'Poppins', sans-serif; font-size: 13px; font-weight: 800; cursor: pointer; transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 8px 32px rgba(212, 168, 67, 0.5), 0 0 0 4px rgba(255, 255, 255, 0.2), inset 0 2px 0 rgba(255, 255, 255, 0.3); display: flex; align-items: center; justify-content: center; gap: 8px; position: relative; overflow: hidden; margin-bottom: 20px; transform: translateY(0); box-sizing: border-box; text-transform: uppercase; letter-spacing: 1px;">
                        <span class="btn-text" style="position: relative; z-index: 2; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);">Sign In</span>
                        <span class="btn-loader" id="btnLoader" style="display: none; position: relative; z-index: 2;">
                            <i class="fas fa-spinner fa-spin" style="color: #2D2D2D;"></i>
                        </span>
                        <i class="fas fa-arrow-right btn-arrow" style="position: relative; z-index: 2; transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);"></i>
                        <!-- Shine effect -->
                        <div style="position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent); transition: left 0.8s ease;"></div>
                    </button>
                </form>



                <div class="login-footer" style="text-align: center; padding: 16px 0; margin-top: 0;">
                    <p style="margin: 0; font-size: 13px; color: white; font-weight: 800; text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;">Need help? <a href="#" id="contactAdminBtn" style="color: #FFD700; text-decoration: none; font-weight: 900; transition: all 0.4s ease; text-shadow: 0 0 8px rgba(255, 215, 0, 0.5), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000; cursor: pointer;" onmouseover="this.style.transform='scale(1.05)'; this.style.textShadow='0 0 12px rgba(255, 215, 0, 0.8), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000';" onmouseout="this.style.transform='scale(1)'; this.style.textShadow='0 0 8px rgba(255, 215, 0, 0.5), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000';">Contact Administrator</a></p>
                </div>
                </div>
        </div>
    </div>

    <script>
        // Global function for login button click
        window.openLoginPanel = function(event) {
            event.preventDefault();
            const loginPanelOverlay = document.getElementById('loginPanelOverlay');
            if (loginPanelOverlay) {
                loginPanelOverlay.style.opacity = '1';
                loginPanelOverlay.style.visibility = 'visible';
                document.body.style.overflow = 'hidden';
                document.body.style.overflowX = 'hidden';
                // Also set the slide panel position
                const slidePanel = document.getElementById('loginSlidePanel');
                if (slidePanel) {
                    slidePanel.style.right = '0';
                }
            }
        };

        // Login Panel Functionality
        document.addEventListener('DOMContentLoaded', function() {
            const loginBtn = document.querySelector('.nav-login-btn');
            const loginPanelOverlay = document.getElementById('loginPanelOverlay');
            const backHomeBtn = document.getElementById('backHomeBtn');
            const loginForm = document.getElementById('loginForm');
            const roleDropdown = document.getElementById('roleDropdown');
            const dropdownTrigger = document.getElementById('dropdownTrigger');
            const dropdownMenu = document.getElementById('dropdownMenu');
            const selectedRole = document.getElementById('selectedRole');
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');

            let selectedRoleValue = '';

            // Open login panel
            if (loginBtn) {
                loginBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    loginPanelOverlay.style.opacity = '1';
                    loginPanelOverlay.style.visibility = 'visible';
                    const slidePanel = document.getElementById('loginSlidePanel');
                    if (slidePanel) {
                        slidePanel.style.right = '0';
                    }
                    document.body.style.overflow = 'hidden';
                });
            }

            // Close login panel
            if (backHomeBtn) {
                backHomeBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    closeLoginPanel();
                });
            }

            // Close panel when clicking overlay
            if (loginPanelOverlay) {
                loginPanelOverlay.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeLoginPanel();
                    }
                });
            }

            // Role dropdown functionality
            if (dropdownTrigger && dropdownMenu) {
                dropdownTrigger.addEventListener('click', function() {
                    const isOpen = dropdownMenu.style.maxHeight !== '0px' && dropdownMenu.style.maxHeight !== '';
                    if (isOpen) {
                        dropdownMenu.style.maxHeight = '0px';
                        dropdownMenu.style.padding = '0px';
                        dropdownMenu.style.borderWidth = '0px';
                        dropdownMenu.style.marginTop = '0px';
                        dropdownTrigger.querySelector('.dropdown-arrow').style.transform = 'rotate(0deg)';
                    } else {
                        dropdownMenu.style.maxHeight = '180px';
                        dropdownMenu.style.padding = '8px 0';
                        dropdownMenu.style.borderWidth = '2px';
                        dropdownMenu.style.marginTop = '8px';
                        dropdownTrigger.querySelector('.dropdown-arrow').style.transform = 'rotate(180deg)';
                    }
                });

                // Handle role selection
                dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
                    item.addEventListener('click', function() {
                        const value = this.getAttribute('data-value');
                        const title = this.querySelector('.dropdown-item-title').textContent;

                        selectedRoleValue = value;
                        selectedRole.textContent = title;

                        // Update active state
                        dropdownMenu.querySelectorAll('.dropdown-item .check-icon').forEach(i => i.style.opacity = '0');
                        this.querySelector('.check-icon').style.opacity = '1';

                        dropdownMenu.style.maxHeight = '0px';
                        dropdownMenu.style.padding = '0px';
                        dropdownMenu.style.borderWidth = '0px';
                        dropdownMenu.style.marginTop = '0px';
                        dropdownTrigger.querySelector('.dropdown-arrow').style.transform = 'rotate(0deg)';
                    });
                });
            }

            // Password toggle
            if (togglePassword && passwordInput) {
                togglePassword.addEventListener('click', function() {
                    const type = passwordInput.type === 'password' ? 'text' : 'password';
                    passwordInput.type = type;
                    this.querySelector('i').className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
                });
            }



            // Form submission
            if (loginForm) {
                loginForm.addEventListener('submit', async function(e) {
                    e.preventDefault();

                    const email = document.getElementById('username').value;
                    const password = document.getElementById('password').value;

                    if (!email || !password || !selectedRoleValue) {
                        showToast('Please fill all fields and select a role', true);
                        return;
                    }

                    // Show loading
                    const loginBtn = document.getElementById('loginBtn');
                    const btnText = loginBtn.querySelector('.btn-text');
                    const btnLoader = loginBtn.querySelector('.btn-loader');

                    loginBtn.disabled = true;
                    btnText.style.display = 'none';
                    btnLoader.style.display = 'inline-block';

                    try {
                        // Send login request
                        const response = await fetch('door/login.php', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                                'X-Requested-With': 'XMLHttpRequest'
                            },
                            body: new URLSearchParams({
                                username: email,
                                password: password,
                                role: selectedRoleValue,
                                rememberMe: document.getElementById('rememberMe').checked
                            })
                        });

                        const result = await response.json();

                        if (result.success) {
                            showToast('Login successful!', false);
                            setTimeout(() => {
                                window.location.href = result.redirect;
                            }, 1000);
                        } else {
                            showToast(result.message || 'Login failed', true);
                        }
                    } catch (error) {
                        console.error('Login error:', error);
                        showToast('An error occurred. Please try again.', true);
                    } finally {
                        // Hide loading
                        loginBtn.disabled = false;
                        btnText.style.display = 'inline-block';
                        btnLoader.style.display = 'none';
                    }
                });
            }

            // Forgot password (placeholder)
            document.getElementById('forgotPasswordBtn')?.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('Password reset functionality coming soon!', false);
            });

            // Contact admin (placeholder)
            document.getElementById('contactAdminBtn')?.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('Contact information: admin@bsba.edu', false);
            });

            function closeLoginPanel() {
                const loginPanelOverlay = document.getElementById('loginPanelOverlay');
                if (loginPanelOverlay) {
                    loginPanelOverlay.style.opacity = '0';
                    loginPanelOverlay.style.visibility = 'hidden';
                    const slidePanel = document.getElementById('loginSlidePanel');
                    if (slidePanel) {
                        slidePanel.style.right = '-380px';
                    }
                }
                document.body.style.overflow = 'auto';
                document.body.style.overflowX = 'auto';
            }

            // Create login panel particles
            function createLoginParticles() {
                const particlesContainer = document.getElementById('loginParticles');
                if (!particlesContainer) return;

                // Clear existing particles
                particlesContainer.innerHTML = '';

                for (let i = 0; i < 25; i++) {
                    const particle = document.createElement('div');
                    particle.style.position = 'absolute';
                    particle.style.width = Math.random() * 4 + 2 + 'px';
                    particle.style.height = particle.style.width;
                    particle.style.background = `rgba(${212 + Math.random() * 43}, ${168 + Math.random() * 47}, ${67 + Math.random() * 58}, ${0.3 + Math.random() * 0.4})`;
                    particle.style.borderRadius = '50%';
                    particle.style.left = Math.random() * 100 + '%';
                    particle.style.top = Math.random() * 100 + '%';
                    particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px rgba(212, 168, 67, 0.3)`;
                    particle.style.animation = `floatLoginParticle ${4 + Math.random() * 6}s ease-in-out infinite`;
                    particle.style.animationDelay = Math.random() * 4 + 's';
                    particlesContainer.appendChild(particle);
                }

                // Add some larger glowing particles
                for (let i = 0; i < 5; i++) {
                    const glowParticle = document.createElement('div');
                    glowParticle.style.position = 'absolute';
                    glowParticle.style.width = Math.random() * 8 + 4 + 'px';
                    glowParticle.style.height = glowParticle.style.width;
                    glowParticle.style.background = 'radial-gradient(circle, rgba(212, 168, 67, 0.6) 0%, rgba(255, 215, 0, 0.3) 50%, transparent 100%)';
                    glowParticle.style.borderRadius = '50%';
                    glowParticle.style.left = Math.random() * 100 + '%';
                    glowParticle.style.top = Math.random() * 100 + '%';
                    glowParticle.style.animation = `glowFloat ${6 + Math.random() * 4}s ease-in-out infinite`;
                    glowParticle.style.animationDelay = Math.random() * 3 + 's';
                    particlesContainer.appendChild(glowParticle);
                }
            }

            // Add enhanced keyframes for login particles and effects
            const loginParticleStyle = document.createElement('style');
            loginParticleStyle.textContent = `
                @keyframes floatLoginParticle {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg) scale(1);
                        opacity: 0.3;
                    }
                    25% {
                        transform: translateY(-20px) rotate(90deg) scale(1.3);
                        opacity: 0.8;
                    }
                    50% {
                        transform: translateY(-10px) rotate(180deg) scale(0.8);
                        opacity: 0.6;
                    }
                    75% {
                        transform: translateY(-25px) rotate(270deg) scale(1.2);
                        opacity: 0.9;
                    }
                }

                @keyframes glowFloat {
                    0%, 100% {
                        transform: translateY(0px) translateX(0px) scale(1);
                        opacity: 0.4;
                        filter: blur(0px);
                    }
                    33% {
                        transform: translateY(-15px) translateX(8px) scale(1.2);
                        opacity: 0.8;
                        filter: blur(1px);
                    }
                    66% {
                        transform: translateY(-8px) translateX(-8px) scale(0.9);
                        opacity: 0.6;
                        filter: blur(0.5px);
                    }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    25% { transform: translateY(-10px) rotate(1deg); }
                    50% { transform: translateY(-8px) rotate(-1deg); }
                    75% { transform: translateY(-12px) rotate(0.5deg); }
                }

                @keyframes textGlow {
                    0% { filter: drop-shadow(0 0 5px rgba(212, 168, 67, 0.5)); }
                    100% { filter: drop-shadow(0 0 15px rgba(212, 168, 67, 0.8)); }
                }

                @keyframes pulseGlow {
                    0%, 100% {
                        box-shadow: 0 0 20px rgba(212, 168, 67, 0.3), 0 0 40px rgba(255, 215, 0, 0.2);
                    }
                    50% {
                        box-shadow: 0 0 30px rgba(212, 168, 67, 0.5), 0 0 60px rgba(255, 215, 0, 0.4);
                    }
                }

                /* Enhanced hover and focus effects */
                .login-btn:hover {
                    transform: translateY(-4px) scale(1.02) !important;
                    box-shadow: 0 16px 40px rgba(212, 168, 67, 0.6), 0 0 0 4px rgba(212, 168, 67, 0.4) !important;
                    animation: pulseGlow 2s infinite !important;
                }

                .login-btn:hover div:last-child {
                    left: 100% !important;
                }

                .dropdown-trigger:hover {
                    transform: translateY(-3px) scale(1.01);
                    box-shadow: 0 12px 28px rgba(212, 168, 67, 0.3) !important;
                }

                .back-home:hover {
                    transform: translateX(-4px) scale(1.05);
                    background: rgba(212, 168, 67, 0.3) !important;
                    box-shadow: 0 6px 20px rgba(212, 168, 67, 0.2);
                }

                input:focus {
                    transform: translateY(-4px) scale(1.02);
                    box-shadow: 0 16px 32px rgba(212, 168, 67, 0.4) !important;
                    border-color: rgba(212, 168, 67, 0.9) !important;
                    background: rgba(255, 255, 255, 1) !important;
                }

                input:focus + .input-icon,
                input:focus ~ .input-icon {
                    color: #D4A843 !important;
                    transform: scale(1.1);
                }

                input:focus + .input-icon {
                    color: #D4A843 !important;
                    transform: scale(1.1);
                }

                .forgot-link:hover {
                    transform: scale(1.05);
                    background: rgba(212, 168, 67, 0.3) !important;
                    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 0 0 8px rgba(255, 215, 0, 0.5) !important;
                }

                .login-header:hover .avatar-circle {
                    animation: pulseGlow 1.5s infinite !important;
                }
            `;
            document.head.appendChild(loginParticleStyle);

            // Initialize login particles when panel opens
            const originalOpenFunction = window.openLoginPanel;
            window.openLoginPanel = function(event) {
                originalOpenFunction(event);
                setTimeout(() => {
                    if (document.getElementById('loginParticles') && document.getElementById('loginParticles').children.length === 0) {
                        createLoginParticles();
                    }
                    // Reset dropdown state when panel opens
                    const dropdownMenu = document.getElementById('dropdownMenu');
                    if (dropdownMenu) {
                        dropdownMenu.style.maxHeight = '0px';
                        dropdownMenu.style.padding = '0px';
                        dropdownMenu.style.borderWidth = '0px';
                        dropdownMenu.style.marginTop = '0px';
                        const dropdownArrow = document.getElementById('dropdownArrow');
                        if (dropdownArrow) {
                            dropdownArrow.style.transform = 'rotate(0deg)';
                        }
                    }
                }, 400);
            };

            function showToast(message, isError = false) {
                // Create or update toast
                let toast = document.querySelector('.toast');
                if (!toast) {
                    toast = document.createElement('div');
                    toast.className = 'toast';
                    document.body.appendChild(toast);
                }

                toast.innerHTML = `
                    <i class="fas ${isError ? 'fa-exclamation-triangle' : 'fa-check-circle'} toast-icon"></i>
                    <span class="toast-message">${message}</span>
                `;

                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }

            // Close panel on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && loginPanelOverlay.style.visibility === 'visible') {
                    closeLoginPanel();
                }
            });
        });
    </script>

</body>

</html>
