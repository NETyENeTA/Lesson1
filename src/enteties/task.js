function MakeTask(title, description = "", complete = false) {
    return {
        id: undefined,
        title: title,
        description: description,
        complete: complete,
        created: new Date().toLocaleString(),
    };
}
export { MakeTask };
//# sourceMappingURL=task.js.map