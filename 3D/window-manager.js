class WindowManager {
    constructor() {
        this.windowStates = JSON.parse(localStorage.getItem('windowStates') || '{}');
        this.windowID = Date.now().toString();

        if (!this.windowStates[this.windowID]) {
            this.windowStates[this.windowID] = { rotation: { x: 0, y: 0 } };
            this.save();
        }

        window.addEventListener('storage', e => {
            if (e.key === 'windowStates') this.sync();
        });
    }

    save() {
        localStorage.setItem('windowStates', JSON.stringify(this.windowStates));
    }

    update(key, value) {
        this.windowStates[this.windowID][key] = value;
        this.save();
    }

    getLatest() {
        let latest = { x: 0, y: 0 };
        for (let id in this.windowStates) {
            if (this.windowStates[id].rotation) {
                latest = this.windowStates[id].rotation;
            }
        }
        return latest;
    }

    sync() {
        this.windowStates = JSON.parse(localStorage.getItem('windowStates') || '{}');
        return this.getLatest();
    }
}
window.WindowManager = WindowManager;