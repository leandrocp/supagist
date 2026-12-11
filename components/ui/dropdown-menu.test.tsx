// @vitest-environment happy-dom

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

afterEach(cleanup);

function Layers({ menu, dialog }: { menu: boolean; dialog: boolean }) {
  return (
    <>
      <DropdownMenu open={menu}>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog open={dialog}>
        <DialogContent>
          <DialogTitle>Delete this snippet?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}

describe("DropdownMenu", () => {
  // A menu item that opens a Dialog (Delete on snippet cards) mounts the dialog
  // while the menu is still on screen for its exit animation. The two modal
  // layers must share one Radix layer stack, or each saves and restores
  // `body { pointer-events }` on its own and the page is left unclickable.
  // That happens when `@radix-ui/react-dropdown-menu` and `radix-ui` resolve
  // to different Radix releases: keep their versions in step.
  it("leaves the page clickable after handing off to a Dialog", () => {
    const { rerender } = render(<Layers menu dialog={false} />);
    expect(document.body.style.pointerEvents).toBe("none");

    rerender(<Layers menu dialog />);
    rerender(<Layers menu={false} dialog />);
    expect(document.body.style.pointerEvents).toBe("none");

    rerender(<Layers menu={false} dialog={false} />);
    expect(document.body.style.pointerEvents).toBe("");
  });
});
