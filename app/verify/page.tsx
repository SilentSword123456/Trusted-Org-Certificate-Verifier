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
                <hc-heading className={"content-center"}>Certificate ID: {id}</hc-heading>
                {result ? (
                    <hc-badge color="green">Verified</hc-badge>
                ) : (
                    <hc-badge color="red">ID invalid</hc-badge>
                )}
        </main>
    )
}

