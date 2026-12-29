import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { H as cn } from "./router-BdED3Q_g.mjs";
function SectionHeading({ eyebrow, title, description, align = "left", className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("max-w-3xl", align === "center" && "mx-auto text-center", className), children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block bg-foreground text-background px-3 py-1 font-mono text-xs tracking-widest uppercase mb-4", children: eyebrow }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl", children: title }),
    description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-base md:text-lg text-muted-foreground max-w-2xl", children: description })
  ] });
}
export {
  SectionHeading as S
};
