/**
 * i18n.ts
 * ----------------
 * This file contains the internationalization (i18n) configuration for the application.
 * It uses the i18next library to manage translations for different languages.
 */

import i18next from "i18next";

i18next.init({
  lng: "en",
  resources: {
    en: {
      translation: {
        Баг: "Bug",
        Задача: "Task",
        История: "Story",
        Тест: "Test",
      },
    },
    uk: {
      translation: {
        Bug: "Баг",
        Task: "Задача",
        Story: "Історія",
        Test: "Тест",
      },
    },
  },
});

export function IssueTypeTranslation(type: string): string {
  return i18next.t(type);
}
