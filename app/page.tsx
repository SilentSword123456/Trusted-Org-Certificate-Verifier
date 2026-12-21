'use client'

export default function Home() {
    return (
        <main>
            <form action="/verify" method="get" className="grid gap-6">
                <hc-input
                    label="Certificate ID"
                    name="id"
                    placeholder="Enter certificate ID"
                    required
                />

                <hc-button type="submit">Verify</hc-button>
            </form>
        </main>
    )
}