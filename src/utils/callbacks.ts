import { createPostIndex } from "../client";

const callbacks = () => {
    const mutation = createPostIndex();

    const handleSubmit = async () => {
        const body = { id: 12345, name: "Nsikak Ekott" }

        const { data } = await mutation.mutateAsync({ data: body })

        return {data}
    }

    return { handleSubmit, mutation }
}

export default callbacks