import type { HTMLAttributes } from 'react'

type HackClubProps = HTMLAttributes<HTMLElement> & {
    [attribute: string]: unknown
}

declare module 'react' {
    namespace JSX {
        interface IntrinsicElements {
            [tag: `hc-${string}`]: HackClubProps
        }
    }
}