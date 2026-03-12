// Main Application Logic
let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Auth Check & Setup
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
        window.location.href = 'index.html';
        return;
    }
    currentUser = JSON.parse(storedUser);

    document.getElementById('userNameDisplay').textContent = `Welcome, ${currentUser.name}`;

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('currentDateDisplay').textContent = `Today: ${today}`;

    // 2. Navigation
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            link.classList.add('active');
            const targetId = link.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            if (targetId === 'history') {
                renderAttendanceTable(window.attendanceData.getAllRecords());
            }
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });

    // 3. Mark Attendance & Undo (Stack DSA)
    const attendanceForm = document.getElementById('attendanceForm');
    const attendanceMsg = document.getElementById('attendanceMsg');

    attendanceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = document.getElementById('subjectSelect').value;
        const status = document.querySelector('input[name="status"]:checked').value;

        // Add to standard Array (for linear fallback)
        const record = window.attendanceData.addRecord(currentUser.id, today, subject, status, currentUser.name);

        if (record) {
            // Add to Hash Map
            window.AttendanceHash.addRecord(record);
            // Add Student to Student Hash Map
            window.StudentHash.set(currentUser.id, currentUser);

            attendanceMsg.textContent = `Attendance marked as ${status} successfully.`;
            attendanceMsg.className = 'feedback-msg success-msg';

            // Push to Stack for testing Undo
            // Action Type 'mark' - Undo means 'delete'
            window.undoStack.push('mark', record);
        } else {
            attendanceMsg.textContent = `Attendance already marked for today!`;
            attendanceMsg.className = 'feedback-msg error-msg';
        }

        setTimeout(() => attendanceMsg.textContent = '', 3000);
    });

    document.getElementById('undoBtn').addEventListener('click', () => {
        const lastAction = window.undoStack.pop();
        if (lastAction) {
            if (lastAction.actionType === 'mark') {
                window.attendanceData.deleteRecord(lastAction.data.id);
                attendanceMsg.textContent = `Undo successful. Attendance record removed.`;
                attendanceMsg.className = 'feedback-msg warning-msg';
            }
        }
    });

    // 5. History - Searching & Sorting (DSA Modules)
    const tableBody = document.getElementById('attendanceTableBody');

    function renderAttendanceTable(records) {
        tableBody.innerHTML = '';
        if (records.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="3" style="text-align:center;">No records found.</td></tr>';
            return;
        }

        // Group records by userId only
        const groupedMap = new Map();
        records.forEach(r => {
            if (!groupedMap.has(r.userId)) {
                groupedMap.set(r.userId, {
                    userId: r.userId,
                    userName: r.userName,
                    count: 0
                });
            }
            groupedMap.get(r.userId).count++;
        });

        const groupedRecords = Array.from(groupedMap.values());

        groupedRecords.forEach(group => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${group.userId}</td>
                <td>${group.userName}</td>
                <td><span class="status-badge badge-present">${group.count} Total Records</span></td>
            `;
            tr.addEventListener('click', () => openSubjectSelection(group.userId, group.userName));
            tableBody.appendChild(tr);
        });
    }

    // 6. Attendance Detail Modal Logic
    const modal = document.getElementById('attendanceModal');
    const subjectModal = document.getElementById('subjectModal');
    const closeModal = document.getElementById('closeModal');
    const closeSubjectModal = document.getElementById('closeSubjectModal');

    let selectedUserId = null;
    let selectedUserName = null;

    function openSubjectSelection(userId, userName) {
        selectedUserId = userId;
        selectedUserName = userName;
        document.getElementById('subjectModalUser').textContent = `For User: ${userId} (${userName})`;
        subjectModal.classList.add('active');
    }

    // Handle subject button clicks
    document.querySelectorAll('.subject-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subject = btn.getAttribute('data-subject');
            subjectModal.classList.remove('active');
            openAttendanceDetails(selectedUserId, selectedUserName, subject);
        });
    });

    function openAttendanceDetails(userId, userName, subject) {
        const allRecords = window.attendanceData.getAllRecords();
        const subjectRecords = allRecords.filter(r => r.subject === subject && r.userId === userId);
        
        const totalConducted = subjectRecords.length;
        const attendedRecords = subjectRecords.filter(r => r.status === 'Present');
        const lateRecords = subjectRecords.filter(r => r.status === 'Late');
        const absentRecords = subjectRecords.filter(r => r.status === 'Absent');

        const totalAttended = attendedRecords.length + lateRecords.length; 
        const totalAbsent = absentRecords.length;
        
        const percentage = totalConducted > 0 ? (totalAttended / totalConducted) * 100 : 0;

        // UI Updates
        document.getElementById('modalSubject').textContent = `${subject} Attendance Details`;
        document.getElementById('modalUser').textContent = `User ID: ${userId} (${userName})`;
        document.getElementById('statConducted').textContent = totalConducted;
        document.getElementById('statAttended').textContent = attendedRecords.length;
        document.getElementById('statAbsent').textContent = totalAbsent;
        document.getElementById('statLate').textContent = lateRecords.length;
        
        const percentEl = document.getElementById('statPercentage');
        percentEl.textContent = `${percentage.toFixed(1)}%`;
        
        const feedbackEl = document.getElementById('feedbackMsg');
        feedbackEl.className = 'feedback-msg-large mt-3';

        if (percentage > 90) {
            feedbackEl.textContent = 'good keep it up';
            feedbackEl.classList.add('feedback-good');
        } else if (percentage > 80) {
            feedbackEl.textContent = 'your attendance is low try to increase it';
            feedbackEl.classList.add('feedback-low');
        } else {
            feedbackEl.textContent = 'caution! your attendance is very low please attened the classes regularly.';
            feedbackEl.classList.add('feedback-danger');
        }

        modal.classList.add('active');
    }

    closeModal.addEventListener('click', () => modal.classList.remove('active'));
    closeSubjectModal.addEventListener('click', () => subjectModal.classList.remove('active'));
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
        if (e.target === subjectModal) subjectModal.classList.remove('active');
    });

    // Filter/Search (Linear)
    document.getElementById('searchIdBtn').addEventListener('click', () => {
        const val = document.getElementById('searchId').value.trim();
        const perfDiv = document.getElementById('searchPerformance');

        if (!val) {
            renderAttendanceTable(window.attendanceData.getAllRecords());
            perfDiv.textContent = '';
            return;
        }

        const t0 = performance.now();
        const results = window.AttendanceSearch.linearSearchById(window.attendanceData.getAllRecords(), val);
        const t1 = performance.now();

        renderAttendanceTable(results);
        perfDiv.textContent = `Linear Search (Array): Found ${results.length} record(s) in ${(t1 - t0).toFixed(4)} ms. Time Complexity: O(N).`;
        perfDiv.style.color = 'var(--text-secondary)';
    });

    // Search Handling
    document.getElementById('searchIdBtn').addEventListener('click', () => {
        const val = document.getElementById('searchId').value.trim();
        const perfDiv = document.getElementById('searchPerformance');

        if (!val) {
            renderAttendanceTable(window.attendanceData.getAllRecords());
            perfDiv.textContent = '';
            return;
        }

        const t0 = performance.now();
        const results = window.AttendanceSearch.linearSearchById(window.attendanceData.getAllRecords(), val);
        const t1 = performance.now();

        renderAttendanceTable(results);
        perfDiv.textContent = `Search Result: Found ${results.length} record(s) in ${(t1 - t0).toFixed(4)} ms.`;
        perfDiv.style.color = 'var(--text-secondary)';
    });

    document.getElementById('searchId').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('searchIdBtn').click();
        }
    });

    document.getElementById('searchId').addEventListener('input', (e) => {
        if (e.target.value.trim() === '') {
            renderAttendanceTable(window.attendanceData.getAllRecords());
        }
    });


});
