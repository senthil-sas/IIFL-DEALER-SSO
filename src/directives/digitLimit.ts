import { DirectiveBinding } from "vue";

const digitLimit = {
    mounted(el: HTMLInputElement, binding: DirectiveBinding<number>) {
        el.addEventListener("input", () => {
            let value = el.value.replace(/\D/g, ""); // Remove non-numeric characters

            if (value.length > binding.value) {
                el.value = value.slice(0, binding.value); // Trim to max length
                el.dispatchEvent(new Event("input")); // Sync back to v-model
            }
        });
    }
};

export default digitLimit;