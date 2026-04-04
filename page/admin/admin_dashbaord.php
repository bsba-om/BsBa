<?php
include '../../database/config.php';

try {
    $totalUsers = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    $totalInstructors = $pdo->query("SELECT COUNT(*) FROM instructors")->fetchColumn();
    $totalProgramHeads = $pdo->query("SELECT COUNT(*) FROM program_heads")->fetchColumn();
    $totalEvaluations = $pdo->query("SELECT COUNT(*) FROM evaluations")->fetchColumn();
} catch (PDOException $e) {
    $totalUsers = $totalInstructors = $totalProgramHeads = $totalEvaluations = 0;
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="https://public-frontend-cos.metadl.com/mgx/img/favicon_atoms.ico" type="image/x-icon">
    <title>Admin Dashboard - Faculty Evaluation System</title>
    <link rel="stylesheet" href="./css/common.css">
    <link rel="stylesheet" href="./css/dashboard.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body class="dashboard-page">
    <div class="dashboard-bg-image"></div>
    <div class="particles-dashboard"></div>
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
                <i class="fas fa-user-shield"></i>
            </div>
            <div class="sidebar-user-info">
                <span class="sidebar-user-name" id="sidebarUserName">Admin</span>
                <span class="sidebar-user-role">Administrator</span>
            </div>
        </div>

        <nav class="sidebar-nav">
            <div class="sidebar-nav-label">Main Menu</div>
            <a href="#" class="sidebar-nav-item active" data-page="dashboard">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="#" class="sidebar-nav-item" data-page="users">
                <i class="fas fa-users"></i>
                <span>Manage Users</span>
            </a>
            <a href="#" class="sidebar-nav-item" data-page="reports">
                <i class="fas fa-chart-bar"></i>
                <span>Reports</span>
            </a>
        </nav>
    </aside>

    <main class="main-content" id="mainContent">
        <header class="dashboard-header">
            <div class="header-left">
                <button class="sidebar-toggle" id="sidebarToggle">
                    <i class="fas fa-bars"></i>
                </button>
                <h1 class="page-title" id="pageTitle">Admin Dashboard</h1>
            </div>
            <div class="header-right">
                <div class="header-notifications">
                    <button class="notification-btn">
                        <i class="fas fa-bell"></i>
                        <span class="notification-badge">3</span>
                    </button>
                </div>
                <button class="theme-toggle" id="themeToggle" title="Toggle Theme">
                    <i class="fas fa-moon"></i>
                </button>
                <div class="header-user">
                    <div class="user-avatar">
                        <i class="fas fa-user-shield"></i>
                    </div>
                    <span class="user-name">Admin</span>
                </div>
            </div>
        </header>

        <div class="dashboard-content">
            <div class="stats-grid">
                <div class="stat-card stat-card-interactive" data-tooltip="Click to view user management">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Total Users</h3>
                        <p class="stat-number" id="totalUsers"><?php echo $totalUsers; ?></p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: <?php echo min($totalUsers * 10, 100); ?>%"></div>
                        </div>
                    </div>
                </div>
                <div class="stat-card stat-card-interactive" data-tooltip="Click to view instructor profiles">
                    <div class="stat-icon">
                        <i class="fas fa-chalkboard-teacher"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Instructors</h3>
                        <p class="stat-number" id="totalInstructors"><?php echo $totalInstructors; ?></p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: <?php echo $totalUsers > 0 ? ($totalInstructors / $totalUsers) * 100 : 0; ?>%"></div>
                        </div>
                    </div>
                </div>
                <div class="stat-card stat-card-interactive" data-tooltip="Click to view program head dashboard">
                    <div class="stat-icon">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Program Heads</h3>
                        <p class="stat-number" id="totalProgramHeads"><?php echo $totalProgramHeads; ?></p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: <?php echo $totalUsers > 0 ? ($totalProgramHeads / $totalUsers) * 100 : 0; ?>%"></div>
                        </div>
                    </div>
                </div>
                <div class="stat-card stat-card-interactive" data-tooltip="Click to view evaluation reports">
                    <div class="stat-icon">
                        <i class="fas fa-clipboard-list"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Total Evaluations</h3>
                        <p class="stat-number" id="totalEvaluations"><?php echo $totalEvaluations; ?></p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: <?php echo $totalUsers > 0 ? min(($totalEvaluations / $totalUsers) * 25, 100) : 0; ?>%"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="recent-activity">
                <h2>Recent Activity</h2>
                <div class="activity-list" id="activityList">
                    <!-- Activity items will be loaded here -->
                </div>
            </div>
        </div>
    </main>

    <script src="../../js/dashboard.js"></script>
</body>

</html>