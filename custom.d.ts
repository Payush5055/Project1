// FIX: Resolved 'model-viewer' JSX error by using a triple-slash directive for React types.
// The previous module-based approach with an ES import was not being correctly picked up
// by the compiler configuration. This alternative method ensures the global JSX namespace is
// augmented, making TypeScript aware of the <model-viewer> custom element.
/// <reference types="react" />

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
                src: string;
                'ios-src'?: string;
                alt: string;
                poster?: string;
                'camera-controls'?: boolean;
                'auto-rotate'?: boolean;
                ar?: boolean;
                'shadow-intensity'?: string;
                'environment-image'?: string;
                loading?: 'auto' | 'lazy' | 'eager';
                reveal?: 'auto' | 'interaction' | 'manual';
                class?: string;
            }, HTMLElement>;
        }
    }
}

// FIX: Added 'export {}' to ensure this file is treated as a module.
// This allows the 'declare global' block to correctly augment the global JSX namespace,
// resolving the TypeScript error for the <model-viewer> custom element.
export {};
