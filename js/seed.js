/**
 * Seed data for Attendance Tracker
 * Populates 5 users and 1 week of attendance logs.
 */

(function seed() {
    // 1. Define Users
    const users = [
        { id: "101", name: "Adithya", password: "123" },
        { id: "102", name: "Rahul", password: "123" },
        { id: "103", name: "Sneha", password: "123" },
        { id: "104", name: "Vijay", password: "123" },
        { id: "105", name: "Ananya", password: "123" }
    ];

    // Check if seeding is already done (to avoid duplicates every refresh)
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (existingUsers.length >= 5) {
        console.log("Seeding already done or enough users exist.");
        return;
    }

    localStorage.setItem('users', JSON.stringify(users));

    // 2. Generate Attendance Logs for 1 week
    const logs = [];
    const subjects = ['FWD', 'DSA', 'MAI'];
    const statuses = ['Present', 'Present', 'Present', 'Absent', 'Late']; // Weighted towards Present

    const now = new Date();
    for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        users.forEach(user => {
            subjects.forEach(subject => {
                // Randomly decide if class happened and if student attended
                if (Math.random() > 0.1) { // 90% chance class happened
                    const status = statuses[Math.floor(Math.random() * statuses.length)];
                    logs.push({
                        id: `seed-${user.id}-${dateStr}-${subject}`,
                        userId: user.id,
                        userName: user.name,
                        subject: subject,
                        date: dateStr,
                        status: status,
                        timestamp: "09:00:00 AM" // Mocked timestamp
                    });
                }
            });
        });
    }

    localStorage.setItem('attendanceLogs', JSON.stringify(logs));
    console.log("Sample data seeded: 5 users, 1 week of logs.");
})();
