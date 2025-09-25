import { getRundomId } from "../utils/id.js";
function MakeTask(title, description = "", complete = false) {
    return {
        id: getRundomId(),
        title: title,
        description: description,
        complete: complete,
        created: new Date().toLocaleString(),
    };
}
export { MakeTask };
//# sourceMappingURL=task.js.map