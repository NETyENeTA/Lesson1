import { getRundomId } from "../utils/id.js";
import { isValidTaskTitle, normalizeTitle } from "../utils/validation.js";

type Task = {
  id: string | undefined;
  title: string;
  description: string;
  complete: false | boolean;
  created: "2025-09-24T15:40:10.458Z" | string;
};

function MakeTask(
  title: string,
  description: string = "",
  complete: boolean = false
): Task | null {
  // Не очень понимаю как связать эти 2 функции.

  // Раньше было это, но мб не надо так.
  // if (!isValidTaskTitle(title))
  //   title = normalizeTitle(title);

  // Новое
  if (!isValidTaskTitle(title)) return null; // Должен выкидывать ошибку (не через throw, а обычное диологовое окно:"Незя так")

  // Всегда нормализует титульник (название).
  title = normalizeTitle(title);

  return {
    id: getRundomId(),
    title,
    description,
    complete,
    created: new Date().toLocaleString(),
  };
}

export { MakeTask };
