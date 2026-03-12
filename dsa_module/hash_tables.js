/**
 * DSA Module: Hash Tables (Phase 2)
 * 
 * 1. StudentHashMap: Maps User ID -> Student info (O(1) lookup). Demonstrates Collision Handling (Chaining).
 * 2. AttendanceHashMap: Maps Date -> List of Attendance Records.
 */

class StudentHashMap {
    constructor(size = 50) {
        this.buckets = new Array(size);
        this.size = size;
        this.collisions = 0;
    }

    _hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * 31) % this.size;
        }
        return hash;
    }

    set(key, value) {
        const index = this._hash(key);
        if (!this.buckets[index]) {
            this.buckets[index] = [];
        } else {
            // Collision handling by chaining
            this.collisions++;
        }

        // Duplicate detection
        const existingNode = this.buckets[index].find(node => node.key === key);
        if (existingNode) {
            existingNode.value = value;
            return false; // updated
        }

        this.buckets[index].push({ key, value });
        return true; // inserted
    }

    get(key) {
        const index = this._hash(key);
        if (!this.buckets[index]) return null;

        for (let node of this.buckets[index]) {
            if (node.key === key) return node.value;
        }
        return null;
    }
}

class AttendanceHashMap {
    constructor() {
        this.mapByDate = new Map();
        this.mapByUser = new Map();
    }

    addRecord(record) {
        const date = record.date;
        const userId = record.userId;

        if (!this.mapByDate.has(date)) {
            this.mapByDate.set(date, []);
        }
        if (!this.mapByUser.has(userId)) {
            this.mapByUser.set(userId, []);
        }

        const todaysRecords = this.mapByDate.get(date);

        // Duplicate Entry Detection using Hashing logic 
        // We use Map to store a composite key 'userId_subject' to detect duplicates instantly in O(1)
        if (!this.mapByDate.has(date + '_checker')) {
            this.mapByDate.set(date + '_checker', new Set());
        }

        const checkerSet = this.mapByDate.get(date + '_checker');
        const comboKey = `${record.userId}_${record.subject}`;

        if (checkerSet.has(comboKey)) {
            console.warn(`[Hash Table] Duplicate detected for ${record.userId} on ${date} for ${record.subject}`);
            return false;
        }

        checkerSet.add(comboKey);
        todaysRecords.push(record);
        this.mapByUser.get(userId).push(record);
        return true;
    }

    // O(1) lookup for all attendance on a specific date
    getByDate(date) {
        return this.mapByDate.get(date) || [];
    }

    // O(1) lookup for all attendance for a specific user ID
    getByUserId(userId) {
        return this.mapByUser.get(userId) || [];
    }
}

window.StudentHash = new StudentHashMap();
window.AttendanceHash = new AttendanceHashMap();
