class TimeMap {
    private keyStore: Map<string, [string, number][]>
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, []);
        }
        this.keyStore.get(key)!.push([value, timestamp]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        let res = "";
        const values = this.keyStore.get(key) ?? [];
        let l = 0;
        let r = values.length - 1;

        while (l <= r) {
            const mid = Math.floor((l + r) / 2);
            if (values[mid][1] <= timestamp) {
                res = values[mid][0];
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }

        return res;
    }
}
