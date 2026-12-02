import { initMenu } from "./components/menu.js";
import { initAnchors } from "./components/anchors.js";
import { initYear } from "./components/year.js";
import { initMotion } from "./core/motion.js";

const menu = initMenu();
initAnchors(menu);
initYear();
initMotion();
