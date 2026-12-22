// Stand-in for Salesforce's lightning/flowSupport, so Flow components run in the preview.
class FlowEvent extends CustomEvent {
    constructor(type, detail) {
        super(type, { composed: true, cancelable: true, bubbles: true, detail });
    }
}
export class FlowAttributeChangeEvent extends FlowEvent {
    constructor(attributeName, attributeValue) {
        super('lightning__flowattributechange', { attributeName, attributeValue });
    }
}
const nav = (action) =>
    class extends FlowEvent {
        constructor() {
            super('lightning__flownavigation', { navigationTarget: action });
        }
    };
export const FlowNavigationNextEvent = nav('NEXT');
export const FlowNavigationBackEvent = nav('BACK');
export const FlowNavigationFinishEvent = nav('FINISH');
