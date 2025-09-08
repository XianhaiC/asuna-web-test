import { createContext } from "react";
import ThreeJSViewer from "@/threejs/ThreeJSViewer";

const viewer = new ThreeJSViewer();

const ThreeJSViewerContext = createContext({ viewer });

export default ThreeJSViewerContext;
