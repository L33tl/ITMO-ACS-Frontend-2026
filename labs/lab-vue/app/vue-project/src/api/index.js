import instance from "@/api/instance"
import NotesAPI from "@/api/notes"

const notesApi = new NotesAPI(instance)

export {
    notesApi
}
