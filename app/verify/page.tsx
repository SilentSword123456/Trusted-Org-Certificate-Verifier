import {verifyId} from "@/lib/verify-id";

export default async function VerifyPage({searchParams,}:
{ searchParams: Promise<{ id?: string }> }) {

    const { id } = await searchParams

    if (id == null) {
        return <p>Missing certificate ID.</p>
    }

    const result = await verifyId(id)

    return (
        <main>
            <div className="ml-12 mt-12">
                <hc-heading className={"content-center text-left"}>Certificate ID: {id}</hc-heading>

                <div className="mt-2">
                    {result ? (
                        <div>
                            <hc-badge color="green">
                                Verified
                            </hc-badge>
                            <hc-icon className={"ml-1"} glyph={"badge-check"} size={"24"} style={{color: "var(--hc-green)"}}></hc-icon>
                        </div>
                    ) : (
                        <hc-badge color="red">ID invalid</hc-badge>
                    )}
                </div>
            </div>

        </main>
    )
}

