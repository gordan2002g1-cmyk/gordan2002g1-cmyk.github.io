// Данные расписания GreenAce (v19).
// Подключена автоматическая отправка заявок через Google Apps Script Web App.
window.TENNIS = {
  updated: "11 декабря 2026",
  organizerTelegram: "Gordan777",
  botWebhookUrl: "https://script.google.com/macros/s/AKfycbwyCWJ1xJF-gLowq1gNyjdmIONBFF6HzXT95pdJhd6VXoV1RKaLvoJDCIPHNrJoQPpsy/exec",
  monthsAhead: 3,
  // Финансовые ориентиры для быстрой оценки заполняемости групп (₽)
  economics: {
    defaultPrice: 4000,
    courtRent: {
      kur: 5250,
      t77: 8000
    }
  },
  venues: {
    kur: { name: "Стадион «Курьяново»", map: "https://yandex.ru/maps/?text=%D1%81%D1%82%D0%B0%D0%B4%D0%B8%D0%BE%D0%BD%20%D0%9A%D1%83%D1%80%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2%D0%BE%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0" },
    t77: { name: "Tennis77, м. Окружная", map: "https://yandex.ru/maps/?text=Tennis77%20%D0%9E%D0%BA%D1%80%D1%83%D0%B6%D0%BD%D0%B0%D1%8F%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0" }
  },
  weekly: [
    { id: "sat-1000", weekday: 6, time: "10:00", end: "11:30", type: "Сплит", venue: "kur", capacity: 2,
      players: ["Артём", "Яна"], private: true },
    { id: "sat-1130", weekday: 6, time: "11:30", end: "13:00", type: "Группа", venue: "kur", capacity: 4,
      players: ["Юлия", "Ирина", "Илья"] },
    { id: "sat-1700", weekday: 6, time: "17:00", end: "19:00", type: "Группа", venue: "t77", capacity: 4,
      players: ["Лена", "Иван", "Даша", "Аля"] },
    { id: "sun-1900", weekday: 0, time: "19:00", end: "21:00", type: "Группа", venue: "t77", capacity: 4,
      players: ["Юлия", "Лена"] }
  ],
  overrides: {
    "2026-12-12": { "sat-1130": { players: ["Юлия", "Ирина", "Илья", "Никита"] } },
    "2026-12-13": { "sun-1900": { players: ["Юлия", "Лена", "Катерина"] } },
    "2026-12-19": { "sat-1700": { cancelled: true, note: "В этот день группа занимается утром в Курьяново, 10:00–11:30" } },
    "2026-12-26": { "sat-1700": { players: ["Юлия", "Лена", "Иван"] } }
  },
  extra: [
    { date: "2026-12-19", id: "sat-1000-moved", time: "10:00", end: "11:30", type: "Группа", venue: "kur", capacity: 4,
      players: ["Юлия", "Иван", "Аля"] }
  ]
};
