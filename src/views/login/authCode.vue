<template>
  <div>
    <TransitionRoot appear :show="isAuthDialog" as="template">
      <Dialog as="div" @close="closeModal('outside')" class="relative z-10">
        <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0" enter-to="opacity-100"
          leave="duration-200 ease-in" leave-from="opacity-100" leave-to="opacity-0">
          <div class="fixed inset-0 bg-black bg-opacity-25" />
        </TransitionChild>

        <div class="fixed inset-0 overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild as="template" enter="duration-300 ease-out" enter-from="opacity-0 scale-95"
              enter-to="opacity-100 scale-100" leave="duration-200 ease-in" leave-from="opacity-100 scale-100"
              leave-to="opacity-0 scale-95">
              <DialogPanel
                class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">

                <div class="flex items-center justify-center">
                  <img :src="ssoAppDetails.ssoType && ssoAppDetails.ssoType == 'SELF' ? logo : logo" alt="" srcset="">
                  <!-- <div class="mt-2">{{ ssoAppDetails.appName }}</div> -->
                </div>

                <section class="flex flex-col gap-3">
                  <div>
                    <label for="authcode" class="label_type block text-start">Your auth code</label>
                    <div class="relative">
                      <input :type="'text'" v-model="store.state.auth.authCode" ref="authcode" name="authcode"
                        id="authcode" maxlength="30" class="inputBox login_input_border mt-1 pr-10 !w-full select-none"
                        autocomplete="off" readonly />
                      <span @click="changePassType(store.state.auth.authCode)"
                        class="absolute top-[10px] right-2 cursor-pointer"
                        v-tippy="{ content: isCopied ? 'Copied' : 'Copy' }">
                        <icons name="copy" height="12px" width="16px" />
                      </span>
                    </div>
                  </div>

                  <div>
                    <label for="deviceId" class="label_type block text-start">Your Device ID</label>
                    <div class="relative">
                      <input :type="'text'" v-model="deviceId" ref="deviceId" name="deviceId" id="deviceId"
                        maxlength="30" class="inputBox login_input_border mt-1 pr-10 !w-full select-none"
                        autocomplete="off" readonly />
                      <span @click="changePassType(deviceId)" class="absolute top-[10px] right-2 cursor-pointer"
                        v-tippy="{ content: isCopied ? 'Copied' : 'Copy' }">
                        <icons name="copy" height="12px" width="16px" />
                      </span>
                    </div>
                  </div>
                </section>
                <div class="mt-8 gap-3 flex justify-end" v-if="store.state.env == 'uat'">
                  <button type="button" class="cancel_btn" @click="closeModal('close')">
                    Close
                  </button>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </div>
</template>

<script lang="ts" setup>
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
} from "@headlessui/vue";
import { useStore } from "vuex";
import { computed, ref } from 'vue'
import logo from '../../assets/logo.svg'
import router from "../../router";
const store = useStore();

const closeModal = (value: any) => {
  store.commit("auth/setIsAuthDialog", value == 'outside' ? true : false);
  if (value == 'close') {
    store.dispatch("errorHandle/resetLocal")
    router.replace({ path: router.currentRoute.value.path, query: {} })
    setTimeout(() => {
      window.location.reload()
    }, 10)
  }
};

const isCopied = ref<boolean>(false)

function changePassType(data:any) {
  const copyText = data
  navigator.clipboard.writeText(copyText);
  isCopied.value = true;
  setTimeout(() => {
    isCopied.value = false;
  }, 1000);
}

const isAuthDialog = computed(() => store.state.auth.isAuthDialog)
const ssoAppDetails = computed(() => store.state.auth.ssoAppDetails)
const deviceId = computed(() => store.getters["auth/getDeviceId"])

</script>