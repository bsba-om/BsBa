// ========================================
// Instructor Dashboard JavaScript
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
    const firstName = profile?.first_name || user?.user_metadata?.first_name || 'Instructor';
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
// Mentees Dropdown Toggle
// ========================================
function initMenteesDropdown() {
    const toggle = document.getElementById('menteesToggle');
    const dropdown = document.getElementById('menteesDropdown');

    if (!toggle || !dropdown) return;

    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        toggle.classList.toggle('open');
        dropdown.classList.toggle('open');
    });

    // Handle dropdown item clicks
    const dropdownItems = dropdown.querySelectorAll('.sidebar-dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const year = item.getAttribute('data-year');

            // Remove active from all dropdown items
            dropdownItems.forEach(di => di.classList.remove('active'));
            item.classList.add('active');

            // Navigate to mentees page with selected year
            navigateToPage('mentees', year);
        });
    });
}

// ========================================
// Page Navigation
// ========================================
let currentPage = 'dashboard';

function navigateToPage(page, yearLevel) {
    // Hide all pages
    document.querySelectorAll('.dashboard-content').forEach(p => {
        p.classList.add('page-hidden');
    });

    // Remove active from all sidebar nav items
    document.querySelectorAll('.sidebar-nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected page
    const pageEl = document.getElementById(`page-${page}`);
    if (pageEl) {
        pageEl.classList.remove('page-hidden');
        pageEl.classList.add('page-animate');
    }

    // Set active nav item
    const activeNav = document.querySelector(`.sidebar-nav-item[data-page="${page}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    // If navigating to mentees, also highlight the dropdown toggle
    if (page === 'mentees') {
        const menteesToggle = document.getElementById('menteesToggle');
        if (menteesToggle) {
            menteesToggle.classList.add('active');
            menteesToggle.classList.add('open');
        }
        const menteesDropdown = document.getElementById('menteesDropdown');
        if (menteesDropdown) menteesDropdown.classList.add('open');
    }

    // Update topbar title
    const topbarTitle = document.querySelector('.topbar-title');
    const topbarSubtitle = document.querySelector('.topbar-subtitle');

    switch (page) {
        case 'dashboard':
            if (topbarTitle) topbarTitle.textContent = 'Instructor Dashboard';
            if (topbarSubtitle) topbarSubtitle.textContent = 'Welcome to your teaching portal';
            break;
        case 'evaluations':
            if (topbarTitle) topbarTitle.textContent = 'My Student Evaluations';
            if (topbarSubtitle) topbarSubtitle.textContent = 'View and manage student evaluation results';
            renderEvaluationsPage();
            break;
        case 'mentees':
            if (topbarTitle) topbarTitle.textContent = 'My Mentees';
            if (topbarSubtitle) topbarSubtitle.textContent = 'Manage and monitor your assigned mentees';
            renderMenteesPage(yearLevel || '1');
            break;
        case 'class':
            if (topbarTitle) topbarTitle.textContent = 'Class Management';
            if (topbarSubtitle) topbarSubtitle.textContent = 'Manage your classes, add students, and handle enrollments';
            initClassPage();
            break;
    }

    currentPage = page;

    // Close mobile sidebar
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
}

function initNavigation() {
    // Sidebar nav items
    document.querySelectorAll('.sidebar-nav-item[data-page]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            navigateToPage(page);
        });
    });

    // Quick action buttons
    document.querySelectorAll('.quick-action-btn[data-action]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const action = btn.getAttribute('data-action');
            if (action === 'mentees') {
                navigateToPage('mentees', '1');
            } else {
                navigateToPage(action);
            }
        });
    });
}

// ========================================
// Student Evaluations Page (Rating Removed, Edit/Evaluate Added)
// ========================================
const evaluationsData = [
    { id: 1, student: 'Maria Santos', course: 'Financial Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-20', comments: 'Excellent performance in all areas.' },
    { id: 2, student: 'Juan Dela Cruz', course: 'Marketing Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-18', comments: 'Good understanding of marketing concepts.' },
    { id: 3, student: 'Ana Reyes', course: 'Operations Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-15', comments: 'Needs improvement in operations analysis.' },
    { id: 4, student: 'Carlos Garcia', course: 'Financial Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-14', comments: 'Strong analytical skills.' },
    { id: 5, student: 'Rosa Mendoza', course: 'Marketing Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-12', comments: 'Outstanding marketing strategies.' },
    { id: 6, student: 'Pedro Lim', course: 'Operations Management', semester: '2nd Sem 2025-2026', status: 'Pending', date: '2026-02-10', comments: '' },
    { id: 7, student: 'Elena Cruz', course: 'Financial Management', semester: '2nd Sem 2025-2026', status: 'In Progress', date: '2026-02-08', comments: '' },
    { id: 8, student: 'Miguel Torres', course: 'Marketing Management', semester: '2nd Sem 2025-2026', status: 'Completed', date: '2026-02-05', comments: 'Very creative approach to marketing.' },
];

function getStatusClass(status) {
    return status.toLowerCase().replace(' ', '-');
}

function renderEvaluationsPage() {
    const container = document.getElementById('page-evaluations');
    if (!container) return;

    const totalEvals = evaluationsData.length;
    const completedEvals = evaluationsData.filter(e => e.status === 'Completed').length;
    const pendingEvals = evaluationsData.filter(e => e.status === 'Pending' || e.status === 'In Progress').length;

    container.innerHTML = `
        <div class="eval-page-header">
            <h2><i class="fas fa-clipboard-list"></i> My Student Evaluations</h2>
            <div class="eval-filter-bar">
                <select class="eval-filter-select" id="evalCourseFilter">
                    <option value="all">All Courses</option>
                    <option value="Financial Management">Financial Management</option>
                    <option value="Marketing Management">Marketing Management</option>
                    <option value="Operations Management">Operations Management</option>
                </select>
                <select class="eval-filter-select" id="evalStatusFilter">
                    <option value="all">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                </select>
                <input type="text" class="eval-search-input" id="evalSearchInput" placeholder="Search student...">
            </div>
        </div>

        <div class="eval-summary-row">
            <div class="eval-summary-card">
                <div class="eval-summary-icon teal">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <div class="eval-summary-info">
                    <h4>${totalEvals}</h4>
                    <p>Total Evaluations</p>
                </div>
            </div>
            <div class="eval-summary-card">
                <div class="eval-summary-icon amber">
                    <i class="fas fa-check-double"></i>
                </div>
                <div class="eval-summary-info">
                    <h4>${completedEvals}</h4>
                    <p>Completed</p>
                </div>
            </div>
            <div class="eval-summary-card">
                <div class="eval-summary-icon rose">
                    <i class="fas fa-hourglass-half"></i>
                </div>
                <div class="eval-summary-info">
                    <h4>${pendingEvals}</h4>
                    <p>Pending / In Progress</p>
                </div>
            </div>
        </div>

        <div class="eval-table-card">
            <div class="eval-table-header">
                <h3><i class="fas fa-table"></i> Evaluation Records</h3>
            </div>
            <div class="eval-table-wrapper">
                <table class="eval-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Student Name</th>
                            <th>Course</th>
                            <th>Semester</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="evalTableBody">
                        ${renderEvalTableRows(evaluationsData)}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Evaluation Modal -->
        <div class="modal-overlay" id="evalModalOverlay">
            <div class="modal-container">
                <div class="modal-header">
                    <h3 id="evalModalTitle"><i class="fas fa-edit"></i> Edit Evaluation</h3>
                    <button class="modal-close-btn" id="evalModalClose"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <form id="evalForm">
                        <input type="hidden" id="evalFormId">
                        <div class="form-group">
                            <label for="evalFormStudent">Student Name</label>
                            <input type="text" id="evalFormStudent" class="form-input" readonly>
                        </div>
                        <div class="form-group">
                            <label for="evalFormCourse">Course</label>
                            <input type="text" id="evalFormCourse" class="form-input" readonly>
                        </div>
                        <div class="form-group">
                            <label for="evalFormStatus">Status</label>
                            <select id="evalFormStatus" class="form-input">
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="evalFormComments">Evaluation Comments</label>
                            <textarea id="evalFormComments" class="form-input form-textarea" rows="4" placeholder="Enter your evaluation comments here..."></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn-cancel" id="evalFormCancel">Cancel</button>
                            <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save Evaluation</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    // Init filters
    initEvalFilters();
    // Init evaluation modal
    initEvalModal();
}

function renderEvalTableRows(data) {
    if (data.length === 0) {
        return `<tr><td colspan="7" style="text-align:center; padding:40px; color:var(--light-text);">No evaluations found.</td></tr>`;
    }
    return data.map((item, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td><strong>${item.student}</strong></td>
            <td>${item.course}</td>
            <td>${item.semester}</td>
            <td><span class="status-badge ${getStatusClass(item.status)}">${item.status}</span></td>
            <td>${new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
            <td>
                <button class="action-btn action-btn-edit eval-edit-btn" data-eval-id="${item.id}" title="Edit & Evaluate">
                    <i class="fas fa-pen"></i> Evaluate
                </button>
            </td>
        </tr>
    `).join('');
}

function initEvalFilters() {
    const courseFilter = document.getElementById('evalCourseFilter');
    const statusFilter = document.getElementById('evalStatusFilter');
    const searchInput = document.getElementById('evalSearchInput');
    const tableBody = document.getElementById('evalTableBody');

    function applyFilters() {
        const courseVal = courseFilter ? courseFilter.value : 'all';
        const statusVal = statusFilter ? statusFilter.value : 'all';
        const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';

        let filtered = evaluationsData.filter(e => {
            const courseMatch = courseVal === 'all' || e.course.includes(courseVal);
            const statusMatch = statusVal === 'all' || e.status === statusVal;
            const searchMatch = !searchVal || e.student.toLowerCase().includes(searchVal);
            return courseMatch && statusMatch && searchMatch;
        });

        if (tableBody) {
            tableBody.innerHTML = renderEvalTableRows(filtered);
            // Re-bind edit buttons after re-render
            bindEvalEditButtons();
        }
    }

    if (courseFilter) courseFilter.addEventListener('change', applyFilters);
    if (statusFilter) statusFilter.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
}

function initEvalModal() {
    const overlay = document.getElementById('evalModalOverlay');
    const closeBtn = document.getElementById('evalModalClose');
    const cancelBtn = document.getElementById('evalFormCancel');
    const form = document.getElementById('evalForm');

    function closeModal() {
        if (overlay) overlay.classList.remove('active');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = parseInt(document.getElementById('evalFormId').value);
            const status = document.getElementById('evalFormStatus').value;
            const comments = document.getElementById('evalFormComments').value;

            // Update the evaluation data
            const evalItem = evaluationsData.find(ev => ev.id === id);
            if (evalItem) {
                evalItem.status = status;
                evalItem.comments = comments;
                evalItem.date = new Date().toISOString().split('T')[0];
                showToast('Evaluation saved successfully!');
                closeModal();
                renderEvaluationsPage();
            }
        });
    }

    // Bind edit buttons
    bindEvalEditButtons();
}

function bindEvalEditButtons() {
    document.querySelectorAll('.eval-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const evalId = parseInt(btn.getAttribute('data-eval-id'));
            const evalItem = evaluationsData.find(ev => ev.id === evalId);
            if (!evalItem) return;

            document.getElementById('evalFormId').value = evalItem.id;
            document.getElementById('evalFormStudent').value = evalItem.student;
            document.getElementById('evalFormCourse').value = evalItem.course;
            document.getElementById('evalFormStatus').value = evalItem.status;
            document.getElementById('evalFormComments').value = evalItem.comments || '';

            const overlay = document.getElementById('evalModalOverlay');
            if (overlay) overlay.classList.add('active');
        });
    });
}

// ========================================
// Mentees Page (Courses changed, Add/Edit/Delete buttons)
// ========================================
const coursesAvailable = ['Financial Management', 'Marketing Management', 'Operations Management'];

const menteesData = {
    '1': [
        { name: 'Anna Bautista', studentId: 'BSBA-2025-001', course: 'Financial Management', gpa: 3.8, status: 'Regular', contact: 'anna.b@email.com' },
        { name: 'Mark Rivera', studentId: 'BSBA-2025-002', course: 'Marketing Management', gpa: 3.2, status: 'Regular', contact: 'mark.r@email.com' },
        { name: 'Sophia Tan', studentId: 'BSBA-2025-003', course: 'Operations Management', gpa: 2.8, status: 'Probation', contact: 'sophia.t@email.com' },
        { name: 'James Cruz', studentId: 'BSBA-2025-004', course: 'Financial Management', gpa: 3.5, status: 'Regular', contact: 'james.c@email.com' },
        { name: 'Ella Reyes', studentId: 'BSBA-2025-005', course: 'Marketing Management', gpa: 3.9, status: "Dean's List", contact: 'ella.r@email.com' },
        { name: 'Luis Garcia', studentId: 'BSBA-2025-006', course: 'Operations Management', gpa: 2.5, status: 'Probation', contact: 'luis.g@email.com' },
    ],
    '2': [
        { name: 'Patricia Lim', studentId: 'BSBA-2024-001', course: 'Financial Management', gpa: 3.6, status: 'Regular', contact: 'patricia.l@email.com' },
        { name: 'Daniel Santos', studentId: 'BSBA-2024-002', course: 'Marketing Management', gpa: 4.0, status: "Dean's List", contact: 'daniel.s@email.com' },
        { name: 'Grace Mendoza', studentId: 'BSBA-2024-003', course: 'Operations Management', gpa: 3.1, status: 'Regular', contact: 'grace.m@email.com' },
        { name: 'Kevin Torres', studentId: 'BSBA-2024-004', course: 'Financial Management', gpa: 2.9, status: 'Regular', contact: 'kevin.t@email.com' },
        { name: 'Mia Flores', studentId: 'BSBA-2024-005', course: 'Marketing Management', gpa: 3.7, status: 'Regular', contact: 'mia.f@email.com' },
    ],
    '3': [
        { name: 'Roberto Aquino', studentId: 'BSBA-2023-001', course: 'Operations Management', gpa: 3.4, status: 'Regular', contact: 'roberto.a@email.com' },
        { name: 'Christine Dela Rosa', studentId: 'BSBA-2023-002', course: 'Financial Management', gpa: 3.9, status: "Dean's List", contact: 'christine.d@email.com' },
        { name: 'Andrew Villanueva', studentId: 'BSBA-2023-003', course: 'Marketing Management', gpa: 2.7, status: 'Probation', contact: 'andrew.v@email.com' },
        { name: 'Isabella Ramos', studentId: 'BSBA-2023-004', course: 'Operations Management', gpa: 3.3, status: 'Regular', contact: 'isabella.r@email.com' },
    ],
    '4': [
        { name: 'Rafael Gonzales', studentId: 'BSBA-2022-001', course: 'Financial Management', gpa: 3.7, status: 'Regular', contact: 'rafael.g@email.com' },
        { name: 'Camille Hernandez', studentId: 'BSBA-2022-002', course: 'Marketing Management', gpa: 4.0, status: "Dean's List", contact: 'camille.h@email.com' },
        { name: 'Nathan Perez', studentId: 'BSBA-2022-003', course: 'Operations Management', gpa: 3.0, status: 'Regular', contact: 'nathan.p@email.com' },
    ],
};

const yearLabels = {
    '1': 'First Year',
    '2': 'Second Year',
    '3': 'Third Year',
    '4': 'Fourth Year',
};

let currentMenteeYear = '1';

function getGpaClass(gpa) {
    if (gpa >= 3.5) return 'gpa-high';
    if (gpa >= 3.0) return 'gpa-mid';
    if (gpa >= 2.5) return 'gpa-low';
    return 'gpa-critical';
}

function getAvatarBg(index) {
    return `bg-${(index % 6) + 1}`;
}

function getInitials(name) {
    const parts = name.split(' ');
    return parts.length >= 2
        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
        : name.substring(0, 2).toUpperCase();
}

function renderMenteesPage(year) {
    currentMenteeYear = year;
    const container = document.getElementById('page-mentees');
    if (!container) return;

    const students = menteesData[year] || [];
    const totalStudents = students.length;
    const regularCount = students.filter(s => s.status === 'Regular').length;
    const deansCount = students.filter(s => s.status === "Dean's List").length;
    const probationCount = students.filter(s => s.status === 'Probation').length;

    container.innerHTML = `
        <div class="mentees-page-header">
            <h2><i class="fas fa-user-friends"></i> My Mentees</h2>
            <div class="mentees-header-right">
                <div class="mentees-year-badge">
                    <i class="fas fa-graduation-cap"></i>
                    ${yearLabels[year]}
                </div>
                <button class="btn-add-mentee" id="addMenteeBtn">
                    <i class="fas fa-plus"></i> Add Mentee
                </button>
            </div>
        </div>

        <div class="mentees-year-tabs">
            ${['1', '2', '3', '4'].map(y => `
                <button class="mentees-year-tab ${y === year ? 'active' : ''}" data-tab-year="${y}">
                    ${yearLabels[y]}
                </button>
            `).join('')}
        </div>

        <div class="mentees-summary-row">
            <div class="mentees-summary-card">
                <div class="summary-number">${totalStudents}</div>
                <div class="summary-label">Total Mentees</div>
            </div>
            <div class="mentees-summary-card">
                <div class="summary-number" style="color: var(--success-color);">${regularCount}</div>
                <div class="summary-label">Regular</div>
            </div>
            <div class="mentees-summary-card">
                <div class="summary-number" style="color: var(--gold-dark);">${deansCount}</div>
                <div class="summary-label">Dean's List</div>
            </div>
            <div class="mentees-summary-card">
                <div class="summary-number" style="color: var(--danger-color);">${probationCount}</div>
                <div class="summary-label">Probation</div>
            </div>
        </div>

        <div class="mentees-grid" id="menteesGrid">
            ${students.map((s, i) => `
                <div class="mentee-card">
                    <div class="mentee-card-top">
                        <div class="mentee-avatar ${getAvatarBg(i)}">
                            ${getInitials(s.name)}
                        </div>
                        <div class="mentee-info">
                            <h4>${s.name}</h4>
                            <p>${s.studentId}</p>
                        </div>
                    </div>
                    <div class="mentee-details">
                        <div class="mentee-detail-row">
                            <span class="mentee-detail-label">Course</span>
                            <span class="mentee-detail-value">${s.course}</span>
                        </div>
                        <div class="mentee-detail-row">
                            <span class="mentee-detail-label">GPA</span>
                            <span class="mentee-detail-value ${getGpaClass(s.gpa)}">${s.gpa.toFixed(1)}</span>
                        </div>
                        <div class="mentee-detail-row">
                            <span class="mentee-detail-label">Status</span>
                            <span class="mentee-detail-value">${s.status}</span>
                        </div>
                        <div class="mentee-detail-row">
                            <span class="mentee-detail-label">Contact</span>
                            <span class="mentee-detail-value" style="font-size:12px;">${s.contact}</span>
                        </div>
                    </div>
                    <div class="mentee-card-actions">
                        <button class="action-btn action-btn-edit mentee-edit-btn" data-year="${year}" data-index="${i}" title="Edit Mentee">
                            <i class="fas fa-pen"></i> Edit
                        </button>
                        <button class="action-btn action-btn-delete mentee-delete-btn" data-year="${year}" data-index="${i}" title="Delete Mentee">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>

        <!-- Add/Edit Mentee Modal -->
        <div class="modal-overlay" id="menteeModalOverlay">
            <div class="modal-container">
                <div class="modal-header">
                    <h3 id="menteeModalTitle"><i class="fas fa-user-plus"></i> Add Mentee</h3>
                    <button class="modal-close-btn" id="menteeModalClose"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <form id="menteeForm">
                        <input type="hidden" id="menteeFormIndex" value="-1">
                        <div class="form-group">
                            <label for="menteeFormName">Full Name</label>
                            <input type="text" id="menteeFormName" class="form-input" placeholder="Enter full name" required>
                        </div>
                        <div class="form-group">
                            <label for="menteeFormStudentId">Student ID</label>
                            <input type="text" id="menteeFormStudentId" class="form-input" placeholder="e.g. BSBA-2025-007" required>
                        </div>
                        <div class="form-group">
                            <label for="menteeFormCourse">Course</label>
                            <select id="menteeFormCourse" class="form-input" required>
                                ${coursesAvailable.map(c => `<option value="${c}">${c}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="menteeFormGpa">GPA</label>
                            <input type="number" id="menteeFormGpa" class="form-input" step="0.1" min="0" max="4.0" placeholder="e.g. 3.5" required>
                        </div>
                        <div class="form-group">
                            <label for="menteeFormStatus">Status</label>
                            <select id="menteeFormStatus" class="form-input" required>
                                <option value="Regular">Regular</option>
                                <option value="Dean's List">Dean's List</option>
                                <option value="Probation">Probation</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="menteeFormContact">Contact Email</label>
                            <input type="email" id="menteeFormContact" class="form-input" placeholder="e.g. student@email.com" required>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn-cancel" id="menteeFormCancel">Cancel</button>
                            <button type="submit" class="btn-save" id="menteeFormSubmit"><i class="fas fa-save"></i> Save Mentee</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- Delete Confirmation Modal -->
        <div class="modal-overlay" id="deleteModalOverlay">
            <div class="modal-container modal-sm">
                <div class="modal-header modal-header-danger">
                    <h3><i class="fas fa-exclamation-triangle"></i> Confirm Delete</h3>
                    <button class="modal-close-btn" id="deleteModalClose"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <p class="delete-confirm-text">Are you sure you want to delete <strong id="deleteMenteeName"></strong>? This action cannot be undone.</p>
                    <input type="hidden" id="deleteYear">
                    <input type="hidden" id="deleteIndex">
                    <div class="form-actions">
                        <button type="button" class="btn-cancel" id="deleteModalCancel">Cancel</button>
                        <button type="button" class="btn-delete" id="deleteConfirmBtn"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Init year tab clicks
    container.querySelectorAll('.mentees-year-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const y = tab.getAttribute('data-tab-year');
            renderMenteesPage(y);

            // Also update sidebar dropdown active state
            document.querySelectorAll('.sidebar-dropdown-item').forEach(di => di.classList.remove('active'));
            const sidebarItem = document.querySelector(`.sidebar-dropdown-item[data-year="${y}"]`);
            if (sidebarItem) sidebarItem.classList.add('active');
        });
    });

    // Init mentee modal
    initMenteeModal(year);
    // Init delete modal
    initDeleteModal(year);
}

function initMenteeModal(year) {
    const overlay = document.getElementById('menteeModalOverlay');
    const closeBtn = document.getElementById('menteeModalClose');
    const cancelBtn = document.getElementById('menteeFormCancel');
    const addBtn = document.getElementById('addMenteeBtn');
    const form = document.getElementById('menteeForm');
    const modalTitle = document.getElementById('menteeModalTitle');

    function openModal() {
        if (overlay) overlay.classList.add('active');
    }

    function closeModal() {
        if (overlay) overlay.classList.remove('active');
    }

    // Add button
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            // Reset form for adding
            form.reset();
            document.getElementById('menteeFormIndex').value = '-1';
            modalTitle.innerHTML = '<i class="fas fa-user-plus"></i> Add Mentee';
            openModal();
        });
    }

    // Edit buttons
    document.querySelectorAll('.mentee-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const y = btn.getAttribute('data-year');
            const idx = parseInt(btn.getAttribute('data-index'));
            const student = menteesData[y][idx];
            if (!student) return;

            document.getElementById('menteeFormIndex').value = idx;
            document.getElementById('menteeFormName').value = student.name;
            document.getElementById('menteeFormStudentId').value = student.studentId;
            document.getElementById('menteeFormCourse').value = student.course;
            document.getElementById('menteeFormGpa').value = student.gpa;
            document.getElementById('menteeFormStatus').value = student.status;
            document.getElementById('menteeFormContact').value = student.contact;
            modalTitle.innerHTML = '<i class="fas fa-user-edit"></i> Edit Mentee';
            openModal();
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    // Form submit
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const idx = parseInt(document.getElementById('menteeFormIndex').value);
            const mentee = {
                name: document.getElementById('menteeFormName').value.trim(),
                studentId: document.getElementById('menteeFormStudentId').value.trim(),
                course: document.getElementById('menteeFormCourse').value,
                gpa: parseFloat(document.getElementById('menteeFormGpa').value),
                status: document.getElementById('menteeFormStatus').value,
                contact: document.getElementById('menteeFormContact').value.trim(),
            };

            if (idx === -1) {
                // Add new mentee
                if (!menteesData[year]) menteesData[year] = [];
                menteesData[year].push(mentee);
                showToast('Mentee added successfully!');
            } else {
                // Edit existing mentee
                menteesData[year][idx] = mentee;
                showToast('Mentee updated successfully!');
            }

            closeModal();
            renderMenteesPage(year);
        });
    }
}

function initDeleteModal(year) {
    const overlay = document.getElementById('deleteModalOverlay');
    const closeBtn = document.getElementById('deleteModalClose');
    const cancelBtn = document.getElementById('deleteModalCancel');
    const confirmBtn = document.getElementById('deleteConfirmBtn');

    function closeModal() {
        if (overlay) overlay.classList.remove('active');
    }

    // Delete buttons on cards
    document.querySelectorAll('.mentee-delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const y = btn.getAttribute('data-year');
            const idx = parseInt(btn.getAttribute('data-index'));
            const student = menteesData[y][idx];
            if (!student) return;

            document.getElementById('deleteMenteeName').textContent = student.name;
            document.getElementById('deleteYear').value = y;
            document.getElementById('deleteIndex').value = idx;
            if (overlay) overlay.classList.add('active');
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            const y = document.getElementById('deleteYear').value;
            const idx = parseInt(document.getElementById('deleteIndex').value);

            if (menteesData[y] && menteesData[y][idx]) {
                menteesData[y].splice(idx, 1);
                showToast('Mentee deleted successfully!');
                closeModal();
                renderMenteesPage(y);
            }
        });
    }
}

// ========================================
// Class Page
// ========================================
function initClassPage() {
    // Add Class Toggle Button
    const addClassBtn = document.getElementById('addClassBtn');
    const addClassContainer = document.getElementById('addClassContainer');
    const addClassCloseBtn = document.getElementById('addClassCloseBtn');
    const addClassForm = document.getElementById('addClassForm');

    // Toggle to show form
    if (addClassBtn) {
        addClassBtn.addEventListener('click', () => {
            addClassBtn.style.display = 'none';
            addClassContainer.classList.remove('hidden');
        });
    }

    // Close button to hide form
    if (addClassCloseBtn) {
        addClassCloseBtn.addEventListener('click', () => {
            addClassContainer.classList.add('hidden');
            addClassBtn.style.display = 'flex';
            // Reset form when closing
            if (addClassForm) addClassForm.reset();
        });
    }

    // Add Class Form Submit
    if (addClassForm) {
        addClassForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const courseCode = document.getElementById('courseCode').value.trim();
            const courseName = document.getElementById('courseName').value.trim();

            showToast(`Class ${courseCode} - ${courseName} added successfully!`);
            addClassForm.reset();
            // Optionally close the form after adding
            addClassContainer.classList.add('hidden');
            addClassBtn.style.display = 'flex';
        });
    }

    // Student Search
    const studentSearch = document.getElementById('studentSearch');
    const searchYearFilter = document.getElementById('searchYearFilter');
    const searchCourseFilter = document.getElementById('searchCourseFilter');

    function filterStudents() {
        const searchVal = studentSearch ? studentSearch.value.toLowerCase().trim() : '';
        const yearVal = searchYearFilter ? searchYearFilter.value : '';
        const courseVal = searchCourseFilter ? searchCourseFilter.value : '';

        const studentItems = document.querySelectorAll('.student-item');
        let visibleCount = 0;

        studentItems.forEach(item => {
            const name = item.querySelector('.student-name').textContent.toLowerCase();
            const details = item.querySelector('.student-details').textContent.toLowerCase();
            
            const matchesSearch = !searchVal || name.includes(searchVal) || details.includes(searchVal);
            const matchesYear = !yearVal || details.includes(`year`);
            const matchesCourse = !courseVal || details.includes(courseVal.toLowerCase());

            if (matchesSearch && matchesYear && matchesCourse) {
                item.style.display = 'flex';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });

        const resultCount = document.getElementById('resultCount');
        if (resultCount) {
            resultCount.textContent = `${visibleCount} student${visibleCount !== 1 ? 's' : ''} found`;
        }
    }

    if (studentSearch) studentSearch.addEventListener('input', filterStudents);
    if (searchYearFilter) searchYearFilter.addEventListener('change', filterStudents);
    if (searchCourseFilter) searchCourseFilter.addEventListener('change', filterStudents);

    // Kick Student Buttons
    document.querySelectorAll('.btn-kick').forEach(btn => {
        btn.addEventListener('click', () => {
            const studentItem = btn.closest('.student-item');
            const studentName = studentItem.querySelector('.student-name').textContent;
            
            if (confirm(`Are you sure you want to kick ${studentName} from the class?`)) {
                studentItem.remove();
                showToast(`${studentName} has been removed from the class`);
                filterStudents();
            }
        });
    });

    // Filter Tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');
            const rows = document.querySelectorAll('#classTableBody tr');

            rows.forEach(row => {
                const statusBadge = row.querySelector('.status-badge');
                if (filter === 'all') {
                    row.style.display = '';
                } else if (statusBadge) {
                    const isActive = statusBadge.classList.contains('active');
                    if (filter === 'active' && isActive) {
                        row.style.display = '';
                    } else if (filter === 'inactive' && !isActive) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                }
            });
        });
    });

    // Quick Tools
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tool = btn.getAttribute('data-tool');
            switch(tool) {
                case 'export':
                    showToast('Exporting class list...');
                    break;
                case 'import':
                    showToast('Opening import dialog...');
                    break;
                case 'message':
                    showToast('Opening message composer...');
                    break;
                case 'schedule':
                    showToast('Opening class schedule...');
                    break;
                case 'attendance':
                    showToast('Opening attendance tracker...');
                    break;
                case 'grades':
                    showToast('Opening grade book...');
                    break;
            }
        });
    });
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', async () => {
    const userData = await checkAuth();
    if (userData) {
        populateUserInfo(userData);
    }
    initSidebarToggle();
    initMenteesDropdown();
    initNavigation();
    initLogout();
});

// ========================================
// Logout Functionality
// ========================================
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');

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

    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}