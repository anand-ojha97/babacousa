import scenes from "./richScenes.json";

// All images arranged section-wise
const photos = {

  // =====================================
  // 1. HOMESTYLE
  // =====================================

  babyMurukku: {
    src: "/images/rich-scenes/homestyle_baby_murukku.webp",
    alt: "Homestyle baby murukku",
    width: 1536,
    height: 1024,
    objectPosition: "50% 50%",
  },

  bananaChips: {
    src: "/images/rich-scenes/homestyle_banana_chips.webp",
    alt: "Homemade crispy banana chips",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  gratedCoconut: {
    src: "/images/rich-scenes/homestyle_grated_coconut.webp",
    alt: "Freshly grated coconut",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  idli: {
    src: "/images/rich-scenes/homestyle_idli.webp",
    alt: "Soft homemade South Indian idli",
    width: 1536,
    height: 1024,
    objectPosition: "50% 50%",
  },

  masalaBoondi: {
    src: "/images/rich-scenes/homestyle_masala_boondi.webp",
    alt: "Homemade spicy masala boondi",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  tapiocaChips: {
    src: "/images/rich-scenes/homestyle_tapioca_chips.webp",
    alt: "Crispy homemade tapioca chips",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },


  // =====================================
  // 2. RICH
  // =====================================

  whitePuttu: {
    src: "/images/rich-scenes/rich_White.webp",
    alt: "White puttu served on a banana leaf",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  dalVada: {
    src: "/images/rich-scenes/rich_dal-vada.webp",
    alt: "Crisp dal vada served with chutney",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  guttiVankayaKura: {
    src: "/images/rich-scenes/rich_gutti_vanakaya_kura.webp",
    alt: "Gutti vankaya kura, an Andhra stuffed eggplant curry",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  keralaParotta: {
    src: "/images/rich-scenes/rich_kerala_parotta.webp",
    alt: "Flaky Kerala parotta served with curry and sliced onions",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  slicedCoconut: {
    src: "/images/rich-scenes/rich_sliced_coconut.webp",
    alt: "A bowl of sliced coconut",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  vegPuff: {
    src: "/images/rich-scenes/rich_veg_puff.webp",
    alt: "Golden vegetable puffs served with dipping sauce",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },


  // =====================================
  // 3. AUTHENTIC
  // =====================================

  upmaTiffin: {
    src: "/images/rich-scenes/authencti_Anand upma tiffin in warm sunlight.webp",
    alt: "Upma in a steel tiffin box in warm sunlight",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  puttu: {
    src: "/images/rich-scenes/authentic_chemba_Puttu.webp",
    alt: "Chemba puttu with coconut and kadala curry",
    width: 1672,
    height: 941,
    objectPosition: "50% 34%",
  },

  jalapenoMurukku: {
    src: "/images/rich-scenes/authentic_jalapeno_murukku.webp",
    alt: "A hand reaching for jalapeño murukku sticks",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  masalaKadala: {
    src: "/images/rich-scenes/authentic_masala_kadala.webp",
    alt: "Masala kadala, peanuts with a spiced coating",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  mysoreDosa: {
    src: "/images/rich-scenes/authentic_mysore_dosa.webp",
    alt: "Mysore masala dosa served with coconut chutney",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },

  whiteIdiyappam: {
    src: "/images/rich-scenes/authentic_white_idiyappam.webp",
    alt: "White idiyappam on a plate",
    width: 1672,
    height: 941,
    objectPosition: "50% 50%",
  },


  // =====================================
  // 4. FRESH
  // =====================================

  cornflakesMixture: {
    src: "/images/rich-scenes/fresh_cornflakes_mixture.webp",
    alt: "Fresh crispy cornflakes mixture",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  hyderabadMixture: {
    src: "/images/rich-scenes/fresh_hydrabad_mixture.webp",
    alt: "Traditional Hyderabad mixture",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  freshKesariBath: {
    src: "/images/rich-scenes/fresh_kesari_bath.webp",
    alt: "Fresh kesari bath with cashews and ghee",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  malabarParotta: {
    src: "/images/rich-scenes/fresh_malabar_parotta.webp",
    alt: "Fresh flaky Malabar parotta",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  freshMasalaDosa: {
    src: "/images/rich-scenes/fresh_masala_dosa.webp",
    alt: "Fresh golden masala dosa",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  nelekadleLaddu: {
    src: "/images/rich-scenes/fresh_nelekadle_laddu.webp",
    alt: "Traditional nelekadle laddu",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },


  // =====================================
  // 5. DELICIOUS
  // =====================================

  kachori: {
    src: "/images/rich-scenes/delicious_kachori.webp",
    alt: "Delicious crispy kachori",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  medVada: {
    src: "/images/rich-scenes/delicious_med_vada.webp",
    alt: "Traditional South Indian medu vada",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  riceMurukku: {
    src: "/images/rich-scenes/delicious_rice_murukku.webp",
    alt: "Crispy traditional rice murukku",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  trissurSpicyMixture: {
    src: "/images/rich-scenes/delicious_trissur_spicy_mixture.webp",
    alt: "A bowl of onion sambar beside its Anand box",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  trissurSpicyMixtureOne: {
    src: "/images/rich-scenes/delicious_trissur_spicy_mixture_one.webp",
    alt: "Traditional Thrissur spicy mixture",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

  anandPlantainChips: {
    src: "/images/rich-scenes/delicious_Anand_Plantain_Chips.webp",
    alt: "Anand traditional plantain chips",
    width: 1254,
    height: 1254,
    objectPosition: "50% 50%",
  },

};


// =====================================
// GENERATE SECTION-WISE IMAGE ARRAYS
// =====================================

export const richSceneImages = Object.fromEntries(
  scenes.map(({ title, top, bottom }) => [
    title,
    [...top, ...bottom].map((key) => {
      if (!photos[key]) {
        console.warn(`Image not found: ${key}`);
        return null;
      }

      return photos[key];
    }),
  ]),
);