// The loader and the interactive components share the same set of split bundles.
export const portfolioModules = {
  experience: () => import("./components/ExperienceDialog"),
  specialties: () => import("./components/SpecialtiesDialog"),
  education: () => import("./components/EducationDialog"),
  chat: () => import("./components/AIChatBox"),
  navigation: () => import("./components/gooeyNavMotion"),
};
