import { createInertiaApp, router } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import NProgress from "nprogress";

NProgress.configure({
    showSpinner: false,
});
router.on("start", () => NProgress.start());
router.on("finish", () => NProgress.done());

createInertiaApp({
    progress: {
        showSpinner: false, // This is for Inertia's progress options
        color: "#29d",
        includeCSS: true,
        delay: 0,
    },
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });
        return pages[`./Pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
