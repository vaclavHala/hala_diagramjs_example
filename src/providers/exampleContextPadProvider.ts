import Connect from "diagram-js/lib/features/connect/Connect";
import ContextPad from "diagram-js/lib/features/context-pad/ContextPad";
import ContextPadProvider, { ContextPadEntries, ContextPadEntriesCallback } from "diagram-js/lib/features/context-pad/ContextPadProvider";
import Modeling from "diagram-js/lib/features/modeling/Modeling";
import { Element } from "diagram-js/lib/model/Types";

export class ExampleContextPadProvider implements ContextPadProvider {

    static $inject = [
        'connect',
        'contextPad',
        'modeling'
    ];

    constructor(
        private connect: Connect,
        contextPad: ContextPad,
        private modeling: Modeling,
    ) {
        contextPad.registerProvider(this);
    }

    getContextPadEntries(element: Element): ContextPadEntriesCallback<Element> | ContextPadEntries<Element> {
        return {
            'delete': {
                group: 'edit',
                className: 'context-pad-icon-remove',
                title: 'Remove',
                action: {
                    click: () => this.removeElement(element),
                    dragstart: () => this.removeElement(element),
                }
            },
            'connect': {
                group: 'edit',
                className: 'context-pad-icon-connect',
                title: 'Connect',
                action: {
                    click: (event, target, autoActivate) => this.startConnect(event, element, autoActivate),
                    dragstart: (event, target, autoActivate) => this.startConnect(event, element, autoActivate),
                }
            }
        };
    };

    private removeElement(element: Element) {
        this.modeling.removeElements([element]);
    }

    private startConnect(event: Event, element: Element, autoActivate: boolean) {
        this.connect.start(event, element, autoActivate);
    }
}
