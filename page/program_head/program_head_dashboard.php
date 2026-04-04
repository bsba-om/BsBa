<?php include '../../database/config.php'; ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="https://public-frontend-cos.metadl.com/mgx/img/favicon_atoms.ico" type="image/x-icon">
    <title>Program Head Dashboard - Faculty Evaluation System</title>
    <link rel="stylesheet" href="./css/common.css">
    <link rel="stylesheet" href="./css/program_head_dashboard.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body class="dashboard-page">
    <!-- Background Image -->
    <div class="dashboard-bg-image"></div>

    <!-- Loading Overlay -->
    <div class="loading-overlay" id="loadingOverlay">
        <div class="loading-spinner"></div>
        <p>Loading dashboard...</p>
    </div>

    <!-- Sidebar Overlay (Mobile) -->
    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <img src="./media/LOGO.jpg" alt="Logo" class="sidebar-logo">
            <div class="sidebar-brand">
                <span class="sidebar-brand-name">IBM Faculty</span>
                <span class="sidebar-brand-sub">Evaluation System</span>
            </div>
        </div>

        <div class="sidebar-user">
            <div class="sidebar-avatar">
                <i class="fas fa-user-tie"></i>
            </div>
            <div class="sidebar-user-info">
                <span class="sidebar-user-name" id="sidebarUserName">Loading...</span>
                <span class="sidebar-user-role">Program Head</span>
            </div>
        </div>

        <nav class="sidebar-nav">
            <div class="sidebar-nav-label">Main Menu</div>
            <a href="#" class="sidebar-nav-item active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="#" class="sidebar-nav-item">
                <i class="fas fa-chalkboard-teacher"></i>
                <span>Student Evaluation</span>
            </a>
            <a href="#" class="sidebar-nav-item">
                <i class="fas fa-users"></i>
                <span>My Faculty</span>
            </a>
            <a href="#" class="sidebar-nav-item">
                <i class="fas fa-book"></i>
                <span>Programs</span>
            </a>
            <a href="#" class="sidebar-nav-item">
                <i class="fas fa-chart-bar"></i>
                <span>Reports</span>
            </a>

            <div class="sidebar-nav-label">Account</div>
            <a href="#" class="sidebar-nav-item">
                <i class="fas fa-user-cog"></i>
                <span>Profile Settings</span>
            </a>
        </nav>
    </aside>

    <!-- Main Content -->
    <div class="main-content">
        <!-- Top Bar -->
        <header class="topbar">
            <div class="topbar-left">
                <button class="topbar-toggle" id="topbarToggle">
                    <i class="fas fa-bars"></i>
                </button>
                <div>
                    <div class="topbar-title">Program Head Dashboard</div>
                    <div class="topbar-subtitle">Manage your department and faculty</div>
                </div>
            </div>
            <div class="topbar-right">
                <div class="topbar-date">
                    <i class="fas fa-calendar-alt"></i>
                    <span id="currentDate"></span>
                </div>
                <button class="topbar-logout-btn" id="topbarLogoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </button>
            </div>
        </header>

        <!-- Dashboard Content -->
        <div class="dashboard-content">
            <!-- Welcome Banner -->
            <div class="welcome-banner">
                <span class="welcome-banner-role">Program Head</span>
                <h1>Welcome back, <span id="welcomeName">Program Head</span>!</h1>
                <p>Monitor faculty performance, manage evaluations, and generate reports for your department.</p>
            </div>

            <!-- Stats Row -->
            <div class="stats-row">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon gold">
                            <i class="fas fa-chalkboard-teacher"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">12</div>
                    <div class="stat-card-label">Total Faculty</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon blue">
                            <i class="fas fa-user-graduate"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">486</div>
                    <div class="stat-card-label">Total Students</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon green">
                            <i class="fas fa-star"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">4.5</div>
                    <div class="stat-card-label">Avg Rating</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon purple">
                            <i class="fas fa-clipboard-check"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">98%</div>
                    <div class="stat-card-label">Eval Completed</div>
                </div>
            </div>

            <!-- Content Grid -->
            <div class="content-grid">
                <!-- Recent Activity -->
                <div class="content-card">
                    <div class="content-card-header">
                        <h3><i class="fas fa-clock"></i> Recent Activity</h3>
                    </div>
                    <div class="content-card-body">
                        <ul class="activity-list">
                            <li class="activity-item">
                                <div class="activity-dot gold"></div>
                                <div>
                                    <div class="activity-text">New evaluation submitted for Prof. Martinez - BSBA 301</div>
                                    <div class="activity-time">2 hours ago</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot blue"></div>
                                <div>
                                    <div class="activity-text">3 new faculty members added to BSBA program</div>
                                    <div class="activity-time">Yesterday</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot green"></div>
                                <div>
                                    <div class="activity-text">Quarterly performance report generated</div>
                                    <div class="activity-time">2 days ago</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot gold"></div>
                                <div>
                                    <div class="activity-text">Faculty development workshop scheduled</div>
                                    <div class="activity-time">3 days ago</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="content-card">
                    <div class="content-card-header">
                        <h3><i class="fas fa-bolt"></i> Quick Actions</h3>
                    </div>
                    <div class="content-card-body">
                        <div class="quick-actions">
                            <a href="#" class="quick-action-btn">
                                <i class="fas fa-clipboard-list"></i>
                                <span>Evaluate Faculty</span>
                            </a>
                            <a href="#" class="quick-action-btn">
                                <i class="fas fa-user-plus"></i>
                                <span>Add Faculty</span>
                            </a>
                            <a href="#" class="quick-action-btn">
                                <i class="fas fa-file-alt"></i>
                                <span>Generate Report</span>
                            </a>
                            <a href="#" class="quick-action-btn">
                                <i class="fas fa-user-edit"></i>
                                <span>Update Profile</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Faculty Table -->
            <div class="content-card faculty-card">
                <div class="content-card-header">
                    <h3><i class="fas fa-users"></i> Faculty Members</h3>
                </div>
                <div class="content-card-body">
                    <table class="faculty-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Courses</th>
                                <th>Rating</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Dr. Sarah Johnson</td>
                                <td>BSBA</td>
                                <td>5</td>
                                <td><span class="rating-badge">4.8</span></td>
                                <td><span class="status-active">Active</span></td>
                            </tr>
                            <tr>
                                <td>Prof. Michael Chen</td>
                                <td>BSBA</td>
                                <td>4</td>
                                <td><span class="rating-badge">4.6</span></td>
                                <td><span class="status-active">Active</span></td>
                            </tr>
                            <tr>
                                <td>Dr. Emily Rodriguez</td>
                                <td>BSBA</td>
                                <td>6</td>
                                <td><span class="rating-badge">4.9</span></td>
                                <td><span class="status-active">Active</span></td>
                            </tr>
                            <tr>
                                <td>Prof. David Kim</td>
                                <td>BSBA</td>
                                <td>4</td>
                                <td><span class="rating-badge">4.3</span></td>
                                <td><span class="status-active">Active</span></td>
                            </tr>
                            <tr>
                                <td>Dr. Lisa Thompson</td>
                                <td>BSBA</td>
                                <td>5</td>
                                <td><span class="rating-badge">4.7</span></td>
                                <td><span class="status-active">Active</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Toast -->
    <div class="toast" id="toast">
        <i class="fas fa-check-circle toast-icon"></i>
        <span class="toast-message" id="toastMessage">Success!</span>
    </div>

    <script type="module" src="./js/program_head_dashboard.js"></script>
</body>

</html>
