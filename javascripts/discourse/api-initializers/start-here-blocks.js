import { apiInitializer } from "discourse/lib/api";
import { iconHTML } from "discourse/lib/icon-library";

// Adds an icon to every block that has icon=<name>, for example
// [wrap=tile icon=map] or [wrap=button icon=user-plus].
// The icon name must be in the theme setting "svg_icons".

const ICON_NAME = /^[a-z0-9-]{1,60}$/;

export default apiInitializer((api) => {
  api.decorateCookedElement(
    (element) => {
      element.querySelectorAll(".d-wrap[data-icon]").forEach((wrap) => {
        if (wrap.dataset.shIcon === "done") {
          return;
        }

        const name = (wrap.dataset.icon || "").trim().toLowerCase();
        if (!ICON_NAME.test(name)) {
          return;
        }
        wrap.dataset.shIcon = "done";

        // A button gets its icon inside the link, so the icon is clickable too.
        const target =
          wrap.dataset.wrap === "button"
            ? wrap.querySelector("a") || wrap
            : wrap;

        target.insertAdjacentHTML(
          "afterbegin",
          iconHTML(name, { class: "sh-icon" })
        );
      });
    },
    { id: "eurth-start-here-blocks" }
  );
});
