/**
 * DSA Module 2: Stacks & Queues
 * 
 * Context in App:
 * STACK (LIFO - Last In First Out): Used for "Undo" functionality. Keeps track of the last marked attendance.
 */

// --- Stack Implementation (Undo feature) ---
class ActionStack {
    constructor() {
        this.items = [];
    }

    push(actionType, data) {
        this.items.push({ actionType, data });
        this.updateUI();
    }

    pop() {
        if (this.isEmpty()) return null;
        const lastAction = this.items.pop();
        this.updateUI();
        return lastAction;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    updateUI() {
        // Small tightly coupled utility for UI
        const undoSection = document.getElementById('undoSection');
        if (undoSection) {
            if (this.isEmpty()) {
                undoSection.classList.add('hidden');
            } else {
                undoSection.classList.remove('hidden');
            }
        }
    }
}

// Global Stack Instance
window.undoStack = new ActionStack();

