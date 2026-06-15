import { ModuleDeclaration } from 'diagram-js';
import { ExampleContextPadProvider } from './exampleContextPadProvider'

export default {
    __init__: [
        'exampleContextPadProvider',
        // 'examplePaletteProvider',
        // 'exampleRuleProvider'
    ],
    exampleContextPadProvider: ['type', ExampleContextPadProvider],
    //   examplePaletteProvider: [ 'type', ExamplePaletteProvider ],
    //   exampleRuleProvider: [ 'type', ExampleRuleProvider ]
} satisfies ModuleDeclaration;