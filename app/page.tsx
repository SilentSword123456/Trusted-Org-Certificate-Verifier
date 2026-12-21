'use client'

export default function Home() {
    return (
        <main>
            <hc-heading level={"1"} size={"display"} className={"text-center mt-4"}>Verify a Hack Club Certificate</hc-heading>
            <form action="/verify" method="get" className="grid gap-6 px-200 py-40">
                <hc-input
                    label="Certificate ID"
                    name="id"
                    placeholder="Enter certificate ID"
                    required
                />

                <hc-button arrow type="submit">Verify</hc-button>
            </form>
        </main>
    )
}