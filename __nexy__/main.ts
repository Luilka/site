// @ts-nocheck
// Nexy: Synchronous preamble, before the runtime evaluates a route.
import "virtual:nexy-react-preamble";

import "/src/globale.css";
import "@nexy/runtime.ts";
import "@nexy/ff.auto.ts";
document.getElementById("nexy-boot")?.remove();
export {};
