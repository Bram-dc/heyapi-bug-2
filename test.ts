import { getPoll, getNullablePoll, Poll } from "./generated/openapi-ts"
import { client } from "./generated/openapi-ts/client.gen"

client.setConfig({
    baseUrl: "http://localhost:3000",
})

const mockFetch = async () =>
    new Response(
        JSON.stringify({
            id: 1,
            question: "What is your favorite color?",
            createdAt: new Date(),
        } satisfies Poll),
        {
            headers: {
                "Content-Type": "application/json",
            },
        }
    )

const { data: poll } = await getPoll({
    fetch: mockFetch,
    throwOnError: true,
})

const { data: nullablePoll } = await getNullablePoll({
    fetch: mockFetch,
    throwOnError: true,
})

// expected: Date, actual: object -> correct
console.log(typeof poll.createdAt)

// expected: Date, actual: string -> incorrect, should be Date or null
console.log(typeof nullablePoll!.createdAt)