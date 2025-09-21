export const AuthProvider = {
  GOOGLE: "GOOGLE",
  APPLE: "APPLE",
  EMAIL: "EMAIL",
};

export const Gender = {
  MALE: "MALE",
  FEMALE: "FEMALE",
};

export const ColorMode = {
  DARK: "DARK",
  LIGHT: "LIGHT",
};

export const Avatars = [
  {
    avatar_id: "default_female",
    avatar_name: "Asuna",
    avatar_name_localized: "アスナ",
    vrm_url: "/vrm/default_female.vrm",
    preview_url: "/img/default_female_transparent.png",
    gender: Gender.FEMALE,
  },
  {
    avatar_id: "default_male",
    avatar_name: "Satoshi",
    avatar_name_localized: "サトシ",
    vrm_url: "/vrm/default_male.vrm",
    preview_url: "/img/default_male_transparent.png",
    gender: Gender.MALE,
  },
];

export const BackgroundColors = [
  {
    id: "default",
    colorMode: null,
  },
  // dark themes
  {
    id: "red.900",
    value: "#300c0c",
    colorMode: ColorMode.DARK,
  },
  {
    id: "pink.900",
    value: "#45061f",
    colorMode: ColorMode.DARK,
  },
  {
    id: "purple.900",
    value: "#2f0553",
    colorMode: ColorMode.DARK,
  },
  {
    id: "cyan.900",
    value: "#072a38",
    colorMode: ColorMode.DARK,
  },
  {
    id: "blue.900",
    value: "#14204a",
    colorMode: ColorMode.DARK,
  },
  {
    id: "teal.900",
    value: "#032726",
    colorMode: ColorMode.DARK,
  },
  {
    id: "green.900",
    value: "#042713",
    colorMode: ColorMode.DARK,
  },
  {
    id: "yellow.900",
    value: "#422006",
    colorMode: ColorMode.DARK,
  },
  {
    id: "orange.900",
    value: "#3b1106",
    colorMode: ColorMode.DARK,
  },
  // light themes
  {
    id: "red.100",
    value: "#fee2e2",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "pink.100",
    value: "#fce7f3",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "purple.100",
    value: "#f3e8ff",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "cyan.100",
    value: "#cffafe",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "blue.100",
    value: "#dbeafe",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "teal.100",
    value: "#ccfbf1",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "green.100",
    value: "#dcfce7",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "yellow.100",
    value: "#fef9c3",
    colorMode: ColorMode.LIGHT,
  },
  {
    id: "orange.100",
    value: "#ffedd5",
    colorMode: ColorMode.LIGHT,
  },
];
