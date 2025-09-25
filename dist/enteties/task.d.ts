type Task = {
    id: string | undefined;
    title: string;
    description: string;
    complete: false | boolean;
    created: "2025-09-24T15:40:10.458Z" | string;
};
declare function MakeTask(title: string, description?: string, complete?: boolean): Task;
export { MakeTask };
//# sourceMappingURL=task.d.ts.map