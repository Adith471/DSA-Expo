/**
 * DSA Module 1: Arrays & Lists
 * 
 * Context in App: 
 * - Stores all attendance records as an Array of objects.
 * - Allows basic CRUD (Create, Read, Update, Delete) traversal.
 */

class AttendanceArray {
    constructor() {
        // Retrieve existing records or initialize empty array
        const storedLogs = localStorage.getItem('attendanceLogs');
        this.records = storedLogs ? JSON.parse(storedLogs) : [];
    }

    // INSERT operation
    addRecord(userId, date, subject, status, userName) {
        // Prevent duplicate entry per day for a user per subject
        const exists = this.records.findIndex(r => r.userId === userId && r.date === date && r.subject === subject);
        if (exists !== -1) {
            return false; // Already marked today for this subject
        }

        const newRecord = {
            id: Date.now().toString(), // unique identifier
            userId,
            userName,
            subject,
            date,
            status,
            timestamp: new Date().toLocaleTimeString()
        };

        this.records.push(newRecord);
        this.save();
        return newRecord;
    }

    // TRAVERSE operation
    getAllRecords() {
        return this.records;
    }

    // UPDATE operation
    updateRecord(recordId, newStatus) {
        const index = this.records.findIndex(r => r.id === recordId);
        if (index !== -1) {
            // Use stack parameter to store old state for undo
            const oldRecord = { ...this.records[index] };
            this.records[index].status = newStatus;
            this.save();
            return oldRecord;
        }
        return null;
    }

    // DELETE operation (Optional, for demo)
    deleteRecord(recordId) {
        const index = this.records.findIndex(r => r.id === recordId);
        if (index !== -1) {
            const deleted = this.records.splice(index, 1)[0];
            this.save();
            return deleted;
        }
        return null;
    }

    save() {
        localStorage.setItem('attendanceLogs', JSON.stringify(this.records));
    }
}

// Global instance for the app to interact with
window.attendanceData = new AttendanceArray();
