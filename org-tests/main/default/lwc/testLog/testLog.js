/** Records every event a page receives, so a browser script can check it. */
export const withLog = (Base) =>
    class extends Base {
        events = [];
        log = (event) => {
            let detail;
            try {
                detail = JSON.stringify(event.detail);
            } catch (e) {
                detail = `unreadable ${e.message}`;
            }
            this.events = [...this.events, { type: event.type, from: event.target && event.target.dataset ? event.target.dataset.t : '', detail: detail === undefined ? 'NO DETAIL' : detail }];
        };
        errorCallback(error) {
            this.events = [...this.events, { type: 'RENDER ERROR', detail: error.message }];
        }
        get logText() {
            return JSON.stringify(this.events);
        }
    };
export const pick = (result, map = (x) => x) => (result && result.data ? map(result.data) : []);
