import { Directive } from "vue";

const RestrictAfterDot: Directive = {
    mounted(el: HTMLInputElement) {
        el.addEventListener("input", () => {
            const value = el.value;
            // Split into parts around the dot
            const [beforeDot, afterDot] = value.split(".");
            // If there's a dot, restrict `afterDot` to 6 characters
            if (afterDot !== undefined) {
                el.value = `${beforeDot}.${afterDot.substring(0, 6)}`;
            }
        });
    },
};

export default RestrictAfterDot;