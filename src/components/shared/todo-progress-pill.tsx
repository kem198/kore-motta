import { getTodoProgress } from "@/lib/todo-utils";
import { cn } from "@/lib/utils";
import { Todo } from "@/schemas/todo-schema";
import { ComponentPropsWithoutRef } from "react";

type TodoProgressPillProps = {
  todos: Todo[];
} & ComponentPropsWithoutRef<"div">;

/**
 * 選択中のカテゴリの完了数を表示するピル。
 *
 * スクロール中も上部に残るよう sticky で表示する。
 */
export function TodoProgressPill({
  todos,
  className,
  ...props
}: TodoProgressPillProps) {
  const { completedCount, totalCount } = getTodoProgress(todos);

  if (totalCount === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "pointer-events-none sticky top-3 z-10 flex justify-center px-4 pt-3",
        className,
      )}
      {...props}
    >
      <span
        role="status"
        aria-label={`選択中カテゴリの進捗: ${completedCount}/${totalCount} 完了`}
        className="bg-background/80 text-muted-foreground rounded-full border px-3 py-1 text-xs font-medium shadow-[0_4px_14px_rgb(0_0_0/0.06)] backdrop-blur"
      >
        {completedCount}/{totalCount} 完了
      </span>
    </div>
  );
}
