/**
 * DSA Module 3: Search Algorithms
 * 
 * Context in App:
 * Linear Search: Used to find attendance records by User ID (O(n)).
 * Binary Search: Used to find attendance records by Date (O(log n)).
 *   Note: Binary search requires the array to be sorted first.
 */

class AttendanceSearch {
    // 1. Linear Search
    // Time Complexity: O(n) - Checks each element one by one
    static linearSearchById(records, targetId) {
        console.log(`[Linear Search] Searching for User ID: ${targetId}...`);

        let foundRecords = [];
        let iterations = 0;

        for (let i = 0; i < records.length; i++) {
            iterations++;
            if (records[i].userId === targetId) {
                foundRecords.push(records[i]);
            }
        }

        console.log(`[Linear Search] Found ${foundRecords.length} records in ${iterations} iterations.`);
        return foundRecords;
    }

}

window.AttendanceSearch = AttendanceSearch;
