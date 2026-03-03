/**
 * UI State Machine
 * Manages the transitions between screens and visibility.
 */
class AppState {
    static IDLE = 'state-idle';
    static CAMERA = 'state-camera';
    static PREVIEW = 'state-preview';
    static ANALYZING = 'state-analyzing';
    static RESULT = 'state-result';

    constructor() {
        this.currentState = AppState.IDLE;
        this.body = document.body;
    }

    /**
     * Set the current app state and update UI classes
     * @param {string} state Target state from AppState constants
     */
    set(state) {
        if (this.currentState === state) return;

        console.log(`UI State: ${this.currentState} -> ${state}`);

        // Update DOM classes for CSS-based visibility
        this.body.classList.remove(this.currentState);
        this.currentState = state;
        this.body.classList.add(this.currentState);

        // Notify Listeners
        window.dispatchEvent(new CustomEvent('appstatechange', {
            detail: { state: this.currentState }
        }));
    }

    is(state) {
        return this.currentState === state;
    }
}

// Global Singleton
const UI = new AppState();
window.UI = UI;
window.AppState = AppState;
