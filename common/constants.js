export const AuthProvider = {
  GOOGLE: "GOOGLE",
  APPLE: "APPLE",
  EMAIL: "EMAIL",
};

export const Gender = {
  MALE: "MALE",
  FEMALE: "FEMALE",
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
    gender: Gender.FEMALE,
  },
];
