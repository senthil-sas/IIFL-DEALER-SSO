<template>
  <form name="pan" id="pan" class="flex flex-col items-center" @submit.prevent="validateDetails">
    <div class="login_head text-center font-semibold pb-2">
      Multiple IDs Mapped
    </div>
    <div class="pt-10">
      <div class="">
        <label for="pancard_btn" class="login_label">Enter PAN Card</label>
        <input type="text" ref="user" name="user" id="user" @input="resetError()" v-model="panCard" maxlength="50"
          class="inputBox mt-[10px]" max="50" autocomplete="off" :class="panCard == 'error' ? 'error_input_border' : 'login_input_border'
            " />

        <!-- <Listbox  v-model="panCard" class="w-full mt-1">
                        <div class="relative">
                            <ListboxButton id="pancard_btn" class="inputBox relative w-full cursor-pointer  bg-white  text-left inputBox login_input_border mt-1 focus:outline-none">
                                <span class="block truncate text-xs font-semibold label_color">{{ panCard }}</span>
                                <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                    <ChevronDownIcon class="h-5 w-5 text-gray-400" aria-hidden="true" />
                                </span>
                            </ListboxButton>

                            <transition leave-active-class="transition ease-in duration-100" leave-from-class="opacity-100" leave-to-class="opacity-0">
                                <ListboxOptions id="" class="absolute z-10 max-h-60 px-2 w-full overflow-auto bg-white py-1 text-base rounded-[10px] mt-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                                    <ListboxOption as="template" v-for="i in panArray" :key="i.id" :value="i.id" class="h-10 border-b border-dashed last:border-0">
                                        <li :id="`${i.id}_list`" class="flex text-[#1D1D1F] justify-between text-xs font-semibold items-center cursor-pointer select-none ">
                                            
                                            <span>{{ i.id }}</span>
                                            <span class="">
                                                <input type="radio" :id="`${i.id}_options`" :checked="panCard.id == i.id" class="accent-[#5438A0] hidden">
                                            </span>
                                        </li>
                                    </ListboxOption>
                                </ListboxOptions>
                            </transition>
                        </div>
                    </Listbox> -->
      </div>
      <!-- <div class="mt-4">
        <label for="pan" class="login_label flex">Enter Date Of Birth</label>
        <VDatePicker
          :max-date="maxDate"
          v-model="dob"
          mode="date"
          is-required
          :popover="popover"
          :masks="{
            input: 'DD/MM/YYYY',
            modelValue: 'DD/MM/YYYY',
          }"
        >
          <template v-slot="{ togglePopover, inputValue, inputEvents }">
            <div
              class="flex items-center justify-between inputBox login_input_border bg-white mt-[10px] cursor-pointer" @click="() => togglePopover()"
            >
              <input
                :value="inputValue"
                placeholder=""
                v-on="inputEvents"
                id="vtd_inp"
                @input="vtdDateValidation"
                class="w-[90px] outline-none cursor-pointer"
                readonly
              />
              <button
                type="button"
                class="flex justify-center items-center bg-accent-100 hover:bg-accent-200 text-accent-700"
                
              >
                <icons :name="'datePicker'" />
              </button>
            </div>
          </template>
</VDatePicker>
</div> -->
      <div class="mt-10">
        <button :disabled="loader" :class="loader ? 'cursor-not-allowed' : 'cursor-pointer'" type="submit"
          class="loginBtn" id="user_btn">
          <span v-if="!loader">Next</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>

    <createAcc />
  </form>
</template>

<script lang="ts" setup>
// import {
//   Listbox,
//   ListboxButton,
//   ListboxOption,
//   ListboxOptions,
// } from "@headlessui/vue";
// import { ChevronDownIcon } from "@heroicons/vue/20/solid";
import { computed, onMounted, ref } from "vue";
import { useStore } from "vuex";

const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const panCard = ref("");
// const date = new Date();
// const maxDate = ref(date.toISOString().slice(0, 10));
// const popover = ref({
//   visibility: "click",
//   placement: "right",
// });
// const dob = ref("");
const validateDetails = () => {
  if (panCard.value) {
    store.commit("setLoginStage", "password");
  }
};
const loader = computed(() => store.state.auth.loader);
onMounted(() => {
  resetError();
});
// const vtdDateValidation = () => {};
</script>
