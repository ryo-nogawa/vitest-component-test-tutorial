import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { LikeButton } from "./like-button";

test("ボタンを表示した時のカウントが999であること", async () => {
  const { getByRole } = await render(<LikeButton />);
  const button = getByRole("button");
  await expect.element(button).toHaveTextContent("999");
});
