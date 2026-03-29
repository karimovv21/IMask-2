// const phone = document.querySelector("#phone");
// let maskOptions = {
//     mask: "+{998} (00) 000-00-00"
// };

// let mask = IMask(phone, maskOptions);

const phone = document.querySelector("#phone");
const select = document.querySelector("#select");

const masks = {
  uz: {
    mask: "+998 (00) 000-00-00",
    placeholder: "+998 (00) 00-00-00"
  },
  kz: {
    mask: "+7 (000) 000-00-00",
    placeholder: "+7 (000) 000-00-00"
  },
  kg: {
    mask: "+996 (000) 000-000",
    placeholder: "+996 (000) 000-000"
  },
  tj: {
    mask: "+992 (00) 000-00-00",
    placeholder: "+992 (00) 000-00-00"
  },
  tm: {
    mask: "+993 (00) 000000",
    placeholder: "+993 (00) 000000"
  },
  ru: {
    mask: "+7 (000) 000-00-00",
    placeholder: "+7 (000) 000-00-00"
  },
  cn: {
    mask: "+86 000 0000 0000",
    placeholder: "+86 000 0000 0000"
  },
  us: {
    mask: "+1 (000) 000-0000",
    placeholder: "+1 (000) 000-0000"
  },
  ca: {
    mask: "+1 (000) 000-0000",
    placeholder: "+1 (000) 000-0000"
  },
  de: {
    mask: "+49 0000 000000",
    placeholder: "+49 0000 000000"
  },
  fr: {
    mask: "+33 (0) 00 00 00 00",
    placeholder: "+33 (0) 00 00 00 00"
  },
  it: {
    mask: "+39 000 000 0000",
    placeholder: "+39 000 000 0000"
  },
  es: {
    mask: "+34 000 000 000",
    placeholder: "+34 000 000 000"
  },
  tr: {
    mask: "+90 (000) 000 00 00",
    placeholder: "+90 (000) 000 00 00"
  },
  in: {
    mask: "+91 00000 00000",
    placeholder: "+91 00000 00000"
  },
  jp: {
    mask: "+81 00-0000-0000",
    placeholder: "+81 00-0000-0000"
  },
  kr: {
    mask: "+82 00-0000-0000",
    placeholder: "+82 00-0000-0000"
  },
  br: {
    mask: "+55 (00) 00000-0000",
    placeholder: "+55 (00) 00000-0000"
  },
  au: {
    mask: "+61 0 0000 0000",
    placeholder: "+61 0 0000 0000"
  },
  uk: {
    mask: "+44 0000 000000",
    placeholder: "+44 0000 000000"
  }
};

let imask = null;

function setMask(country) {
  if (imask) {
    imask.destroy();
  }

  const maskConfig = masks[country] || masks.uz;

  imask = IMask(phone, { mask: maskConfig.mask });

  phone.placeholder = maskConfig.placeholder;

  phone.value = "";
}

setMask("uz");

select.addEventListener("change", (e) => {
  const selectedCountry = e.target.options[e.target.selectedIndex].id;
  setMask(selectedCountry);
});