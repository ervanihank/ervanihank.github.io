const translations = {
  en: {
    navAria: "Main navigation",
    navAbout: "About",
    navWork: "Work",
    navResearch: "Research",
    navCorner: "Personal Archive",
    navJournal: "Journal",
    navContact: "Contact",
    backToHome: "Back to Homepage",
    bookClubTitle: "Book Club",
    bookClubIntro:
      "What began in 2023 as a small gathering of three friends has grown into a book club that now stretches across countries and time zones. For more than three years, we have kept reading and talking together. Along the way, our circle expanded, and today it includes Berfin, Zeyneb, Seda, Zeynep, Rana, Aslı, and me. We are always happy to welcome curious readers who love books as much as we do.",
    moderatorLabel: "Moderator",
    authorLabel: "Author",
    dateLabel: "Date",
    timelineSummary: "{count} book club sessions since {year}",
    timelineSummarySingular: "1 book club session since {year}",
    readingHabitsLabel: "Reading Habits",
    readingHabitsDescription:
      "In this session, we talked more broadly about our reading habits through books on reading and the ways they shape our relationship to literature.",
    relatedBooksLabel: "Discussed books",
    openNotesLabel: "Open meeting notes",
    openBookPageLabel: "Open book page",
    noPhotoText: "Sometimes we forgot to take a photo :(",
    noDate: "Who knows when",
    noModerator: "Open moderator",
    empty: "No book club entries found yet.",
    footerText: "Last updated in 2026-04-04",
  },
  tr: {
    navAria: "Ana gezinti",
    navAbout: "Hakkında",
    navWork: "Çalışma",
    navResearch: "Araştırma",
    navCorner: "Kişisel Arşiv",
    navJournal: "Günlük",
    navContact: "İletişim",
    backToHome: "Ana Sayfaya Dön",
    bookClubTitle: "Kitap Kulübü",
    bookClubIntro:
      "2023'te üç arkadaşın küçük bir buluşması olarak başlayan bu kitap kulübü, zamanla ülkeleri ve saat dilimlerini aşan bir okuma çevresine dönüştü. Üç yılı aşkın süredir birlikte okumaya ve kitaplar üzerine konuşmaya devam ediyoruz. Zamanla aramıza katılan dostlarla bugün bu yolculuğu Berfin, Zeyneb, Seda, Zeynep, Rana, Aslı ve ben sürdürüyoruz. Kitaplardan bizim kadar keyif alan meraklı okurlara kapımız her zaman açık.",
    moderatorLabel: "Moderator",
    authorLabel: "Yazar",
    dateLabel: "Tarih",
    timelineSummary: "{year}'ten bu yana {count} kitap kulübü oturumu",
    timelineSummarySingular: "{year}'ten bu yana 1 kitap kulübü oturumu",
    readingHabitsLabel: "Okuma Alışkanlıkları",
    readingHabitsDescription:
      "Bu oturumda, okuma üzerine kitapların ışığında kendi okuma alışkanlıklarımızı ve edebiyatla kurduğumuz ilişkiyi daha genel bir çerçevede konuştuk.",
    relatedBooksLabel: "Konusulan kitaplar",
    openNotesLabel: "Toplantı notlarını aç",
    openBookPageLabel: "Kitap sayfasını aç",
    noPhotoText: "Bazen foto çekmeyi unutmuşuz :(",
    noDate: "Kim bilir ne zaman",
    noModerator: "Moderatör açık",
    empty: "Henüz kitap kulübü kaydı yok.",
    footerText: "Son güncelleme: 2026-04-04",
  },
};

const state = {
  lang: localStorage.getItem("enk_lang") || "en",
};

const authorIcon = `
  <svg class="bookclub-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
    <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"></path>
    <path d="M5 20a7 7 0 0 1 14 0"></path>
  </svg>
`;

const moderatorIcon = `
  <svg class="bookclub-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
    <rect x="9" y="3" width="6" height="10" rx="3"></rect>
    <path d="M6.5 10.5a5.5 5.5 0 0 0 11 0"></path>
    <path d="M12 16v5"></path>
    <path d="M9 21h6"></path>
  </svg>
`;

function getSharedLastUpdated() {
  const value = typeof siteData !== "undefined" ? siteData?.lastUpdated : "";
  return typeof value === "string" && value.trim() ? value.trim() : "2026-04-10";
}

function getFooterText() {
  const date = getSharedLastUpdated();
  return state.lang === "tr" ? `Son güncelleme: ${date}` : `Last updated in ${date}`;
}

function t(key) {
  return translations[state.lang][key] || key;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = key === "footerText" ? getFooterText() : t(key);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    const key = node.dataset.i18nAriaLabel;
    node.setAttribute("aria-label", t(key));
  });

  document.querySelectorAll(".lang-button").forEach((button) => {
    const isActive = button.dataset.langSwitch === state.lang;
    button.classList.toggle("is-active", isActive);
  });
}

function sortByLatest(entries) {
  return [...entries].sort((a, b) => {
    const sa = a.sortKey || "";
    const sb = b.sortKey || "";
    if (sa && sb) {
      return sb.localeCompare(sa);
    }
    if (sb) {
      return 1;
    }
    if (sa) {
      return -1;
    }
    return (a.book || "").localeCompare(b.book || "", state.lang);
  });
}

const englishMonthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const turkishMonthNames = [
  "Ocak",
  "Subat",
  "Mart",
  "Nisan",
  "Mayis",
  "Haziran",
  "Temmuz",
  "Agustos",
  "Eylul",
  "Ekim",
  "Kasim",
  "Aralik",
];

const monthNameToNumber = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
  ocak: 1,
  subat: 2,
  mart: 3,
  nisan: 4,
  mayis: 5,
  haziran: 6,
  temmuz: 7,
  agustos: 8,
  eylul: 9,
  ekim: 10,
  kasim: 11,
  aralik: 12,
};

function normalizeLetters(value) {
  return (value || "")
    .toLowerCase()
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u");
}

function compactText(value) {
  return normalizeLetters(value || "").replace(/[^a-z0-9]/g, "");
}

const bookTitleAliases = {
  naifsuper: ["naivesuper", "naivsuper", "naivesuperloe", "naivsuperloe"],
  naivesuper: ["naifsuper", "naivsuper"],
  ustailemargarita: ["ustavemargarita", "youseemargarita", "ustavemargaritabulgakov"],
  ustavemargarita: ["ustailemargarita", "youseemargarita"],
  dunundunyasi: ["theworldofyesterdaymemoirsofaeuropean", "theworldofyesterday"],
  theworldofyesterday: ["dunundunyasi", "theworldofyesterdaymemoirsofaeuropean"],
  drinakoprusu: ["thebridgeonthedrina", "thebridgeonthedrinabosniantrilogy1", "abridgeonthedrina"],
  thebridgeonthedrina: ["drinakoprusu", "thebridgeonthedrinabosniantrilogy1", "abridgeonthedrina"],
};

function expandBookLookupKeys(keys) {
  const expanded = [];

  keys.forEach((key) => {
    if (!key || expanded.includes(key)) {
      return;
    }
    expanded.push(key);
    const aliases = bookTitleAliases[key] || [];
    aliases.forEach((alias) => {
      if (alias && !expanded.includes(alias)) {
        expanded.push(alias);
      }
    });
  });

  return expanded;
}

function buildBookEntryLookup() {
  const entries = typeof bookEntries !== "undefined" && Array.isArray(bookEntries) ? bookEntries : [];
  const lookup = new Map();

  entries.forEach((entry) => {
    const trTitle = entry?.title?.tr || "";
    const enTitle = entry?.title?.en || "";
    const creator = entry?.creator || "";
    const entryId = entry?.id || "";
    const keys = [compactText(trTitle), compactText(enTitle), compactText(entryId)].filter(Boolean);
    keys.forEach((key) => {
      if (!lookup.has(key)) {
        lookup.set(key, []);
      }
      lookup.get(key).push(entry);
    });
    if (creator) {
      const creatorKey = compactText(creator);
      if (creatorKey) {
        if (!lookup.has(creatorKey)) {
          lookup.set(creatorKey, []);
        }
        lookup.get(creatorKey).push(entry);
      }
    }
  });

  return lookup;
}

function resolveBookEntryForClubItem(entry, bookLookup) {
  const candidates = [];
  const keys = expandBookLookupKeys([compactText(entry.book), compactText(entry.englishTitle)].filter(Boolean));

  keys.forEach((key) => {
    const items = bookLookup.get(key) || [];
    items.forEach((item) => {
      if (!candidates.includes(item)) {
        candidates.push(item);
      }
    });
  });

  if (!candidates.length) {
    return null;
  }

  const authorKeys = (Array.isArray(entry.authors) ? entry.authors : [])
    .map((author) => compactText(author))
    .filter(Boolean);

  if (authorKeys.length) {
    const byAuthor = candidates.find((item) => {
      const creatorKey = compactText(item?.creator || "");
      return creatorKey && authorKeys.some((authorKey) => creatorKey.includes(authorKey) || authorKey.includes(creatorKey));
    });
    if (byAuthor) {
      return byAuthor;
    }
  }

  return candidates[0];
}

function formatBookClubDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return new Intl.DateTimeFormat(state.lang, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(value));
  }

  const parsed = parseBookClubDate(value);
  if (!parsed) {
    return (value || "").trim() || t("noDate");
  }
  const monthNames = state.lang === "tr" ? turkishMonthNames : englishMonthNames;
  return `${monthNames[parsed.monthNumber - 1]} ${parsed.year}`;
}

function parseBookClubDate(value) {
  const raw = (value || "").trim();
  if (!raw) {
    return null;
  }

  const isoDate = raw.match(/^(\d{4})-(\d{2})-\d{2}$/);
  if (isoDate) {
    return { monthNumber: Number(isoDate[2]), year: Number(isoDate[1]) };
  }

  const dotDateMatch = raw.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/);
  if (dotDateMatch) {
    const monthNumber = parseInt(dotDateMatch[2], 10);
    const year = parseInt(dotDateMatch[3], 10);
    if (monthNumber >= 1 && monthNumber <= 12) {
      return { monthNumber, year };
    }
  }

  const words = normalizeLetters(raw).split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const yearCandidate = words.find((part) => /^\d{4}$/.test(part));
    const monthCandidate = words.find((part) => monthNameToNumber[part]);
    if (yearCandidate && monthCandidate) {
      const monthNumber = monthNameToNumber[monthCandidate];
      return { monthNumber, year: parseInt(yearCandidate, 10) };
    }
  }

  return null;
}

function buildTimelineSummary(entries) {
  if (!entries.length) {
    return "";
  }
  const years = entries
    .map((entry) => {
      const parsed = parseBookClubDate(entry.date);
      if (parsed?.year) {
        return parsed.year;
      }
      const sortYear = (entry.sortKey || "").match(/^(\d{4})/);
      return sortYear ? parseInt(sortYear[1], 10) : null;
    })
    .filter((year) => Number.isInteger(year));
  const startYear = years.length ? Math.min(...years) : 2023;
  const count = entries.length;
  const template = count === 1 ? t("timelineSummarySingular") : t("timelineSummary");
  return template.replace("{count}", count).replace("{year}", startYear);
}

function renderBookClubPage() {
  const grid = document.querySelector("#bookclub-grid");
  const timeline = document.querySelector("#bookclub-timeline");

  if (!grid || typeof bookClubEntries === "undefined" || !Array.isArray(bookClubEntries)) {
    if (grid) {
      grid.innerHTML = `<p class="empty-state">${t("empty")}</p>`;
    }
    return;
  }

  const sorted = sortByLatest(bookClubEntries);
  const bookLookup = buildBookEntryLookup();
  if (timeline) {
    timeline.textContent = buildTimelineSummary(sorted);
  }

  if (sorted.length === 0) {
    grid.innerHTML = `<p class="empty-state">${t("empty")}</p>`;
    return;
  }

  grid.innerHTML = sorted
    .map((entry) => {
      const displayTitle =
        state.lang === "tr"
          ? (entry.book || entry.englishTitle)
          : (entry.englishTitle || entry.book);
      const authorText = Array.isArray(entry.authors) ? entry.authors.join(", ") : "";
      const authorLine = authorText
        ? `<p class="journal-meta bookclub-meta-pill">${authorIcon}<span class="bookclub-meta-label">${t("authorLabel")}</span><span class="bookclub-meta-value">${authorText}</span></p>`
        : "";
      const dateValue = formatBookClubDate(entry.date);
      const parsedDate = parseBookClubDate(entry.date);
      const fancyDate = parsedDate
        ? `<div class="bookclub-date-stack"><div class="bookclub-date-badge"><span class="bookclub-date-month">${dateValue}</span></div></div>`
        : `<p class="journal-meta">${t("dateLabel")}: ${dateValue}</p>`;
      const moderatorLine = `<p class="journal-meta bookclub-meta-pill">${moderatorIcon}<span class="bookclub-meta-label">${t("moderatorLabel")}</span><span class="bookclub-meta-value">${entry.moderator || t("noModerator")}</span></p>`;
      const photoHtml = entry.photoUrl
        ? `<img class="bookclub-cover" src="${entry.photoUrl}" alt="${displayTitle} cover" loading="lazy" onerror="this.style.display='none'" />`
        : `<div class="bookclub-cover bookclub-cover-fallback">${t("noPhotoText")}</div>`;
      const relatedBookList =
        state.lang === "tr"
          ? (entry.relatedBooksTr || entry.relatedBooks || [])
          : (entry.relatedBooksEn || entry.relatedBooks || []);
      const relatedBooks = Array.isArray(relatedBookList) && relatedBookList.length > 0
        ? `<p class="journal-meta bookclub-related-books"><strong>${t("relatedBooksLabel")}:</strong> ${relatedBookList.join(", ")}</p>`
        : "";
      const resolvedDescription = entry.description || (entry.isReadingHabits ? t("readingHabitsDescription") : "");
      const description = resolvedDescription ? `<p class="journal-meta bookclub-description">${resolvedDescription}</p>` : "";
      const linkedBook = resolveBookEntryForClubItem(entry, bookLookup);
      const linkedBookHref = linkedBook ? `entry-detail.html?id=${encodeURIComponent(linkedBook.id)}&from=bookclub` : "";
      const linkedBookHtml = linkedBookHref
        ? `<p class="journal-meta"><a class="bookclub-book-button" href="${linkedBookHref}">${t("openBookPageLabel")}</a></p>`
        : "";
      const notesHref = `bookclub-notes.html?entry=${encodeURIComponent(entry.slug || "entry")}`;
      const titleHtml = entry.isReadingHabits
        ? t("readingHabitsLabel")
        : `<a class="bookclub-entry-link" href="${notesHref}" aria-label="${t("openNotesLabel")}: ${displayTitle}">${displayTitle}</a>`;
      return `
        <article class="bookclub-entry">
          ${photoHtml}
          <div class="bookclub-entry-body">
            <div class="bookclub-entry-header">
              <h3>${titleHtml}</h3>
              ${parsedDate ? fancyDate : ""}
            </div>
            ${parsedDate ? "" : fancyDate}
            <div class="bookclub-entry-credits">
              ${authorLine}
              ${moderatorLine}
            </div>
            ${description}
            ${relatedBooks}
            ${linkedBookHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

document.querySelectorAll(".lang-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.langSwitch;
    localStorage.setItem("enk_lang", state.lang);
    applyLanguage();
    renderBookClubPage();
  });
});

document.querySelectorAll(".section-reveal").forEach((section) => section.classList.add("is-visible"));

applyLanguage();
renderBookClubPage();
