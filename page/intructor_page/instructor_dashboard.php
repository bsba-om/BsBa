<?php include '../../database/config.php'; ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="https://public-frontend-cos.metadl.com/mgx/img/favicon_atoms.ico" type="image/x-icon">
    <title>Instructor Dashboard - Faculty Evaluation System</title>
    <link rel="stylesheet" href="./css/common.css">
    <link rel="stylesheet" href="./css/dashboard.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body class="dashboard-page">
    <div class="dashboard-bg-image"></div>
    <div class="loading-overlay" id="loadingOverlay">
        <div class="loading-spinner"></div>
        <p>Loading dashboard...</p>
    </div>

    <div class="sidebar-overlay" id="sidebarOverlay"></div>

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
                <i class="fas fa-chalkboard-teacher"></i>
            </div>
            <div class="sidebar-user-info">
                <span class="sidebar-user-name" id="sidebarUserName">Loading...</span>
                <span class="sidebar-user-role">Instructor</span>
            </div>
        </div>

        <nav class="sidebar-nav">
            <div class="sidebar-nav-label">Main Menu</div>
            <a href="#" class="sidebar-nav-item active" data-page="dashboard">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="#" class="sidebar-nav-item" data-page="evaluations">
                <i class="fas fa-clipboard-list"></i>
                <span>My Student Evaluations</span>
            </a>
            <a href="#" class="sidebar-nav-item" data-page="class">
                <i class="fas fa-school"></i>
                <span>Class</span>
            </a>

            <!-- Mentees Dropdown -->
            <div class="sidebar-dropdown">
                <a href="#" class="sidebar-nav-item sidebar-dropdown-toggle" id="menteesToggle">
                    <i class="fas fa-user-friends"></i>
                    <span>My Mentees</span>
                    <i class="fas fa-chevron-down dropdown-arrow"></i>
                </a>
                <div class="sidebar-dropdown-menu" id="menteesDropdown">
                    <a href="#" class="sidebar-dropdown-item" data-year="1">
                        <i class="fas fa-circle"></i>
                        <span>First Year</span>
                    </a>
                    <a href="#" class="sidebar-dropdown-item" data-year="2">
                        <i class="fas fa-circle"></i>
                        <span>Second Year</span>
                    </a>
                    <a href="#" class="sidebar-dropdown-item" data-year="3">
                        <i class="fas fa-circle"></i>
                        <span>Third Year</span>
                    </a>
                    <a href="#" class="sidebar-dropdown-item" data-year="4">
                        <i class="fas fa-circle"></i>
                        <span>Fourth Year</span>
                    </a>
                </div>
            </div>

            <div class="sidebar-nav-label">Account</div>
            <a href="#" class="sidebar-nav-item" data-page="profile">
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
                    <div class="topbar-title">Instructor Dashboard</div>
                    <div class="topbar-subtitle">Welcome to your teaching portal</div>
                </div>
            </div>
            <div class="topbar-right">
                <div class="topbar-date">
                    <i class="fas fa-calendar-alt"></i>
                    <span id="currentDate"></span>
                </div>
                <button class="topbar-logout" id="logoutBtn" title="Logout">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </button>
            </div>
        </header>

        <!-- Dashboard Content (Default Page) -->
        <div class="dashboard-content" id="page-dashboard">
            <!-- Welcome Banner -->
            <div class="welcome-banner">
                <span class="welcome-banner-role">Instructor</span>
                <h1>Welcome back, <span id="welcomeName">Instructor</span>!</h1>
                <p>Here's an overview of your teaching activities and evaluations. Stay on top of your performance metrics.</p>
            </div>

            <!-- Stats Row -->
            <div class="stats-row stats-row-3">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon gold">
                            <i class="fas fa-book-open"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">3</div>
                    <div class="stat-card-label">Active Courses</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon blue">
                            <i class="fas fa-users"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">142</div>
                    <div class="stat-card-label">Total Students</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-icon purple">
                            <i class="fas fa-clipboard-check"></i>
                        </div>
                    </div>
                    <div class="stat-card-value">12</div>
                    <div class="stat-card-label">Evaluations Completed</div>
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
                                    <div class="activity-text">New evaluation submitted for Financial Management</div>
                                    <div class="activity-time">2 hours ago</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot blue"></div>
                                <div>
                                    <div class="activity-text">Course schedule updated for 2nd Semester 2025-2026</div>
                                    <div class="activity-time">Yesterday</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot green"></div>
                                <div>
                                    <div class="activity-text">Performance report generated for January 2026</div>
                                    <div class="activity-time">2 days ago</div>
                                </div>
                            </li>
                            <li class="activity-item">
                                <div class="activity-dot gold"></div>
                                <div>
                                    <div class="activity-text">Student feedback received for Marketing Management</div>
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
                            <a href="#" class="quick-action-btn" data-action="evaluations">
                                <i class="fas fa-eye"></i>
                                <span>View My Evaluations</span>
                            </a>
                            <a href="#" class="quick-action-btn" data-action="mentees">
                                <i class="fas fa-user-friends"></i>
                                <span>View My Mentees</span>
                            </a>
                            <a href="#" class="quick-action-btn">
                                <i class="fas fa-book"></i>
                                <span>Course Materials</span>
                            </a>
                            <a href="#" class="quick-action-btn" data-action="profile">
                                <i class="fas fa-user-edit"></i>
                                <span>Update Profile</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="dashboard-content page-hidden" id="page-evaluations">
       
        </div>

        <div class="dashboard-content page-hidden" id="page-mentees">

        </div>

        <!-- Class Page Content -->
        <div class="dashboard-content page-hidden" id="page-class">
            <div class="welcome-banner">
                <span class="welcome-banner-role">Class Management</span>
                <h1>Manage Your Classes</h1>
                <p>Add classes, manage students, and handle course enrollments all in one place.</p>
            </div>

            <!-- Class Management Grid -->
            <div class="content-grid class-grid">
                <!-- Add Class Section -->
                <div class="content-card class-card">
                    <div class="content-card-header">
                        <h3><i class="fas fa-plus-circle"></i> Add Class</h3>
                    </div>
                    <div class="content-card-body">
                        <!-- Collapsed Add Class Button -->
                        <button id="addClassBtn" class="add-class-toggle-btn">
                            <i class="fas fa-plus"></i>
                            <span>Add New Class</span>
                        </button>
                        
                        <!-- Expanded Add Class Form -->
                        <div id="addClassContainer" class="add-class-container hidden">
                            <button type="button" class="add-class-close-btn" id="addClassCloseBtn">
                                <i class="fas fa-times"></i>
                            </button>
                            <form id="addClassForm" class="class-form">
                                <div class="form-group">
                                    <label for="courseCode"><i class="fas fa-code"></i> Course Code</label>
                                    <input type="text" id="courseCode" name="courseCode" placeholder="e.g., BSBA 101" required>
                                </div>
                                <div class="form-group">
                                    <label for="courseName"><i class="fas fa-book"></i> Course Name</label>
                                    <input type="text" id="courseName" name="courseName" placeholder="e.g., Financial Management" required>
                                </div>
                                <div class="form-group">
                                    <label for="section"><i class="fas fa-layer-group"></i> Section</label>
                                    <input type="text" id="section" name="section" placeholder="e.g., A, B, C" required>
                                </div>
                                <div class="form-group">
                                    <label for="semester"><i class="fas fa-calendar"></i> Semester</label>
                                    <select id="semester" name="semester" required>
                                        <option value="">Select Semester</option>
                                        <option value="1st Semester 2025-2026">1st Semester 2025-2026</option>
                                        <option value="2nd Semester 2025-2026">2nd Semester 2025-2026</option>
                                        <option value="Summer 2026">Summer 2026</option>
                                    </select>
                                </div>
                                <button type="submit" class="btn btn-primary btn-block">
                                    <i class="fas fa-plus"></i> Add Class
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <!-- Student Search Section -->
                <div class="content-card class-card">
                    <div class="content-card-header">
                        <h3><i class="fas fa-search"></i> Search Students</h3>
                    </div>
                    <div class="content-card-body">
                        <div class="search-box">
                            <div class="search-input-wrapper">
                                <i class="fas fa-search"></i>
                                <input type="text" id="studentSearch" placeholder="Search by name, student number, or email...">
                            </div>
                            <div class="search-filters">
                                <select id="searchYearFilter" class="search-filter">
                                    <option value="">All Years</option>
                                    <option value="1">First Year</option>
                                    <option value="2">Second Year</option>
                                    <option value="3">Third Year</option>
                                    <option value="4">Fourth Year</option>
                                </select>
                                <select id="searchCourseFilter" class="search-filter">
                                    <option value="">All Courses</option>
                                    <option value="Financial Management">Financial Management</option>
                                    <option value="Marketing Management">Marketing Management</option>
                                    <option value="Operational Management">Operational Management</option>
                                </select>
                            </div>
                        </div>
                        <div class="search-results" id="searchResults">
                            <div class="search-results-header">
                                <span>Search Results</span>
                                <span class="result-count" id="resultCount">0 students found</span>
                            </div>
                            <ul class="student-list" id="studentList">
                                <!-- Sample student items -->
                                <li class="student-item">
                                    <div class="student-avatar">
                                        <i class="fas fa-user"></i>
                                    </div>
                                    <div class="student-info">
                                        <div class="student-name">John Doe</div>
                                        <div class="student-details">BSBA - 2024-001 | First Year</div>
                                    </div>
                                    <div class="student-actions">
                                        <button class="btn-action btn-view" title="View Profile">
                                            <i class="fas fa-eye"></i>
                                        </button>
                                        <button class="btn-action btn-kick" title="Kick from Class">
                                            <i class="fas fa-user-minus"></i>
                                        </button>
                                    </div>
                                </li>
                                <li class="student-item">
                                    <div class="student-avatar">
                                        <i class="fas fa-user"></i>
                                    </div>
                                    <div class="student-info">
                                        <div class="student-name">Jane Smith</div>
                                        <div class="student-details">BSBA - 2024-015 | Second Year</div>
                                    </div>
                                    <div class="student-actions">
                                        <button class="btn-action btn-view" title="View Profile">
                                            <i class="fas fa-eye"></i>
                                        </button>
                                        <button class="btn-action btn-kick" title="Kick from Class">
                                            <i class="fas fa-user-minus"></i>
                                        </button>
                                    </div>
                                </li>
                                <li class="student-item">
                                    <div class="student-avatar">
                                        <i class="fas fa-user"></i>
                                    </div>
                                    <div class="student-info">
                                        <div class="student-name">Michael Johnson</div>
                                        <div class="student-details">BSBA - 2024-022 | First Year</div>
                                    </div>
                                    <div class="student-actions">
                                        <button class="btn-action btn-view" title="View Profile">
                                            <i class="fas fa-eye"></i>
                                        </button>
                                        <button class="btn-action btn-kick" title="Kick from Class">
                                            <i class="fas fa-user-minus"></i>
                                        </button>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Class List Section -->
                <div class="content-card class-card full-width">
                    <div class="content-card-header">
                        <h3><i class="fas fa-list"></i> Your Classes</h3>
                        <div class="class-filter-tabs">
                            <button class="filter-tab active" data-filter="all">All</button>
                            <button class="filter-tab" data-filter="active">Active</button>
                            <button class="filter-tab" data-filter="inactive">Inactive</button>
                        </div>
                    </div>
                    <div class="content-card-body">
                        <table class="class-table">
                            <thead>
                                <tr>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Section</th>
                                    <th>Semester</th>
                                    <th>Students</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody id="classTableBody">
                                <tr>
                                    <td><span class="course-code">BSBA 101</span></td>
                                    <td>Financial Management</td>
                                    <td>A</td>
                                    <td>1st Semester 2025-2026</td>
                                    <td><span class="student-count">35</span></td>
                                    <td><span class="status-badge active">Active</span></td>
                                    <td>
                                        <div class="table-actions">
                                            <button class="btn-action btn-view" title="View Class">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn-action btn-edit" title="Edit Class">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="btn-action btn-delete" title="Delete Class">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="course-code">BSBA 201</span></td>
                                    <td>Marketing Management</td>
                                    <td>B</td>
                                    <td>1st Semester 2025-2026</td>
                                    <td><span class="student-count">28</span></td>
                                    <td><span class="status-badge active">Active</span></td>
                                    <td>
                                        <div class="table-actions">
                                            <button class="btn-action btn-view" title="View Class">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn-action btn-edit" title="Edit Class">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="btn-action btn-delete" title="Delete Class">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="course-code">BSBA 102</span></td>
                                    <td>Operational Management</td>
                                    <td>A</td>
                                    <td>2nd Semester 2025-2026</td>
                                    <td><span class="student-count">0</span></td>
                                    <td><span class="status-badge inactive">Inactive</span></td>
                                    <td>
                                        <div class="table-actions">
                                            <button class="btn-action btn-view" title="View Class">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn-action btn-edit" title="Edit Class">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="btn-action btn-delete" title="Delete Class">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Quick Tools Section -->
                <div class="content-card class-card">
                    <div class="content-card-header">
                        <h3><i class="fas fa-tools"></i> Quick Tools</h3>
                    </div>
                    <div class="content-card-body">
                        <div class="quick-tools-grid">
                            <button class="tool-btn" data-tool="export">
                                <i class="fas fa-file-export"></i>
                                <span>Export Class List</span>
                            </button>
                            <button class="tool-btn" data-tool="import">
                                <i class="fas fa-file-import"></i>
                                <span>Import Students</span>
                            </button>
                            <button class="tool-btn" data-tool="message">
                                <i class="fas fa-envelope"></i>
                                <span>Send Message</span>
                            </button>
                            <button class="tool-btn" data-tool="schedule">
                                <i class="fas fa-calendar-alt"></i>
                                <span>Class Schedule</span>
                            </button>
                            <button class="tool-btn" data-tool="attendance">
                                <i class="fas fa-user-check"></i>
                                <span>Attendance</span>
                            </button>
                            <button class="tool-btn" data-tool="grades">
                                <i class="fas fa-chart-line"></i>
                                <span>Grade Book</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    <div class="toast" id="toast">
        <i class="fas fa-check-circle toast-icon"></i>
        <span class="toast-message" id="toastMessage">Success!</span>
    </div>

    <script type="module" src="./js/instructor_dashboard.js"></script>
</body>

</html>