/**
 * DSA Module 4: Sorting Algorithms
 * 
 * Context in App:
 * Bubble Sort: Sort users alphabetically (A-Z).
 * Selection Sort: Sort users alphabetically reverse (Z-A).
 * Insertion Sort / Merge Sort: Sort by date (used as utility before binary search).
 */

class AttendanceSort {

    // 1. Bubble Sort (A-Z by UserName)
    // Time Complexity: O(n^2)
    static bubbleSortByName(arr) {
        console.log(`[Bubble Sort] Starting...`);
        let sortedArr = [...arr]; // Copy array
        let n = sortedArr.length;
        let swapped;
        do {
            swapped = false;
            for (let i = 0; i < n - 1; i++) {
                if (sortedArr[i].userName.toLowerCase() > sortedArr[i + 1].userName.toLowerCase()) {
                    // Swap
                    let temp = sortedArr[i];
                    sortedArr[i] = sortedArr[i + 1];
                    sortedArr[i + 1] = temp;
                    swapped = true;
                }
            }
            n--; // Optimization: last element is already in place
        } while (swapped);
        console.log(`[Bubble Sort] Finished.`);
        return sortedArr;
    }

    // 2. Selection Sort (Z-A by UserName)
    // Time Complexity: O(n^2)
    static selectionSortByNameDesc(arr) {
        console.log(`[Selection Sort] Starting...`);
        let sortedArr = [...arr];
        let n = sortedArr.length;

        for (let i = 0; i < n - 1; i++) {
            let maxIdx = i;
            for (let j = i + 1; j < n; j++) {
                if (sortedArr[j].userName.toLowerCase() > sortedArr[maxIdx].userName.toLowerCase()) {
                    maxIdx = j;
                }
            }
            if (maxIdx !== i) {
                let temp = sortedArr[i];
                sortedArr[i] = sortedArr[maxIdx];
                sortedArr[maxIdx] = temp;
            }
        }
        console.log(`[Selection Sort] Finished.`);
        return sortedArr;
    }

    // 3. Merge Sort (By Date Ascending - Oldest First)
    // Time Complexity: O(n log n)
    static mergeSortByDate(arr) {
        if (arr.length <= 1) return arr;

        const mid = Math.floor(arr.length / 2);
        const left = arr.slice(0, mid);
        const right = arr.slice(mid);

        return this._merge(this.mergeSortByDate(left), this.mergeSortByDate(right));
    }

    static _merge(left, right) {
        let result = [];
        let leftIdx = 0;
        let rightIdx = 0;

        while (leftIdx < left.length && rightIdx < right.length) {
            // Compare dates (YYYY-MM-DD string comparison works safely for YYYY-MM-DD format)
            if (left[leftIdx].date <= right[rightIdx].date) {
                result.push(left[leftIdx]);
                leftIdx++;
            } else {
                result.push(right[rightIdx]);
                rightIdx++;
            }
        }

        return result.concat(left.slice(leftIdx)).concat(right.slice(rightIdx));
    }

    // Date Descending Wrapper (Newest First)
    static sortByDateDesc(arr) {
        console.log(`[Merge Sort] Starting sort by date...`);
        // Reverse the merge sort result for descending
        const sorted = this.mergeSortByDate(arr).reverse();
        console.log(`[Merge Sort] Finished.`);
        return sorted;
    }
}

window.AttendanceSort = AttendanceSort;
