<template>
    <div>
        <div class="xl:text-2xl text-xl leading-[34px] card_header">
            Also trade on the go. <br> <span class="whitespace-nowrap">Download IIFL Markets App</span>
            
            <div class="xl:mt-[38px] mt-6 text-[#83838B] text-base !text-start">
                Get a link to Download App
            </div>
        </div>
        <div class="mt-3">
            <div class="grid grid-cols-5 h-[50px] xl:w-[300px] w-[350px] lg:w-[250px]  border rounded-[10px]">
                <input type="tel" id="mobile" autocomplete="off" placeholder="Mobile Number" 
                    class="outline-0 pl-4 col-span-4 placeholder:text-[#A2A2A2] rounded-[10px] text-sm" maxlength="10"
                    ref="mobile_number" />
                <div class="h-full w-full">
                    <button type="submit" class="w-full h-full hyperLink font-semibold">Send
                    </button>
                </div>
            </div>
        
            <div class="mt-5 text-[#83838B] text-xs">
                Or SMS IIFLAPP to 56767
            </div>
        </div>
    </div>
</template>