
// ==========================================
// RECALL - FLASHCARD QUIZ APPLICATION
// ==========================================


// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const quickLinks = document.querySelectorAll("[data-go-to]");

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");


// ==========================================
// 2. PAGE NAVIGATION
// ==========================================

function showPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        return;
    }

    // Hide all pages
    pages.forEach(page => {
        page.hidden = true;
        page.classList.remove("active");
    });

    // Display the selected page
    selectedPage.hidden = false;
    selectedPage.classList.add("active");

    // Update active navigation button
    navLinks.forEach(link => {

        const isActive = link.dataset.page === pageId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });
    if (pageId === "flashcards") {

    applyFlashcardFilters();

}
    if (pageId === "progress") {

    updateLearningAnalytics();

    updateStudyStatistics();
    checkAchievements();
    updateQuizStatistics();

}
    // Close the mobile sidebar
    closeSidebar();

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// ==========================================
// 3. NAVIGATION EVENT LISTENERS
// ==========================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });

});


// ==========================================
// 4. QUICK NAVIGATION BUTTONS
// ==========================================

quickLinks.forEach(link => {

    link.addEventListener("click", () => {
        showPage(link.dataset.goTo);
    });

});


// ==========================================
// 5. MOBILE SIDEBAR
// ==========================================

function openSidebar() {

    sidebar.classList.add("open");
    sidebarOverlay.hidden = false;

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

}

function closeSidebar() {

    sidebar.classList.remove("open");
    sidebarOverlay.hidden = true;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

}

menuToggle.addEventListener("click", () => {

    if (sidebar.classList.contains("open")) {
        closeSidebar();
    } else {
        openSidebar();
    }

});

sidebarOverlay.addEventListener("click", closeSidebar);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeSidebar();
    }

});


// ==========================================
// 6. INITIALIZE APPLICATION
// ==========================================

showPage("dashboard");

console.log("Recall initialized successfully!");



// ==========================================
// 7. THEME MANAGEMENT
// ==========================================

const themeToggle = document.getElementById("theme-toggle");
const brandLogo = document.getElementById("brand-logo");

const THEME_STORAGE_KEY = "recall-theme";

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


// Get the user's saved theme

function getSavedTheme() {

    try {

        const savedTheme = localStorage.getItem(
            THEME_STORAGE_KEY
        );

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }

    } catch (error) {

        console.warn("Unable to read theme preference.", error);

    }

    return null;

}


// Detect the device's preferred theme

function getSystemTheme() {

    return systemTheme.matches ? "dark" : "light";

}


// Apply the selected theme

function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    const isDark = theme === "dark";

    // Change the logo

    brandLogo.src = isDark
        ? "assets/icons/logo-dark.svg"
        : "assets/icons/logo.svg";


    // Update the theme button

    themeToggle.innerHTML = isDark
        ? '<span class="theme-icon" aria-hidden="true">☀</span> Light Mode'
        : '<span class="theme-icon" aria-hidden="true">☾</span> Dark Mode';


    // Update accessibility information

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}


// Save the selected theme

function saveTheme(theme) {

    try {

        localStorage.setItem(
            THEME_STORAGE_KEY,
            theme
        );

    } catch (error) {

        console.warn("Unable to save theme preference.", error);

    }

}


// Switch between light and dark modes

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    saveTheme(newTheme);

});


// Follow system changes if no preference is saved

systemTheme.addEventListener("change", () => {

    if (!getSavedTheme()) {

        applyTheme(getSystemTheme());

    }

});


// Initialize theme

const initialTheme =
    getSavedTheme() || getSystemTheme();

applyTheme(initialTheme);

console.log("Recall theme initialized successfully!");



// ==========================================
// 8. DASHBOARD DECORATIONS
// ==========================================

const navigationIcons = {

    dashboard: "⌂",
    study: "▤",
    flashcards: "▣",
    quiz: "◇",
    progress: "▥",
    about: "ⓘ"

};


// Add navigation icons

navLinks.forEach(link => {

    const icon = document.createElement("span");

    icon.className = "nav-icon";

    icon.setAttribute("aria-hidden", "true");

    icon.textContent =
        navigationIcons[link.dataset.page] || "•";

    link.prepend(icon);

});


// Add statistics icons

const statisticsIcons = [
    "▣", "▤", "✓", "◎"
];

document.querySelectorAll(
    "#dashboard .stat-card"
).forEach((card, index) => {

    const icon = document.createElement("span");

    icon.className = "stat-icon";

    icon.setAttribute("aria-hidden", "true");

    icon.textContent = statisticsIcons[index];

    card.prepend(icon);

});


// Create the welcome illustration

const welcomeIllustration =
    document.getElementById("welcome-illustration");

welcomeIllustration.innerHTML = `

    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 240 210">

        <g transform="rotate(-15 105 105)">

            <rect x="40" y="45"
                  width="135" height="105"
                  rx="18"
                  fill="var(--dusty-rose)"
                  stroke="var(--primary)"
                  stroke-width="2"/>

            <path d="M65 78 H150
                     M65 95 H135
                     M65 112 H120"
                  stroke="var(--text)"
                  stroke-width="4"
                  stroke-linecap="round"
                  opacity="0.4"/>

        </g>

        <g transform="rotate(12 145 110)">

            <rect x="80" y="55"
                  width="135" height="105"
                  rx="18"
                  fill="var(--peach)"
                  stroke="var(--primary)"
                  stroke-width="2"/>

            <text x="147" y="132"
                  text-anchor="middle"
                  font-family="Georgia"
                  font-size="65"
                  font-weight="bold"
                  fill="var(--text)">?</text>

        </g>

        <path d="M32 24 L37 36 L49 41
                 L37 46 L32 58 L27 46
                 L15 41 L27 36 Z"
              fill="var(--primary)"/>

        <path d="M208 15 L212 24 L221 28
                 L212 32 L208 41 L204 32
                 L195 28 L204 24 Z"
              fill="var(--primary)"/>

        <circle cx="40" cy="178" r="5"
                fill="var(--primary)"/>

        <circle cx="210" cy="185" r="4"
                fill="var(--dusty-rose)"/>

    </svg>

`;

console.log("Dashboard decorations initialized!");




// ==========================================
// 9. PERSISTENT DATA STORAGE
// ==========================================

let DATA_STORAGE_KEY = "recall-data-v1";

// Create an independent copy of the default data

function createDefaultData() {

    return {

        version: 1,

        subjects: JSON.parse(
            JSON.stringify(DEFAULT_SUBJECTS)
        ),

        flashcards: JSON.parse(
            JSON.stringify(DEFAULT_FLASHCARDS)
        ),

        progress: {

            studiedCardIds: [],

            studyActivity: [],

            quizHistory: [],

            achievements: []

        }

    };

}


// Validate the basic saved data structure

function isValidSavedData(data) {

    return Boolean(

        data &&

        data.version === 1 &&

        Array.isArray(data.subjects) &&

        Array.isArray(data.flashcards) &&

        data.progress &&

        Array.isArray(data.progress.studiedCardIds) &&

        Array.isArray(data.progress.studyActivity) &&

        Array.isArray(data.progress.quizHistory) &&

        Array.isArray(data.progress.achievements)

    );

}


// Load saved data from localStorage

function loadData() {

    try {

        const savedData = localStorage.getItem(
            DATA_STORAGE_KEY
        );

        if (savedData !== null) {

            const parsedData = JSON.parse(savedData);

            if (isValidSavedData(parsedData)) {

                console.log("Saved Recall data loaded.");

                return parsedData;

            }

            console.warn(
                "Invalid saved data. Using default data."
            );

        }

    } catch (error) {

        console.error(
            "Unable to load Recall data:",
            error
        );

    }

    return createDefaultData();

}


// Initialize application data

const initialData = loadData();

let subjects = initialData.subjects;

let flashcards = initialData.flashcards;

let learningProgress = initialData.progress;


// Save the current application data

function saveData() {

    const data = {

        version: 1,

        subjects: subjects,

        flashcards: flashcards,

        progress: learningProgress

    };

    try {

        localStorage.setItem(
            DATA_STORAGE_KEY,
            JSON.stringify(data)
        );

        console.log("Recall data saved successfully.");

        return true;

    } catch (error) {

        console.error(
            "Unable to save Recall data:",
            error
        );

        return false;

    }

}


// Save defaults on the first visit only

try {

    if (localStorage.getItem(DATA_STORAGE_KEY) === null) {

        saveData();

    }

} catch (error) {

    console.error(
        "Browser storage is unavailable:",
        error
    );

}



// ==========================================
// 10. DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    document.getElementById(
        "total-flashcards"
    ).textContent = flashcards.length;

    document.getElementById(
        "total-subjects"
    ).textContent = subjects.length;
    updateStudyStatistics();

}


// ==========================================
// 11. SUBJECT CARDS
// ==========================================

function renderSubjects() {

    const subjectGrid =
        document.getElementById("subject-grid");

    subjectGrid.replaceChildren();

    subjects.forEach(subject => {

        const cardCount = flashcards.filter(
            card => card.subjectId === subject.id
        ).length;


        const subjectCard =
            document.createElement("button");

        subjectCard.type = "button";

        subjectCard.className = "subject-card";

        subjectCard.style.setProperty(
            "--subject-color",
            subject.color
        );


        const icon =
            document.createElement("span");

        icon.className = "subject-icon";

        icon.textContent = subject.icon;

        icon.setAttribute("aria-hidden", "true");


        const title =
            document.createElement("h3");

        title.textContent = subject.name;


        const description =
            document.createElement("p");

        description.textContent =
            `${cardCount} flashcard${cardCount === 1 ? "" : "s"}`;


        subjectCard.append(
            icon,
            title,
            description
        );


        subjectCard.addEventListener("click", () => {

            document.getElementById(
                "study-subject"
            ).value = subject.id;

            showPage("study");

            document.getElementById(
                "study-subject"
            ).dispatchEvent(new Event("change"));

        });


        subjectGrid.appendChild(subjectCard);

    });

}


// ==========================================
// 12. SUBJECT DROPDOWN MENUS
// ==========================================

function populateSubjectDropdowns() {

    const dropdownIds = [

        "study-subject",
        "filter-subject",
        "quiz-subject"

    ];


    dropdownIds.forEach(id => {

        const dropdown =
            document.getElementById(id);

        const previousValue = dropdown.value;

        dropdown.replaceChildren();


        const allOption =
            document.createElement("option");

        allOption.value = "all";

        allOption.textContent = "All Subjects";

        dropdown.appendChild(allOption);


        subjects.forEach(subject => {

            const option =
                document.createElement("option");

            option.value = subject.id;

            option.textContent = subject.name;

            dropdown.appendChild(option);

        });


        dropdown.value = subjects.some(
            subject => subject.id === previousValue
        ) ? previousValue : "all";

    });

}


// ==========================================
// 13. INITIALIZE LEARNING DATA
// ==========================================

updateDashboard();

renderSubjects();

populateSubjectDropdowns();

console.log("Total subjects:", subjects.length);

console.log("Total flashcards:", flashcards.length);

console.log("Recall learning data initialized!");



// ==========================================
// 14. STUDY MODE ELEMENTS
// ==========================================

const studySubject =
    document.getElementById("study-subject");

const flashcardElement =
    document.getElementById("flashcard");

const questionElement =
    document.getElementById("flashcard-question");

const answerElement =
    document.getElementById("flashcard-answer");

const showAnswerButton =
    document.getElementById("show-answer");

const cardCounter =
    document.getElementById("card-counter");

const studyProgressBar =
    document.getElementById("study-progress-bar");

const previousCardButton =
    document.getElementById("previous-card");

const nextCardButton =
    document.getElementById("next-card");

const shuffleButton =
    document.getElementById("shuffle-button");

const bookmarkButton =
    document.getElementById("bookmark-card");

const difficultButton =
    document.getElementById("mark-difficult");


// ==========================================
// 15. STUDY MODE STATE
// ==========================================

let studyCards = [];

let currentCardIndex = 0;

let isFlipped = false;


// ==========================================
// 16. FLASHCARD FLIP STATE
// ==========================================

function setFlipState(flipped) {

    isFlipped = flipped;

    flashcardElement.classList.toggle(
        "flipped",
        isFlipped
    );

    showAnswerButton.textContent =
        isFlipped
            ? "Show Question"
            : "Show Answer";

    flashcardElement.setAttribute(
        "aria-label",
        isFlipped
            ? "Reveal flashcard question"
            : "Reveal flashcard answer"
    );

    flashcardElement
        .querySelector(".flashcard-front")
        .setAttribute("aria-hidden", String(isFlipped));

    flashcardElement
        .querySelector(".flashcard-back")
        .setAttribute("aria-hidden", String(!isFlipped));

}


// ==========================================
// 17. DISPLAY CURRENT FLASHCARD
// ==========================================

function renderStudyCard() {

    setFlipState(false);

    const totalCards = studyCards.length;

    const hasCards = totalCards > 0;

    flashcardElement.disabled = !hasCards;

    showAnswerButton.disabled = !hasCards;


    // Navigation and card actions
    // will be enabled in later steps.

    
previousCardButton.disabled =
    !hasCards || currentCardIndex === 0;

nextCardButton.disabled =
    !hasCards || currentCardIndex >= totalCards - 1;

shuffleButton.disabled = totalCards < 2;

bookmarkButton.disabled = !hasCards;

difficultButton.disabled = !hasCards;


    // Handle empty subjects

    if (!hasCards) {

        questionElement.textContent =
            "No flashcards available.";

        answerElement.textContent =
            "Add flashcards to this subject to begin studying.";

        cardCounter.textContent = "0 / 0";

        studyProgressBar.max = 1;

        studyProgressBar.value = 0;
        updateCardActionButtons();

        return;

    }


    // Get the current flashcard

    const currentCard =
        studyCards[currentCardIndex];


    // Display question and answer

    questionElement.textContent =
        currentCard.question;

    answerElement.textContent =
        currentCard.answer;


    // Update the card counter

    cardCounter.textContent =
        `Card ${currentCardIndex + 1} of ${totalCards}`;


    // Update the progress bar

    studyProgressBar.max = totalCards;

    studyProgressBar.value =
        currentCardIndex + 1;


    // Display bookmark and difficulty states

    updateCardActionButtons();

}


// ==========================================
// 18. LOAD FLASHCARDS BY SUBJECT
// ==========================================

function loadStudyCards() {

    const selectedSubject =
        studySubject.value;


    if (selectedSubject === "all") {

        studyCards = [...flashcards];

    } else {

        studyCards = flashcards.filter(
            card =>
                card.subjectId === selectedSubject
        );

    }


    currentCardIndex = 0;

    renderStudyCard();

}


// ==========================================
// 19. FLIP THE FLASHCARD
// ==========================================


function flipFlashcard() {

    if (studyCards.length === 0) {
        return;
    }

    const revealingAnswer = !isFlipped;

    setFlipState(revealingAnswer);


    if (revealingAnswer) {

        recordStudyActivity(
            studyCards[currentCardIndex]
        );

    }

}


// ==========================================
// 20. STUDY MODE EVENT LISTENERS
// ==========================================

studySubject.addEventListener(
    "change",
    loadStudyCards
);

flashcardElement.addEventListener(
    "click",
    flipFlashcard
);

showAnswerButton.addEventListener(
    "click",
    flipFlashcard
);


// ==========================================
// 21. INITIALIZE STUDY MODE
// ==========================================

loadStudyCards();

console.log("Recall Study Mode initialized!");


// ==========================================
// 22. PREVIOUS FLASHCARD
// ==========================================

function previousFlashcard() {

    if (currentCardIndex > 0) {

        currentCardIndex--;

        renderStudyCard();

    }

}


// ==========================================
// 23. NEXT FLASHCARD
// ==========================================

function nextFlashcard() {

    if (currentCardIndex < studyCards.length - 1) {

        currentCardIndex++;

        renderStudyCard();

    }

}


// ==========================================
// 24. FISHER-YATES SHUFFLE
// ==========================================

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// ==========================================
// 25. SHUFFLE STUDY FLASHCARDS
// ==========================================

function shuffleStudyCards() {

    if (studyCards.length < 2) {

        return;

    }

    studyCards = shuffleArray(studyCards);

    currentCardIndex = 0;

    renderStudyCard();

}


// ==========================================
// 26. NAVIGATION EVENT LISTENERS
// ==========================================

previousCardButton.addEventListener(
    "click",
    previousFlashcard
);

nextCardButton.addEventListener(
    "click",
    nextFlashcard
);

shuffleButton.addEventListener(
    "click",
    shuffleStudyCards
);


// ==========================================
// 27. INITIALIZE NAVIGATION
// ==========================================

renderStudyCard();

console.log(
    "Recall navigation and shuffle initialized!"
);

// ==========================================
// 28. UPDATE CARD ACTION BUTTONS
// ==========================================

function updateCardActionButtons() {

    const currentCard = studyCards[currentCardIndex];

    const isBookmarked = Boolean(
        currentCard?.bookmarked
    );

    const isDifficult = Boolean(
        currentCard?.difficult
    );

    bookmarkButton.textContent = isBookmarked
        ? "★ Bookmarked"
        : "☆ Bookmark";

    difficultButton.textContent = isDifficult
        ? "⚑ Marked Difficult"
        : "⚐ Mark Difficult";

    bookmarkButton.setAttribute(
        "aria-pressed",
        String(isBookmarked)
    );

    difficultButton.setAttribute(
        "aria-pressed",
        String(isDifficult)
    );

}


// ==========================================
// 29. TOGGLE BOOKMARK
// ==========================================

function toggleBookmark() {

    const currentCard = studyCards[currentCardIndex];

    if (!currentCard) {

        return;

    }

    currentCard.bookmarked = !currentCard.bookmarked;

    if (!saveData()) {

        currentCard.bookmarked = !currentCard.bookmarked;

        alert("Unable to save bookmark. Please check browser storage.");

    }

    updateCardActionButtons();

}


// ==========================================
// 30. TOGGLE DIFFICULT STATUS
// ==========================================

function toggleDifficult() {

    const currentCard = studyCards[currentCardIndex];

    if (!currentCard) {

        return;

    }

    currentCard.difficult = !currentCard.difficult;

    if (!saveData()) {

        currentCard.difficult = !currentCard.difficult;

        alert("Unable to save difficult status. Please check browser storage.");

    }

    updateCardActionButtons();

}


// ==========================================
// 31. CARD ACTION EVENT LISTENERS
// ==========================================

bookmarkButton.addEventListener(
    "click",
    toggleBookmark
);

difficultButton.addEventListener(
    "click",
    toggleDifficult
);


// ==========================================
// 32. INITIALIZE CARD ACTIONS
// ==========================================

updateCardActionButtons();

console.log(
    "Recall bookmark and difficult features initialized!"
);

// ==========================================
// 33. FLASHCARD MANAGEMENT ELEMENTS
// ==========================================

const flashcardList = document.getElementById(
    "flashcard-list"
);


// ==========================================
// 34. CREATE FLASHCARD LIST ITEM
// ==========================================

function createFlashcardListItem(card) {

    const subject = subjects.find(
        item => item.id === card.subjectId
    );


    // Create the main card container

    const article = document.createElement("article");

    article.className = "library-card";

    article.dataset.cardId = card.id;


    // Create the card header

    const header = document.createElement("div");

    header.className = "library-card-header";


    // Display subject name

    const subjectLabel = document.createElement("span");

    subjectLabel.className = "library-subject";

    subjectLabel.textContent = subject
        ? subject.name
        : "Unknown Subject";


    // Display card status

    const statusContainer = document.createElement("div");

    statusContainer.className = "library-status";


    if (card.bookmarked) {

        const bookmarkLabel = document.createElement("span");

        bookmarkLabel.className = "bookmark-label";

        bookmarkLabel.textContent = "★ Bookmarked";

        statusContainer.appendChild(bookmarkLabel);

    }


    if (card.difficult) {

        const difficultLabel = document.createElement("span");

        difficultLabel.className = "difficult-label";

        difficultLabel.textContent = "⚑ Difficult";

        statusContainer.appendChild(difficultLabel);

    }


    header.append(
        subjectLabel,
        statusContainer
    );


    // Display question

    const question = document.createElement("h3");

    question.className = "library-question";

    question.textContent = card.question;


    // Display answer

    const answer = document.createElement("p");

    answer.className = "library-answer";

    answer.textContent = card.answer;


    // Create action buttons

    const actions = document.createElement("div");

    actions.className = "library-actions";


    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.className = "edit-card-button";

    editButton.textContent = "✎ Edit";

    editButton.dataset.cardId = card.id;

    editButton.addEventListener("click", () => {

    openEditFlashcardDialog(card.id);

});


    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "delete-card-button";

    deleteButton.textContent = "Delete";

    deleteButton.dataset.cardId = card.id;

    deleteButton.addEventListener("click", () => {

    openDeleteFlashcardDialog(card.id);

});

    actions.append(
        editButton,
        deleteButton
    );


    // Assemble the complete flashcard

    article.append(
        header,
        question,
        answer,
        actions
    );


    return article;

}


// ==========================================
// 35. RENDER FLASHCARD COLLECTION
// ==========================================

function renderFlashcardList(cards = flashcards) {

    flashcardList.replaceChildren();


    // Display total number of matching cards

    const countLabel = document.createElement("p");

    countLabel.className = "library-count";

    countLabel.textContent =
        `Showing ${cards.length} of ${flashcards.length} flashcards`;

    flashcardList.appendChild(countLabel);


    // Handle an empty collection

    if (cards.length === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "library-empty";

        emptyMessage.textContent =
            "No flashcards found.";

        flashcardList.appendChild(emptyMessage);

        return;

    }


    // Create a temporary document fragment

    const fragment = document.createDocumentFragment();


    cards.forEach(card => {

        const cardElement = createFlashcardListItem(card);

        fragment.appendChild(cardElement);

    });


    flashcardList.appendChild(fragment);

}


// ==========================================
// 36. INITIALIZE FLASHCARD MANAGEMENT
// ==========================================

renderFlashcardList();

console.log(
    "Recall flashcard library initialized!"
);

// ==========================================
// 37. DISABLE UPCOMING LIBRARY FEATURES
// ==========================================







// ==========================================
// 38. SEARCH AND FILTER ELEMENTS
// ==========================================

const searchFlashcards = document.getElementById(
    "search-flashcards"
);

const filterSubject = document.getElementById(
    "filter-subject"
);

const filterStatus = document.getElementById(
    "filter-status"
);


// ==========================================
// 39. FILTER FLASHCARD COLLECTION
// ==========================================

function applyFlashcardFilters() {

    const searchTerm = searchFlashcards.value
        .trim()
        .toLowerCase();

    const selectedSubject = filterSubject.value;

    const selectedStatus = filterStatus.value;


    const filteredCards = flashcards.filter(card => {


        // Check question and answer

        const matchesSearch =

            card.question.toLowerCase()
                .includes(searchTerm)

            ||

            card.answer.toLowerCase()
                .includes(searchTerm);


        // Check selected subject

        const matchesSubject =

            selectedSubject === "all"

            ||

            card.subjectId === selectedSubject;


        // Check selected status

        const matchesStatus =

            selectedStatus === "all"

            ||

            (
                selectedStatus === "bookmarked"
                &&
                card.bookmarked
            )

            ||

            (
                selectedStatus === "difficult"
                &&
                card.difficult
            );


        // All three conditions must match

        return (

            matchesSearch

            &&

            matchesSubject

            &&

            matchesStatus

        );

    });


    renderFlashcardList(filteredCards);

}


// ==========================================
// 40. SEARCH AND FILTER EVENT LISTENERS
// ==========================================

searchFlashcards.addEventListener(
    "input",
    applyFlashcardFilters
);

filterSubject.addEventListener(
    "change",
    applyFlashcardFilters
);

filterStatus.addEventListener(
    "change",
    applyFlashcardFilters
);


// ==========================================
// 41. INITIALIZE FLASHCARD FILTERS
// ==========================================

applyFlashcardFilters();

console.log(
    "Recall search and filters initialized!"
);

// ==========================================
// 42. CLEAR FLASHCARD FILTERS
// ==========================================

const clearFiltersButton = document.createElement(
    "button"
);

clearFiltersButton.type = "button";

clearFiltersButton.id = "clear-filters";

clearFiltersButton.textContent = "Clear Filters";


const filterToolbar = document.querySelector(
    ".filter-toolbar"
);

filterToolbar.appendChild(clearFiltersButton);


clearFiltersButton.addEventListener("click", () => {

    searchFlashcards.value = "";

    filterSubject.value = "all";

    filterStatus.value = "all";

    applyFlashcardFilters();

});


console.log(
    "Recall clear filters initialized!"
);

// ==========================================
// 43. APPLICATION DIALOG ELEMENTS
// ==========================================

const appDialog = document.getElementById(
    "app-dialog"
);

const dialogTitle = document.getElementById(
    "dialog-title"
);

const dialogContent = document.getElementById(
    "dialog-content"
);

const closeDialogButton = document.getElementById(
    "close-dialog"
);

const addFlashcardButton = document.getElementById(
    "add-flashcard"
);


// ==========================================
// 44. OPEN AND CLOSE DIALOG
// ==========================================

function openDialog(title, content) {

    dialogTitle.textContent = title;

    dialogContent.replaceChildren(content);

    if (!appDialog.open) {

        appDialog.showModal();

    }

}


function closeDialog() {

    appDialog.close();

}


closeDialogButton.addEventListener(
    "click",
    closeDialog
);


// ==========================================
// 45. TOAST NOTIFICATIONS
// ==========================================

function showToast(message, type = "success") {

    const container = document.getElementById(
        "toast-container"
    );

    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;

    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}

// ==========================================
// 46. CREATE FLASHCARD FORM
// ==========================================

function createFlashcardForm() {

    const form = document.createElement("form");

    form.className = "flashcard-form";


    form.innerHTML = `

        <p class="form-description">
            Expand your personal knowledge library.
        </p>

        <label for="form-subject">
            Subject *
        </label>

        <select id="form-subject" required>
        </select>

        <label for="form-question">
            Question *
        </label>

        <textarea
            id="form-question"
            placeholder="Enter your question..."
            rows="3"
            maxlength="500"
            required
        ></textarea>

        <label for="form-answer">
            Answer *
        </label>

        <textarea
            id="form-answer"
            placeholder="Enter the correct answer..."
            rows="4"
            maxlength="2000"
            required
        ></textarea>

        <label for="form-alternatives">
            Alternative accepted answers (optional)
        </label>

        <textarea
            id="form-alternatives"
            placeholder="Enter one alternative answer per line..."
            rows="3"
            maxlength="2000"
        ></textarea>

        <p class="form-hint">
            Useful for typed-answer quizzes.
        </p>

        <p
            class="form-error"
            role="alert"
            hidden
        ></p>

        <div class="dialog-actions">

            <button
                type="button"
                class="cancel-form-button"
            >
                Cancel
            </button>

            <button
                type="submit"
                class="primary-button"
            >
                Save Flashcard
            </button>

        </div>

    `;


    const subjectSelect = form.querySelector(
        "#form-subject"
    );


    // Populate available subjects

    subjects.forEach(subject => {

        const option = document.createElement(
            "option"
        );

        option.value = subject.id;

        option.textContent = subject.name;

        subjectSelect.appendChild(option);

    });


    // Preselect the current library subject

    if (filterSubject.value !== "all") {

        subjectSelect.value = filterSubject.value;

    }


    // Cancel button

    form.querySelector(
        ".cancel-form-button"
    ).addEventListener("click", closeDialog);


    return form;

}

// ==========================================
// 47. REFRESH APPLICATION DATA
// ==========================================

function refreshLearningViews() {

    updateDashboard();

    renderSubjects();

    populateSubjectDropdowns();

    loadStudyCards();

    applyFlashcardFilters();

}


// ==========================================
// 48. ADD FLASHCARD DIALOG
// ==========================================

function openAddFlashcardDialog() {

    if (subjects.length === 0) {

        showToast(
            "Create a subject before adding flashcards.",
            "error"
        );

        return;

    }


    const form = createFlashcardForm();


    form.addEventListener("submit", event => {

        event.preventDefault();


        const subjectId = form.querySelector(
            "#form-subject"
        ).value;


        const question = form.querySelector(
            "#form-question"
        ).value.trim();


        const answer = form.querySelector(
            "#form-answer"
        ).value.trim();


        const alternatives = form.querySelector(
            "#form-alternatives"
        ).value;


        const errorMessage = form.querySelector(
            ".form-error"
        );


        // Validate required fields

        if (!question || !answer) {

            errorMessage.textContent =
                "Please enter both a question and an answer.";

            errorMessage.hidden = false;

            return;

        }


        // Validate subject

        if (!subjects.some(
            subject => subject.id === subjectId
        )) {

            errorMessage.textContent =
                "Please select a valid subject.";

            errorMessage.hidden = false;

            return;

        }


        // Prepare accepted answers

        const acceptedAnswers = [

            ...new Set([

                answer,

                ...alternatives
                    .split("\n")
                    .map(value => value.trim())
                    .filter(Boolean)

            ])

        ];


        // Create the new flashcard object

        const newCard = {

            id: crypto.randomUUID(),

            subjectId: subjectId,

            question: question,

            answer: answer,

            acceptedAnswers: acceptedAnswers,

            bookmarked: false,

            difficult: false

        };


        // Add to the main collection

        flashcards.push(newCard);


        // Save changes

        if (!saveData()) {

            flashcards.pop();

            errorMessage.textContent =
                "Unable to save flashcard. Please check browser storage.";

            errorMessage.hidden = false;

            return;

        }


        // Display the newly added card's subject

        searchFlashcards.value = "";

        filterSubject.value = subjectId;

        filterStatus.value = "all";


        // Refresh the application

        refreshLearningViews();

        closeDialog();

        showToast("Flashcard added successfully!");

    });


    openDialog("Add Flashcard", form);

}


// ==========================================
// 49. ADD FLASHCARD EVENT LISTENER
// ==========================================

addFlashcardButton.addEventListener(
    "click",
    openAddFlashcardDialog
);


console.log(
    "Recall add flashcard feature initialized!"
);

// ==========================================
// 50. EDIT FLASHCARD DIALOG
// ==========================================

function openEditFlashcardDialog(cardId) {

    const card = flashcards.find(
        item => item.id === cardId
    );


    if (!card) {

        showToast("Flashcard not found.", "error");

        return;

    }


    // Reuse the existing flashcard form

    const form = createFlashcardForm();


    form.querySelector(
        ".form-description"
    ).textContent =
        "Update your flashcard details.";


    form.querySelector(
        "#form-subject"
    ).value = card.subjectId;


    form.querySelector(
        "#form-question"
    ).value = card.question;


    form.querySelector(
        "#form-answer"
    ).value = card.answer;


    form.querySelector(
        "#form-alternatives"
    ).value = (card.acceptedAnswers || [])

        .filter(value => value !== card.answer)

        .join("\n");


    form.querySelector(
        'button[type="submit"]'
    ).textContent = "Save Changes";


    // Handle form submission

    form.addEventListener("submit", event => {

        event.preventDefault();


        const subjectId = form.querySelector(
            "#form-subject"
        ).value;


        const question = form.querySelector(
            "#form-question"
        ).value.trim();


        const answer = form.querySelector(
            "#form-answer"
        ).value.trim();


        const alternatives = form.querySelector(
            "#form-alternatives"
        ).value;


        const errorMessage = form.querySelector(
            ".form-error"
        );


        // Validate input

        if (!question || !answer) {

            errorMessage.textContent =
                "Please enter both a question and an answer.";

            errorMessage.hidden = false;

            return;

        }


        if (!subjects.some(
            subject => subject.id === subjectId
        )) {

            errorMessage.textContent =
                "Please select a valid subject.";

            errorMessage.hidden = false;

            return;

        }


        // Preserve the original data

        const originalCard = { ...card };


        // Update the existing flashcard

        card.subjectId = subjectId;

        card.question = question;

        card.answer = answer;


        card.acceptedAnswers = [

            ...new Set([

                answer,

                ...alternatives
                    .split("\n")
                    .map(value => value.trim())
                    .filter(Boolean)

            ])

        ];


        // Save updated data

        if (!saveData()) {

            Object.assign(card, originalCard);

            errorMessage.textContent =
                "Unable to save changes. Please check browser storage.";

            errorMessage.hidden = false;

            return;

        }


        // Display the updated card's subject

        searchFlashcards.value = "";

        filterSubject.value = subjectId;

        filterStatus.value = "all";


        refreshLearningViews();

        closeDialog();

        showToast("Flashcard updated successfully!");

    });


    openDialog("Edit Flashcard", form);

}

// ==========================================
// 51. DELETE FLASHCARD DIALOG
// ==========================================

function openDeleteFlashcardDialog(cardId) {

    const card = flashcards.find(
        item => item.id === cardId
    );


    if (!card) {

        showToast("Flashcard not found.", "error");

        return;

    }


    // Create confirmation dialog

    const content = document.createElement("div");

    content.className = "delete-confirmation";


    content.innerHTML = `

        <div
            class="delete-warning-icon"
            aria-hidden="true"
        >
            !
        </div>

        <p>
            Are you sure you want to delete
            this flashcard?
        </p>

        <div class="delete-question-preview">
        </div>

        <p class="delete-warning-text">
            This action cannot be undone.
        </p>

        <p
            class="form-error"
            role="alert"
            hidden
        ></p>

        <div class="dialog-actions">

            <button
                type="button"
                class="cancel-delete-button"
            >
                Cancel
            </button>

            <button
                type="button"
                class="confirm-delete-button"
            >
                Delete Flashcard
            </button>

        </div>

    `;


    // Safely display the question

    content.querySelector(
        ".delete-question-preview"
    ).textContent = card.question;


    // Cancel deletion

    content.querySelector(
        ".cancel-delete-button"
    ).addEventListener("click", closeDialog);


    // Confirm deletion

    content.querySelector(
        ".confirm-delete-button"
    ).addEventListener("click", () => {


        const cardIndex = flashcards.findIndex(
            item => item.id === cardId
        );


        if (cardIndex === -1) {

            closeDialog();

            showToast(
                "Flashcard not found.",
                "error"
            );

            return;

        }


        // Preserve the original card

        const deletedCard = flashcards[cardIndex];


        // Remove the flashcard

        flashcards.splice(cardIndex, 1);


        // Save updated collection

        if (!saveData()) {

            flashcards.splice(
                cardIndex,
                0,
                deletedCard
            );


            const errorMessage = content.querySelector(
                ".form-error"
            );


            errorMessage.textContent =
                "Unable to delete flashcard. Please check browser storage.";

            errorMessage.hidden = false;

            return;

        }


        refreshLearningViews();

        closeDialog();

        showToast("Flashcard deleted successfully!");

    });


    openDialog("Delete Flashcard?", content);

}


// ==========================================
// 52. FLASHCARD CRUD INITIALIZATION
// ==========================================

console.log(
    "Recall edit and delete features initialized!"
);

// ==========================================
// 53. SUBJECT MANAGEMENT ELEMENTS
// ==========================================

const manageSubjectsButton = document.getElementById(
    "manage-subjects"
);


// ==========================================
// 54. MANAGE SUBJECTS DIALOG
// ==========================================

function openManageSubjectsDialog() {

    const content = document.createElement("div");

    content.className = "subject-manager";


    const description = document.createElement("p");

    description.className = "form-description";

    description.textContent =
        "Organize your personal learning library.";


    const addButton = document.createElement("button");

    addButton.type = "button";

    addButton.className = "primary-button";

    addButton.textContent = "+ Add New Subject";

    addButton.addEventListener("click", () => {

        openSubjectForm();

    });


    const subjectList = document.createElement("div");

    subjectList.className = "subject-manager-list";


    subjects.forEach(subject => {

        const row = document.createElement("div");

        row.className = "subject-manager-row";


        const icon = document.createElement("span");

        icon.className = "manager-subject-icon";

        icon.textContent = subject.icon;

        icon.style.backgroundColor = subject.color;


        const details = document.createElement("div");

        details.className = "manager-subject-details";


        const name = document.createElement("h4");

        name.textContent = subject.name;


        const count = document.createElement("p");

        const cardCount = flashcards.filter(
            card => card.subjectId === subject.id
        ).length;

        count.textContent =
            `${cardCount} flashcard${cardCount === 1 ? "" : "s"}`;


        details.append(name, count);


        const actions = document.createElement("div");

        actions.className = "manager-subject-actions";


        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.textContent = "✎ Edit";

        editButton.addEventListener("click", () => {

            openSubjectForm(subject.id);

        });


        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "delete-card-button";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            openDeleteSubjectDialog(subject.id);

        });


        actions.append(editButton, deleteButton);

        row.append(icon, details, actions);

        subjectList.appendChild(row);

    });


    if (subjects.length === 0) {

        const empty = document.createElement("p");

        empty.className = "library-empty";

        empty.textContent =
            "No subjects available. Create your first subject!";

        subjectList.appendChild(empty);

    }


    content.append(
        description,
        addButton,
        subjectList
    );


    openDialog("Manage Subjects", content);

}

// ==========================================
// 55. ADD AND EDIT SUBJECT FORM
// ==========================================

function openSubjectForm(subjectId = null) {

    const existingSubject = subjects.find(
        subject => subject.id === subjectId
    );


    const isEditing = Boolean(existingSubject);


    const form = document.createElement("form");

    form.className = "flashcard-form subject-form";


    form.innerHTML = `

        <label for="subject-name">
            Subject Name *
        </label>

        <input
            type="text"
            id="subject-name"
            placeholder="Example: Data Structures"
            maxlength="50"
            required
        >

        <label for="subject-icon">
            Subject Icon *
        </label>

        <input
            type="text"
            id="subject-icon"
            placeholder="Example: DS"
            maxlength="6"
            required
        >

        <p class="form-hint">
            Enter a short abbreviation, symbol or emoji.
        </p>

        <label for="subject-color">
            Subject Colour
        </label>

        <input
            type="color"
            id="subject-color"
            value="#BCA9FF"
        >

        <div class="subject-form-preview">

            <span id="preview-subject-icon">
                DS
            </span>

            <h4 id="preview-subject-name">
                New Subject
            </h4>

        </div>

        <p
            class="form-error"
            role="alert"
            hidden
        ></p>

        <div class="dialog-actions">

            <button
                type="button"
                class="back-subjects-button"
            >
                Cancel
            </button>

            <button
                type="submit"
                class="primary-button"
            >
                Save Subject
            </button>

        </div>

    `;


    const nameInput = form.querySelector("#subject-name");

    const iconInput = form.querySelector("#subject-icon");

    const colorInput = form.querySelector("#subject-color");

    const errorMessage = form.querySelector(".form-error");


    // Populate existing details when editing

    if (isEditing) {

        nameInput.value = existingSubject.name;

        iconInput.value = existingSubject.icon;

        colorInput.value = existingSubject.color;

        form.querySelector(
            'button[type="submit"]'
        ).textContent = "Save Changes";

    }


    // Update the live preview

    function updateSubjectPreview() {

        const previewIcon = form.querySelector(
            "#preview-subject-icon"
        );

        previewIcon.textContent =
            iconInput.value.trim() || "DS";

        previewIcon.style.backgroundColor =
            colorInput.value;


        form.querySelector(
            "#preview-subject-name"
        ).textContent =
            nameInput.value.trim() || "New Subject";

    }


    nameInput.addEventListener(
        "input",
        updateSubjectPreview
    );

    iconInput.addEventListener(
        "input",
        updateSubjectPreview
    );

    colorInput.addEventListener(
        "input",
        updateSubjectPreview
    );


    updateSubjectPreview();


    // Return to subject management

    form.querySelector(
        ".back-subjects-button"
    ).addEventListener(
        "click",
        openManageSubjectsDialog
    );


    // Save the subject

    form.addEventListener("submit", event => {

        event.preventDefault();


        const name = nameInput.value.trim();

        const icon = iconInput.value.trim();

        const color = colorInput.value;


        // Validate required fields

        if (!name || !icon) {

            errorMessage.textContent =
                "Please enter a subject name and icon.";

            errorMessage.hidden = false;

            return;

        }


        // Prevent duplicate subject names

        const duplicate = subjects.some(subject =>

            subject.name.toLowerCase() ===
                name.toLowerCase()

            &&

            subject.id !== subjectId

        );


        if (duplicate) {

            errorMessage.textContent =
                "A subject with this name already exists.";

            errorMessage.hidden = false;

            return;

        }


        // Update an existing subject

        if (isEditing) {

            const originalSubject = {
                ...existingSubject
            };


            existingSubject.name = name;

            existingSubject.icon = icon;

            existingSubject.color = color;


            if (!saveData()) {

                Object.assign(
                    existingSubject,
                    originalSubject
                );

                errorMessage.textContent =
                    "Unable to save subject changes.";

                errorMessage.hidden = false;

                return;

            }

        } else {


            // Create a new subject

            const newSubject = {

                id: crypto.randomUUID(),

                name: name,

                icon: icon,

                color: color

            };


            subjects.push(newSubject);


            if (!saveData()) {

                subjects.pop();

                errorMessage.textContent =
                    "Unable to save the new subject.";

                errorMessage.hidden = false;

                return;

            }

        }


        refreshLearningViews();

        closeDialog();


        showToast(

            isEditing

                ? "Subject updated successfully!"

                : "Subject created successfully!"

        );

    });


    openDialog(

        isEditing ? "Edit Subject" : "Add New Subject",

        form

    );

}

// ==========================================
// 56. DELETE SUBJECT DIALOG
// ==========================================

function openDeleteSubjectDialog(subjectId) {

    const subject = subjects.find(
        item => item.id === subjectId
    );


    if (!subject) {

        showToast("Subject not found.", "error");

        return;

    }


    const relatedCards = flashcards.filter(
        card => card.subjectId === subjectId
    );


    const content = document.createElement("div");

    content.className = "delete-confirmation";


    content.innerHTML = `

        <div
            class="delete-warning-icon"
            aria-hidden="true"
        >
            !
        </div>

        <p>
            Are you sure you want to delete this subject?
        </p>

        <div class="delete-question-preview">
        </div>

        <p class="subject-delete-details">
        </p>

        <p class="delete-warning-text">
            This action cannot be undone.
        </p>

        <p
            class="form-error"
            role="alert"
            hidden
        ></p>

        <div class="dialog-actions">

            <button
                type="button"
                class="cancel-delete-button"
            >
                Cancel
            </button>

            <button
                type="button"
                class="confirm-delete-button"
            >
                Delete Subject
            </button>

        </div>

    `;


    content.querySelector(
        ".delete-question-preview"
    ).textContent = subject.name;


    content.querySelector(
        ".subject-delete-details"
    ).textContent = relatedCards.length > 0

        ? `This will also permanently delete all ${relatedCards.length} flashcard(s) in this subject.`

        : "This subject contains no flashcards.";


    content.querySelector(
        ".cancel-delete-button"
    ).addEventListener(
        "click",
        openManageSubjectsDialog
    );


    content.querySelector(
        ".confirm-delete-button"
    ).addEventListener("click", () => {


        // Preserve the original collections

        const originalSubjects = subjects;

        const originalFlashcards = flashcards;


        // Remove the selected subject

        subjects = subjects.filter(
            item => item.id !== subjectId
        );


        // Remove all flashcards in that subject

        flashcards = flashcards.filter(
            card => card.subjectId !== subjectId
        );


        // Save the changes

        if (!saveData()) {

            subjects = originalSubjects;

            flashcards = originalFlashcards;


            const errorMessage = content.querySelector(
                ".form-error"
            );

            errorMessage.textContent =
                "Unable to delete the subject.";

            errorMessage.hidden = false;

            return;

        }


        refreshLearningViews();

        closeDialog();

        showToast("Subject deleted successfully!");

    });


    openDialog("Delete Subject?", content);

}


// ==========================================
// 57. SUBJECT MANAGEMENT INITIALIZATION
// ==========================================

manageSubjectsButton.addEventListener(
    "click",
    openManageSubjectsDialog
);


console.log(
    "Recall subject management initialized!"
);

// ==========================================
// 58. QUIZ ELEMENTS
// ==========================================

const quizForm = document.getElementById("quiz-form");

const quizSubject = document.getElementById("quiz-subject");

const quizType = document.getElementById("quiz-type");

const quizLength = document.getElementById("quiz-length");

const quizSetup = document.getElementById("quiz-setup");
const quizSession = document.getElementById("quiz-session");

const quizResults = document.getElementById("quiz-results");

const quizCounter = document.getElementById("quiz-counter");

const quizProgressBar = document.getElementById(
    "quiz-progress-bar"
);

const quizQuestion = document.getElementById("quiz-question");

const quizAnswerArea = document.getElementById(
    "quiz-answer-area"
);

const quizFeedback = document.getElementById("quiz-feedback");

const nextQuestionButton = document.getElementById(
    "next-question"
);

const quitQuizButton = document.getElementById("quit-quiz");

const retryQuizButton = document.getElementById("retry-quiz");


// ==========================================
// 59. QUIZ STATE
// ==========================================

let quizQuestions = [];

let currentQuizIndex = 0;

let quizScore = 0;

let quizResponses = [];

let quizAnswered = false;

let activeQuizType = "mcq";

let activeQuizSubject = "all";

let quizActive = false;



quizType.value = "mcq";

// ==========================================
// 60. NORMALIZE QUIZ ANSWERS
// ==========================================

function normalizeQuizAnswer(value) {

    return String(value)

        .trim()

        .toLowerCase()

        .replace(/\s+/g, " ");

}


// ==========================================
// 61. GENERATE MULTIPLE CHOICE OPTIONS
// ==========================================

function generateMCQOptions(card) {

    const acceptedAnswers = new Set(

        [

            card.answer,

            ...(card.acceptedAnswers || [])

        ].map(normalizeQuizAnswer)

    );


    const usedAnswers = new Set(acceptedAnswers);

    const distractors = [];


    // Prefer answers from the same subject

    const sameSubjectCards = shuffleArray(

        flashcards.filter(item =>

            item.id !== card.id

            &&

            item.subjectId === card.subjectId

        )

    );


    // Use other subjects if necessary

    const otherSubjectCards = shuffleArray(

        flashcards.filter(item =>

            item.subjectId !== card.subjectId

        )

    );


    const candidates = [

        ...sameSubjectCards,

        ...otherSubjectCards

    ];


    for (const candidate of candidates) {

        const normalizedAnswer = normalizeQuizAnswer(
            candidate.answer
        );


        if (

            normalizedAnswer

            &&

            !usedAnswers.has(normalizedAnswer)

        ) {

            distractors.push(candidate.answer);

            usedAnswers.add(normalizedAnswer);

        }


        if (distractors.length === 3) {

            break;

        }

    }


    // Four distinct options are required

    if (distractors.length < 3) {

        return null;

    }


    return shuffleArray([

        {

            text: card.answer,

            correct: true

        },

        ...distractors.map(answer => ({

            text: answer,

            correct: false

        }))

    ]);

}

// ==========================================
// 62. SWITCH QUIZ SCREENS
// ==========================================

function showQuizScreen(screen) {

    quizSetup.hidden = screen !== "setup";

    quizSession.hidden = screen !== "session";

    quizResults.hidden = screen !== "results";

}


// ==========================================
// 63. START QUIZ
// ==========================================

function startQuiz(event) {

    event.preventDefault();


    activeQuizSubject = quizSubject.value;

    activeQuizType = quizType.value;


    const selectedLength = quizLength.value;


    if (!["mcq", "typed", "self"].includes(activeQuizType)) {

    showToast(
        "This quiz mode is coming soon.",
        "error"
    );

    return;

}


    // Get flashcards from the selected subject

    const availableCards = flashcards.filter(card =>

        activeQuizSubject === "all"

        ||

        card.subjectId === activeQuizSubject

    );


    if (availableCards.length === 0) {

        showToast(
            "No flashcards available for this subject.",
            "error"
        );

        return;

    }


    // Generate eligible quiz questions

    let eligibleQuestions = shuffleArray(availableCards);

if (activeQuizType === "mcq") {

    eligibleQuestions = eligibleQuestions.map(card => ({

        ...card,

        options: generateMCQOptions(card)

    })).filter(card => card.options !== null);

}

    if (eligibleQuestions.length === 0) {

        showToast(

            "At least four distinct answers are needed for an MCQ quiz.",

            "error"

        );

        return;

    }


    // Determine quiz length

    const requestedLength = selectedLength === "all"

        ? eligibleQuestions.length

        : Number(selectedLength);


    const actualLength = Math.min(

        requestedLength,

        eligibleQuestions.length

    );


    quizQuestions = eligibleQuestions.slice(

        0,

        actualLength

    );


    // Reset quiz state

    currentQuizIndex = 0;

    quizScore = 0;

    quizResponses = [];

    quizAnswered = false;

    quizActive = true;


    showQuizScreen("session");

    renderQuizQuestion();


    if (actualLength < requestedLength) {

        showToast(

            `Only ${actualLength} eligible questions are available.`

        );

    }

}

// ==========================================
// 64. RENDER QUIZ QUESTION
// ==========================================

function renderQuizQuestion() {

    const currentQuestion =
        quizQuestions[currentQuizIndex];


    if (!currentQuestion) {

        return;

    }


    quizAnswered = false;


    quizCounter.textContent =

        `Question ${currentQuizIndex + 1} of ${quizQuestions.length}`;


    quizProgressBar.max = quizQuestions.length;

    quizProgressBar.value = currentQuizIndex + 1;


    quizQuestion.textContent =
        currentQuestion.question;


    quizAnswerArea.replaceChildren();


    quizFeedback.textContent = "";

    quizFeedback.className = "quiz-feedback";

    quizFeedback.hidden = true;


    nextQuestionButton.hidden = true;


    nextQuestionButton.textContent =

        currentQuizIndex === quizQuestions.length - 1

            ? "Finish Quiz"

            : "Next Question";


    if (activeQuizType === "mcq") {

    renderMCQOptions(currentQuestion);

} else if (activeQuizType === "typed") {

    renderTypedAnswer(currentQuestion);

} else if (activeQuizType === "self") {

    renderSelfAssessment(currentQuestion);

}

}


// ==========================================
// 65. RENDER MCQ OPTIONS
// ==========================================

function renderMCQOptions(question) {

    const optionsContainer = document.createElement("div");

    optionsContainer.className = "mcq-options";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "mcq-option";


        const letter = document.createElement("span");

        letter.className = "mcq-letter";

        letter.textContent =

            String.fromCharCode(65 + index);


        const answer = document.createElement("span");

        answer.className = "mcq-answer";

        answer.textContent = option.text;


        button.append(letter, answer);


        button.addEventListener("click", () => {

            submitMCQAnswer(index);

        });


        optionsContainer.appendChild(button);

    });


    quizAnswerArea.appendChild(optionsContainer);

}

// ==========================================
// 66. EVALUATE MCQ ANSWER
// ==========================================

function submitMCQAnswer(selectedIndex) {

    if (quizAnswered || !quizActive) {

        return;

    }


    const currentQuestion =
        quizQuestions[currentQuizIndex];


    const selectedOption =
        currentQuestion.options[selectedIndex];


    if (!selectedOption) {

        return;

    }


    quizAnswered = true;


    const isCorrect = selectedOption.correct;


    if (isCorrect) {

        quizScore++;

    }


    // Store the response for later review

    quizResponses.push({

        cardId: currentQuestion.id,

        subjectId: currentQuestion.subjectId,

        question: currentQuestion.question,

        correctAnswer: currentQuestion.answer,

        userAnswer: selectedOption.text,

        correct: isCorrect

    });


    // Highlight correct and incorrect options

    const optionButtons = quizAnswerArea.querySelectorAll(
        ".mcq-option"
    );


    optionButtons.forEach((button, index) => {

        button.disabled = true;


        if (currentQuestion.options[index].correct) {

            button.classList.add("correct-option");

        }


        if (index === selectedIndex && !isCorrect) {

            button.classList.add("incorrect-option");

        }

    });


    // Display feedback

    quizFeedback.hidden = false;


    if (isCorrect) {

        quizFeedback.className =
            "quiz-feedback feedback-correct";

        quizFeedback.textContent =
            "✓ Correct! Well done.";

    } else {

        quizFeedback.className =
            "quiz-feedback feedback-incorrect";

        quizFeedback.textContent =

            `Incorrect. Correct answer: ${currentQuestion.answer}`;

    }


    nextQuestionButton.hidden = false;

}

// ==========================================
// 67. NEXT QUIZ QUESTION
// ==========================================

function nextQuizQuestion() {

    if (!quizAnswered || !quizActive) {

        return;

    }


    if (currentQuizIndex < quizQuestions.length - 1) {

        currentQuizIndex++;

        renderQuizQuestion();

    } else {

        finishQuiz();

    }

}


// ==========================================
// 68. FINISH QUIZ
// ==========================================


function finishQuiz() {

    if (!quizActive || !quizAnswered) {
        return;
    }

    quizActive = false;

    const totalQuestions = quizQuestions.length;

    const accuracy = totalQuestions > 0
        ? Math.round((quizScore / totalQuestions) * 100)
        : 0;

    const subject = subjects.find(
        item => item.id === activeQuizSubject
    );

    const result = {

        id: crypto.randomUUID(),

        date: new Date().toISOString(),

        subjectId: activeQuizSubject,

        subjectName: activeQuizSubject === "all"
            ? "All Subjects"
            : subject?.name || "Unknown Subject",

        type: activeQuizType,

        total: totalQuestions,

        correct: quizScore,

        incorrect: totalQuestions - quizScore,

        accuracy: accuracy,

        responses: quizResponses.map(
            response => ({ ...response })
        )

    };

    // Save completed quiz

    learningProgress.quizHistory.push(result);

    if (!saveData()) {

        learningProgress.quizHistory.pop();

        showToast(
            "Quiz completed, but history could not be saved.",
            "error"
        );

    }

    renderDetailedQuizResults(result);

    updateQuizStatistics();

    showQuizScreen("results");
    checkAchievements();

if (result.accuracy === 100) {

    launchCelebration();

}

}


// ==========================================
// 69. QUIT QUIZ
// ==========================================

function quitQuiz() {

    if (!quizActive) {

        return;

    }


    const confirmed = window.confirm(

        "Are you sure you want to quit? Your current quiz progress will be lost."

    );


    if (!confirmed) {

        return;

    }


    quizActive = false;

    quizQuestions = [];

    quizResponses = [];

    quizScore = 0;

    currentQuizIndex = 0;

    quizAnswered = false;


    showQuizScreen("setup");

}


// ==========================================
// 70. QUIZ EVENT LISTENERS
// ==========================================

quizForm.addEventListener(

    "submit",

    startQuiz

);


nextQuestionButton.addEventListener(

    "click",

    nextQuizQuestion

);


quitQuizButton.addEventListener(

    "click",

    quitQuiz

);


retryQuizButton.addEventListener("click", () => {

    showQuizScreen("setup");

});


showQuizScreen("setup");


console.log(

    "Recall MCQ quiz initialized!"

);

// ==========================================
// 71. RENDER TYPED ANSWER
// ==========================================

function renderTypedAnswer(question) {

    const form = document.createElement("form");

    form.className = "typed-answer-form";


    const label = document.createElement("label");

    label.htmlFor = "typed-answer-input";

    label.textContent = "Your Answer";


    const input = document.createElement("textarea");

    input.id = "typed-answer-input";

    input.className = "typed-answer-input";

    input.placeholder = "Type your answer here...";

    input.rows = 4;

    input.required = true;

    input.autocomplete = "off";

    input.spellcheck = false;


    const submitButton = document.createElement("button");

    submitButton.type = "submit";

    submitButton.className = "primary-button";

    submitButton.textContent = "Submit Answer";


    form.append(label, input, submitButton);


    form.addEventListener("submit", event => {

        event.preventDefault();

        submitTypedAnswer(input.value);

    });


    form.addEventListener("keydown", event => {

        if (

            event.key === "Enter"

            &&

            !event.shiftKey

            &&

            !event.isComposing

        ) {

            event.preventDefault();

            form.requestSubmit();

        }

    });


    quizAnswerArea.appendChild(form);

    input.focus();

}

// ==========================================
// 72. EVALUATE TYPED ANSWER
// ==========================================

function submitTypedAnswer(userAnswer) {

    if (quizAnswered || !quizActive) {

        return;

    }


    const normalizedAnswer =
        normalizeQuizAnswer(userAnswer);


    if (!normalizedAnswer) {

        showToast("Please enter an answer.", "error");

        return;

    }


    const currentQuestion =
        quizQuestions[currentQuizIndex];


    const acceptedAnswers = [

        currentQuestion.answer,

        ...(currentQuestion.acceptedAnswers || [])

    ].map(normalizeQuizAnswer);


    const isCorrect = acceptedAnswers.includes(

        normalizedAnswer

    );


    quizAnswered = true;


    if (isCorrect) {

        quizScore++;

    }


    // Store the user's response

    quizResponses.push({

        cardId: currentQuestion.id,

        subjectId: currentQuestion.subjectId,

        question: currentQuestion.question,

        correctAnswer: currentQuestion.answer,

        userAnswer: userAnswer.trim(),

        correct: isCorrect

    });


    // Disable input after submission

    const input = document.getElementById(

        "typed-answer-input"

    );


    const submitButton = quizAnswerArea.querySelector(

        'button[type="submit"]'

    );


    input.disabled = true;

    submitButton.disabled = true;

    submitButton.textContent = "Answer Submitted";


    // Display feedback

    quizFeedback.hidden = false;


    if (isCorrect) {

        input.classList.add("typed-correct");

        quizFeedback.className =
            "quiz-feedback feedback-correct";

        quizFeedback.textContent =
            "✓ Correct! Well done.";

    } else {

        input.classList.add("typed-incorrect");

        quizFeedback.className =
            "quiz-feedback feedback-incorrect";

        quizFeedback.textContent =

            `Incorrect. Correct answer: ${currentQuestion.answer}`;

    }


    nextQuestionButton.hidden = false;

}


console.log("Recall typed answer quiz initialized!");

// ==========================================
// 73. SELF-ASSESSMENT QUIZ INTERFACE
// ==========================================

function renderSelfAssessment(question) {

    const container = document.createElement("div");

    container.className = "self-assessment";


    container.innerHTML = `

        <p class="self-instruction">

            Try recalling the answer before revealing it.

        </p>

        <button
            type="button"
            class="primary-button reveal-answer-button"
        >
            Reveal Answer
        </button>

        <div class="self-answer-panel" hidden>

            <span class="self-answer-label">

                CORRECT ANSWER

            </span>

            <p class="self-answer-text"></p>

        </div>

        <div class="self-rating" hidden>

            <p>Did you remember the answer?</p>

            <div class="self-rating-buttons">

                <button
                    type="button"
                    class="self-correct-button"
                >
                    ✓ I Knew It
                </button>

                <button
                    type="button"
                    class="self-incorrect-button"
                >
                    Need Practice
                </button>

            </div>

        </div>

    `;


    const revealButton = container.querySelector(
        ".reveal-answer-button"
    );


    const answerPanel = container.querySelector(
        ".self-answer-panel"
    );


    const ratingPanel = container.querySelector(
        ".self-rating"
    );


    container.querySelector(
        ".self-answer-text"
    ).textContent = question.answer;


    // Reveal the correct answer

    revealButton.addEventListener("click", () => {

        revealButton.hidden = true;

        answerPanel.hidden = false;

        ratingPanel.hidden = false;

        container.querySelector(
            ".self-correct-button"
        ).focus();

    });


    // Record the user's self-assessment

    container.querySelector(
        ".self-correct-button"
    ).addEventListener("click", () => {

        submitSelfAssessment(true);

    });


    container.querySelector(
        ".self-incorrect-button"
    ).addEventListener("click", () => {

        submitSelfAssessment(false);

    });


    quizAnswerArea.appendChild(container);

}

// ==========================================
// 74. EVALUATE SELF-ASSESSMENT
// ==========================================

function submitSelfAssessment(isCorrect) {

    if (quizAnswered || !quizActive) {

        return;

    }


    const ratingPanel = quizAnswerArea.querySelector(
        ".self-rating"
    );


    if (!ratingPanel || ratingPanel.hidden) {

        return;

    }


    const currentQuestion =
        quizQuestions[currentQuizIndex];


    quizAnswered = true;


    if (isCorrect) {

        quizScore++;

    }


    // Store the self-assessment response

    quizResponses.push({

        cardId: currentQuestion.id,

        subjectId: currentQuestion.subjectId,

        question: currentQuestion.question,

        correctAnswer: currentQuestion.answer,

        userAnswer: isCorrect

            ? "I Knew It"

            : "Need Practice",

        correct: isCorrect

    });


    // Disable both rating buttons

    const correctButton = quizAnswerArea.querySelector(
        ".self-correct-button"
    );


    const incorrectButton = quizAnswerArea.querySelector(
        ".self-incorrect-button"
    );


    correctButton.disabled = true;

    incorrectButton.disabled = true;


    if (isCorrect) {

        correctButton.classList.add("selected-rating");

    } else {

        incorrectButton.classList.add("selected-rating");

    }


    // Display encouraging feedback

    quizFeedback.hidden = false;


    if (isCorrect) {

        quizFeedback.className =
            "quiz-feedback feedback-correct";

        quizFeedback.textContent =
            "✓ Great job! Keep it up.";

    } else {

        quizFeedback.className =
            "quiz-feedback feedback-incorrect";

        quizFeedback.textContent =
            "Keep practising. Every revision helps.";

    }


    nextQuestionButton.hidden = false;

}


// ==========================================
// 75. SELF-ASSESSMENT INITIALIZATION
// ==========================================

console.log(
    "Recall self-assessment quiz initialized!"
);

// ==========================================
// 76. QUIZ TYPE LABELS
// ==========================================

function getQuizTypeLabel(type) {

    const labels = {

        mcq: "Multiple Choice",

        typed: "Typed Answer",

        self: "Self Assessment"

    };

    return labels[type] || "Quiz";

}


// ==========================================
// 77. DETAILED QUIZ RESULTS
// ==========================================

function renderDetailedQuizResults(result) {

    const scoreContainer =
        document.getElementById("quiz-score");

    const summaryContainer =
        document.getElementById("quiz-summary");

    scoreContainer.replaceChildren();

    summaryContainer.replaceChildren();


    const subtitle = document.createElement("p");

    subtitle.className = "result-subtitle";

    subtitle.textContent =
        `${result.subjectName} · ${getQuizTypeLabel(result.type)}`;


    const ring = document.createElement("div");

    ring.className = "result-ring";

    ring.style.setProperty(
        "--result-percentage",
        `${result.accuracy}%`
    );


    const ringContent = document.createElement("div");

    ringContent.className = "result-ring-content";


    const percentage = document.createElement("strong");

    percentage.textContent = `${result.accuracy}%`;


    const label = document.createElement("span");

    label.textContent = result.type === "self"
        ? "Self-rated recall"
        : "Accuracy";


    ringContent.append(percentage, label);

    ring.appendChild(ringContent);

    scoreContainer.append(subtitle, ring);


    const message = document.createElement("h3");

    message.className = "result-message";

    if (result.accuracy === 100) {

        message.textContent = "Outstanding!";

    } else if (result.accuracy >= 80) {

        message.textContent = "Great work!";

    } else if (result.accuracy >= 50) {

        message.textContent = "Good progress!";

    } else {

        message.textContent = "Keep practising!";

    }


    const stats = document.createElement("div");

    stats.className = "result-stats";


    const statistics = [

        {
            label: "Questions",
            value: result.total,
            className: ""
        },

        {
            label: result.type === "self"
                ? "Remembered"
                : "Correct",

            value: result.correct,

            className: "result-correct"
        },

        {
            label: result.type === "self"
                ? "Need Practice"
                : "Incorrect",

            value: result.incorrect,

            className: "result-incorrect"
        }

    ];


    statistics.forEach(item => {

        const card = document.createElement("div");

        card.className =
            `result-stat ${item.className}`;


        const value = document.createElement("strong");

        value.textContent = item.value;


        const title = document.createElement("span");

        title.textContent = item.label;


        card.append(value, title);

        stats.appendChild(card);

    });


    summaryContainer.append(message, stats);

    renderIncorrectAnswers(result);

}

// ==========================================
// 78. INCORRECT ANSWER REVIEW
// ==========================================

function renderIncorrectAnswers(result) {

    const container = document.getElementById(
        "incorrect-answers"
    );

    container.replaceChildren();


    const incorrectResponses = result.responses.filter(
        response => !response.correct
    );


    const heading = document.createElement("h3");

    heading.textContent = result.type === "self"
        ? "Questions to Practise"
        : "Review Your Answers";

    container.appendChild(heading);


    if (incorrectResponses.length === 0) {

        const message = document.createElement("p");

        message.className = "perfect-score-message";

        message.textContent = result.type === "self"
            ? "You remembered every answer!"
            : "Perfect score! No incorrect answers.";

        container.appendChild(message);

        return;

    }


    incorrectResponses.forEach((response, index) => {

        const card = document.createElement("article");

        card.className = "answer-review-card";


        const question = document.createElement("h4");

        question.textContent =
            `${index + 1}. ${response.question}`;


        const userAnswer = document.createElement("p");

        userAnswer.className = "review-user-answer";

        userAnswer.textContent =
            `Your answer: ${response.userAnswer}`;


        const correctAnswer = document.createElement("p");

        correctAnswer.className = "review-correct-answer";

        correctAnswer.textContent =
            `Correct answer: ${response.correctAnswer}`;


        card.append(
            question,
            userAnswer,
            correctAnswer
        );

        container.appendChild(card);

    });

}

// ==========================================
// 79. CALCULATE QUIZ STATISTICS
// ==========================================

function calculateQuizStatistics() {

    const history = learningProgress.quizHistory;

    const gradedQuizzes = history.filter(
        quiz => quiz.type === "mcq"
            || quiz.type === "typed"
    );

    const selfQuizzes = history.filter(
        quiz => quiz.type === "self"
    );


    const totalQuestions = gradedQuizzes.reduce(
        (total, quiz) => total + quiz.total,
        0
    );


    const correctAnswers = gradedQuizzes.reduce(
        (total, quiz) => total + quiz.correct,
        0
    );


    const accuracy = totalQuestions > 0

        ? Math.round(
            (correctAnswers / totalQuestions) * 100
        )

        : null;


    const selfQuestions = selfQuizzes.reduce(
        (total, quiz) => total + quiz.total,
        0
    );


    const rememberedAnswers = selfQuizzes.reduce(
        (total, quiz) => total + quiz.correct,
        0
    );


    const selfRecall = selfQuestions > 0

        ? Math.round(
            (rememberedAnswers / selfQuestions) * 100
        )

        : null;


    return {

        totalQuizzes: history.length,

        gradedQuizzes: gradedQuizzes.length,

        selfQuizzes: selfQuizzes.length,

        totalQuestions: totalQuestions,

        correctAnswers: correctAnswers,

        accuracy: accuracy,

        selfRecall: selfRecall

    };

}


// ==========================================
// 80. UPDATE QUIZ STATISTICS
// ==========================================

function updateQuizStatistics() {

    const stats = calculateQuizStatistics();

    const accuracyText = stats.accuracy === null
        ? "—"
        : `${stats.accuracy}%`;


    document.getElementById(
        "quiz-accuracy"
    ).textContent = accuracyText;


    document.getElementById(
        "progress-accuracy"
    ).textContent = accuracyText;


    document.getElementById(
        "progress-quizzes"
    ).textContent = stats.totalQuizzes;


    renderQuizHistory();

}

// ==========================================
// 81. RENDER QUIZ HISTORY
// ==========================================

function renderQuizHistory() {

    const container = document.getElementById(
        "quiz-history"
    );

    container.replaceChildren();


    const history = [
        ...learningProgress.quizHistory
    ].reverse();


    if (history.length === 0) {

        const message = document.createElement("p");

        message.className = "history-empty";

        message.textContent =
            "Complete your first quiz to see your history here.";

        container.appendChild(message);

        return;

    }


    const stats = calculateQuizStatistics();


    const overview = document.createElement("p");

    overview.className = "history-overview";

    overview.textContent =
        `Self-assessed recall: ${
            stats.selfRecall === null
                ? "—"
                : stats.selfRecall + "%"
        }`;

    container.appendChild(overview);


    history.slice(0, 10).forEach(result => {

        const row = document.createElement("article");

        row.className = "quiz-history-row";


        const details = document.createElement("div");

        details.className = "quiz-history-details";


        const title = document.createElement("h4");

        title.textContent = result.subjectName;


        const type = document.createElement("p");

        type.textContent =
            getQuizTypeLabel(result.type);


        const date = document.createElement("span");

        date.className = "quiz-history-date";

        date.textContent = new Date(
            result.date
        ).toLocaleString();


        details.append(title, type, date);


        const score = document.createElement("div");

        score.className = "quiz-history-score";


        const percentage = document.createElement("strong");

        percentage.textContent =
            `${result.accuracy}%`;


        const count = document.createElement("span");

        count.textContent =
            `${result.correct}/${result.total}`;


        score.append(percentage, count);


        row.append(details, score);

        container.appendChild(row);

    });

}


// ==========================================
// 82. INITIALIZE QUIZ STATISTICS
// ==========================================

updateQuizStatistics();

console.log(
    "Recall quiz results and history initialized!"
);

// ==========================================
// 83. BACKUP CONTROLS
// ==========================================

const exportDataButton =
    document.getElementById("export-data");

const importDataButton =
    document.getElementById("import-data");

const importFileInput =
    document.getElementById("import-file");

const restoreDefaultsButton =
    document.getElementById("restore-defaults");


// ==========================================
// 84. EXPORT DATA
// ==========================================

function exportRecallData() {

    const backup = {

        version: 1,

        exportedAt: new Date().toISOString(),

        subjects: subjects,

        flashcards: flashcards,

        progress: learningProgress

    };

    const json = JSON.stringify(backup, null, 2);

    const blob = new Blob(

        [json],

        { type: "application/json" }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    const date = new Date()
        .toISOString()
        .split("T")[0];

    link.href = url;

    link.download = `Recall_Backup_${date}.json`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

    showToast("Backup exported successfully!");

}

// ==========================================
// 85. VALIDATE BACKUP DATA
// ==========================================

function validateBackupData(data) {

    if (!isValidSavedData(data)) {
        return false;
    }

    const validText = (value, max) =>

        typeof value === "string" &&
        value.trim().length > 0 &&
        value.length <= max;


    const subjectIds = new Set();

    const subjectNames = new Set();

    const cardIds = new Set();


    for (const subject of data.subjects) {

        if (

            !subject ||

            !validText(subject.id, 200) ||

            !validText(subject.name, 50) ||

            !validText(subject.icon, 20) ||

            !/^#[0-9a-f]{6}$/i.test(subject.color) ||

            subjectIds.has(subject.id) ||

            subjectNames.has(
                subject.name.trim().toLowerCase()
            )

        ) {

            return false;

        }

        subjectIds.add(subject.id);

        subjectNames.add(
            subject.name.trim().toLowerCase()
        );

    }


    for (const card of data.flashcards) {

        if (

            !card ||

            !validText(card.id, 200) ||

            !subjectIds.has(card.subjectId) ||

            !validText(card.question, 500) ||

            !validText(card.answer, 2000) ||

            cardIds.has(card.id) ||

            !Array.isArray(card.acceptedAnswers) ||

            !card.acceptedAnswers.every(
                answer => validText(answer, 2000)
            ) ||

            typeof card.bookmarked !== "boolean" ||

            typeof card.difficult !== "boolean"

        ) {

            return false;

        }

        cardIds.add(card.id);

    }


    const progress = data.progress;
    const achievementIds = new Set();

for (const achievement of progress.achievements) {

    if (

        !achievement ||

        !ACHIEVEMENT_DEFINITIONS.some(

            item => item.id === achievement.id

        ) ||

        typeof achievement.unlockedAt !== "string" ||

        !Number.isFinite(
            Date.parse(achievement.unlockedAt)
        ) ||

        achievementIds.has(achievement.id)

    ) {

        return false;

    }

    achievementIds.add(achievement.id);

}

for (const activity of progress.studyActivity) {

    if (

        !activity ||

        !validText(activity.cardId, 200) ||

        !validText(activity.subjectId, 200) ||

        typeof activity.date !== "string" ||

        !Number.isFinite(Date.parse(activity.date))

    ) {

        return false;

    }

}


    if (!progress.studiedCardIds.every(

        id => validText(id, 200)

    )) {

        return false;

    }


    for (const quiz of progress.quizHistory) {

        if (

            !quiz ||

            !validText(quiz.id, 200) ||

            !validText(quiz.subjectId, 200) ||

            !validText(quiz.subjectName, 100) ||

            !["mcq", "typed", "self"].includes(
                quiz.type
            ) ||

            !Number.isFinite(Date.parse(quiz.date)) ||

            !Number.isInteger(quiz.total) ||

            quiz.total <= 0 ||

            !Number.isInteger(quiz.correct) ||

            quiz.correct < 0 ||

            quiz.correct > quiz.total ||

            quiz.incorrect !== quiz.total - quiz.correct ||

            quiz.accuracy !== Math.round(
                quiz.correct / quiz.total * 100
            ) ||

            !Array.isArray(quiz.responses) ||

            quiz.responses.length !== quiz.total

        ) {

            return false;

        }


        for (const response of quiz.responses) {

            if (

                !response ||

                !validText(response.cardId, 200) ||

                !validText(response.subjectId, 200) ||

                !validText(response.question, 500) ||

                !validText(response.correctAnswer, 2000) ||

                typeof response.userAnswer !== "string" ||

                typeof response.correct !== "boolean"

            ) {

                return false;

            }

        }

        if (

            quiz.responses.filter(
                response => response.correct
            ).length !== quiz.correct

        ) {

            return false;

        }

    }

    return true;

}

// ==========================================
// 86. IMPORT DATA
// ==========================================

async function importRecallData(event) {

    const file = event.target.files[0];

    importFileInput.value = "";

    if (!file) {
        return;
    }

    if (!file.name.toLowerCase().endsWith(".json")) {

        showToast(
            "Please select a JSON backup file.",
            "error"
        );

        return;

    }


    if (file.size > 5 * 1024 * 1024) {

        showToast(
            "Backup file must be smaller than 5 MB.",
            "error"
        );

        return;

    }


    try {

        const text = await file.text();

        const importedData = JSON.parse(text);


        if (!validateBackupData(importedData)) {

            showToast(
                "Invalid or incompatible Recall backup.",
                "error"
            );

            return;

        }


        const confirmed = window.confirm(

            `Import this backup?\n\n` +

            `Subjects: ${importedData.subjects.length}\n` +

            `Flashcards: ${importedData.flashcards.length}\n` +

            `Completed quizzes: ${
                importedData.progress.quizHistory.length
            }\n\n` +

            `This will replace your current data. ` +

            `Export your existing data first if needed.`

        );


        if (!confirmed) {
            return;
        }


        const previousSubjects = subjects;

        const previousFlashcards = flashcards;

        const previousProgress = learningProgress;


        subjects = importedData.subjects;

        flashcards = importedData.flashcards;

        learningProgress = importedData.progress;


        if (!saveData()) {

            subjects = previousSubjects;

            flashcards = previousFlashcards;

            learningProgress = previousProgress;

            showToast(
                "Unable to save imported data.",
                "error"
            );

            return;

        }


        quizActive = false;

        quizQuestions = [];

        quizResponses = [];

        quizScore = 0;

        currentQuizIndex = 0;

        quizAnswered = false;

        showQuizScreen("setup");


        searchFlashcards.value = "";

        filterSubject.value = "all";

        filterStatus.value = "all";


        refreshLearningViews();

        updateQuizStatistics();
        checkAchievements(false);

updateLearningAnalytics();


        showToast("Backup imported successfully!");

    } catch (error) {

        console.error("Import error:", error);

        showToast(
            "Unable to import this backup file.",
            "error"
        );

    }

}

// ==========================================
// 87. RESTORE DEFAULT FLASHCARDS
// ==========================================

function restoreDefaultContent() {

    const confirmed = window.confirm(

        "Restore missing default subjects and flashcards?\n\n" +

        "Your custom flashcards, edited cards, bookmarks " +

        "and learning progress will be preserved."

    );

    if (!confirmed) {
        return;
    }


    const previousSubjects = [...subjects];

    const previousFlashcards = [...flashcards];


    let restoredSubjects = 0;

    let restoredCards = 0;


    const subjectMap = new Map();


    DEFAULT_SUBJECTS.forEach(defaultSubject => {

        const existingSubject = subjects.find(

            subject => subject.id === defaultSubject.id

        );


        if (existingSubject) {

            subjectMap.set(
                defaultSubject.id,
                existingSubject.id
            );

            return;

        }


        const matchingSubject = subjects.find(

            subject => subject.name.trim().toLowerCase()

                ===

            defaultSubject.name.trim().toLowerCase()

        );


        if (matchingSubject) {

            subjectMap.set(
                defaultSubject.id,
                matchingSubject.id
            );

            return;

        }


        subjects.push({ ...defaultSubject });

        subjectMap.set(
            defaultSubject.id,
            defaultSubject.id
        );

        restoredSubjects++;

    });


    DEFAULT_FLASHCARDS.forEach(defaultCard => {

        const existingCard = flashcards.find(

            card => card.id === defaultCard.id

        );


        if (!existingCard) {

            const restoredCard = JSON.parse(

                JSON.stringify(defaultCard)

            );

            restoredCard.subjectId = subjectMap.get(

                defaultCard.subjectId

            );

            flashcards.push(restoredCard);

            restoredCards++;

        }

    });


    if (

        restoredSubjects === 0 &&

        restoredCards === 0

    ) {

        showToast(
            "All default content is already available."
        );

        return;

    }


    if (!saveData()) {

        subjects = previousSubjects;

        flashcards = previousFlashcards;

        showToast(
            "Unable to restore default content.",
            "error"
        );

        return;

    }


    refreshLearningViews();

    updateQuizStatistics();


    showToast(

        `Restored ${restoredSubjects} subjects ` +

        `and ${restoredCards} flashcards!`

    );

}

// ==========================================
// 88. BACKUP EVENT LISTENERS
// ==========================================

exportDataButton.addEventListener(

    "click",

    exportRecallData

);


importDataButton.addEventListener(

    "click",

    () => {

        importFileInput.click();

    }

);


importFileInput.addEventListener(

    "change",

    importRecallData

);


restoreDefaultsButton.addEventListener(

    "click",

    restoreDefaultContent

);


console.log(
    "Recall backup and restore initialized!"
);

// ==========================================
// 89. STUDY PROGRESS TRACKING
// ==========================================

function recordStudyActivity(card) {

    if (!card) {
        return;
    }

    const alreadyStudied =
        learningProgress.studiedCardIds.includes(card.id);


    if (!alreadyStudied) {

        learningProgress.studiedCardIds.push(card.id);

    }


    const activity = {

        cardId: card.id,

        subjectId: card.subjectId,

        date: new Date().toISOString()

    };


    learningProgress.studyActivity.push(activity);


    if (!saveData()) {

        learningProgress.studyActivity.pop();

        if (!alreadyStudied) {

            learningProgress.studiedCardIds.pop();

        }

        showToast(
            "Unable to save study progress.",
            "error"
        );

        return;

    }


    updateStudyStatistics();

}


// ==========================================
// 90. UPDATE STUDY STATISTICS
// ==========================================

function updateStudyStatistics() {

    const uniqueStudied = new Set(

        learningProgress.studiedCardIds

    ).size;


    document.getElementById(
        "cards-studied"
    ).textContent = uniqueStudied;


    document.getElementById(
        "progress-studied"
    ).textContent = uniqueStudied;

}
// ==========================================
// 91. INITIALIZE STUDY PROGRESS
// ==========================================

updateStudyStatistics();

console.log("Recall study progress initialized!");

// ==========================================
// 92. LOCAL DATE HELPERS
// ==========================================

function getLocalDateKey(value = new Date()) {

    const date = new Date(value);

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function shiftDate(value, days) {

    const date = new Date(value);

    date.setDate(date.getDate() + days);

    return date;

}


// ==========================================
// 93. CALCULATE LEARNING STREAKS
// ==========================================

function calculateStreaks() {

    const activityDates = new Set([

        ...learningProgress.studyActivity.map(
            activity => getLocalDateKey(activity.date)
        ),

        ...learningProgress.quizHistory.map(
            quiz => getLocalDateKey(quiz.date)
        )

    ]);


    const today = new Date();

    let cursor = today;

    let current = 0;


    if (!activityDates.has(getLocalDateKey(today))) {

        cursor = shiftDate(today, -1);

    }


    while (
        activityDates.has(getLocalDateKey(cursor))
    ) {

        current++;

        cursor = shiftDate(cursor, -1);

    }


    const sortedDates = [...activityDates].sort();

    let longest = 0;

    let running = 0;

    let previousDate = null;


    sortedDates.forEach(dateKey => {

        const date = new Date(
            `${dateKey}T12:00:00`
        );

        if (

            previousDate &&

            getLocalDateKey(
                shiftDate(previousDate, 1)
            ) === dateKey

        ) {

            running++;

        } else {

            running = 1;

        }

        longest = Math.max(longest, running);

        previousDate = date;

    });


    return { current, longest };

}

// ==========================================
// 94. LEARNING ACTIVITY CHART
// ==========================================

let activeChartPeriod = "weekly";


function renderActivityChart(period = "weekly") {

    const container = document.getElementById(
        "activity-chart"
    );

    container.replaceChildren();

    const now = new Date();

    const activities = learningProgress.studyActivity;

    const chartData = [];


    if (period === "daily") {

        for (let hour = 0; hour < 24; hour += 4) {

            const count = activities.filter(activity => {

                const date = new Date(activity.date);

                return (

                    getLocalDateKey(date) ===
                    getLocalDateKey(now) &&

                    date.getHours() >= hour &&

                    date.getHours() < hour + 4

                );

            }).length;


            chartData.push({

                label: `${String(hour).padStart(2, "0")}:00`,

                count: count

            });

        }

    } else {

        const days = period === "monthly" ? 30 : 7;

        for (let i = days - 1; i >= 0; i--) {

            const date = shiftDate(now, -i);

            const dateKey = getLocalDateKey(date);


            const count = activities.filter(activity =>

                getLocalDateKey(activity.date) === dateKey

            ).length;


            chartData.push({

                label: period === "monthly"

                    ? date.toLocaleDateString(
                        undefined,
                        { day: "numeric", month: "short" }
                    )

                    : date.toLocaleDateString(
                        undefined,
                        { weekday: "short" }
                    ),

                count: count

            });

        }

    }


    const total = chartData.reduce(
        (sum, item) => sum + item.count,
        0
    );


    const summary = document.createElement("p");

    summary.className = "activity-summary";

    summary.textContent =
        `${total} flashcard reviews during this period`;


    const chart = document.createElement("div");

    chart.className = "learning-chart";

    chart.setAttribute("role", "img");

    chart.setAttribute(

        "aria-label",

        chartData.map(
            item => `${item.label}: ${item.count} reviews`
        ).join(", ")

    );


    const maximum = Math.max(
        1,
        ...chartData.map(item => item.count)
    );


    chartData.forEach(item => {

        const column = document.createElement("div");

        column.className = "chart-column";


        const track = document.createElement("div");

        track.className = "chart-bar-track";


        const bar = document.createElement("div");

        bar.className = "chart-bar";

        bar.style.height =
            `${item.count / maximum * 100}%`;

        bar.title =
            `${item.label}: ${item.count} reviews`;


        const value = document.createElement("span");

        value.className = "chart-bar-value";

        value.textContent = item.count;


        bar.appendChild(value);

        track.appendChild(bar);


        const label = document.createElement("span");

        label.className = "chart-bar-label";

        label.textContent = item.label;


        column.append(track, label);

        chart.appendChild(column);

    });


    container.append(summary, chart);

}

// ==========================================
// 95. SUBJECT-WISE QUIZ ACCURACY
// ==========================================

function renderSubjectAccuracy() {

    const container = document.getElementById(
        "subject-accuracy"
    );

    container.replaceChildren();


    const responses = learningProgress.quizHistory

        .filter(quiz => quiz.type !== "self")

        .flatMap(quiz => quiz.responses);


    if (subjects.length === 0) {

        container.textContent = "No subjects available.";

        return;

    }


    subjects.forEach(subject => {

        const subjectResponses = responses.filter(

            response => response.subjectId === subject.id

        );


        const total = subjectResponses.length;

        const correct = subjectResponses.filter(

            response => response.correct

        ).length;


        const accuracy = total > 0

            ? Math.round(correct / total * 100)

            : 0;


        const row = document.createElement("div");

        row.className = "subject-accuracy-row";


        const header = document.createElement("div");

        header.className = "subject-accuracy-header";


        const name = document.createElement("span");

        name.textContent = subject.name;


        const score = document.createElement("span");

        score.textContent = total > 0

            ? `${accuracy}%`

            : "Not attempted";


        header.append(name, score);


        const progress = document.createElement("progress");

        progress.className = "subject-accuracy-bar";

        progress.max = 100;

        progress.value = accuracy;

        progress.setAttribute(

            "aria-label",

            `${subject.name} quiz accuracy`

        );


        const detail = document.createElement("small");

        detail.textContent =
            `${correct} of ${total} answers correct`;


        row.append(header, progress, detail);

        container.appendChild(row);

    });

}

// ==========================================
// 96. DIFFICULT FLASHCARD SUMMARY
// ==========================================

function renderDifficultFlashcards() {

    const container = document.getElementById(
        "difficult-flashcards"
    );

    container.replaceChildren();


    const difficultCards = flashcards.filter(

        card => card.difficult

    );


    if (difficultCards.length === 0) {

        const message = document.createElement("p");

        message.className = "history-empty";

        message.textContent =
            "No difficult flashcards marked yet.";

        container.appendChild(message);

        return;

    }


    difficultCards.forEach(card => {

        const item = document.createElement("article");

        item.className = "difficult-progress-card";


        const subject = subjects.find(

            item => item.id === card.subjectId

        );


        const name = document.createElement("small");

        name.textContent =
            subject?.name || "Unknown Subject";


        const question = document.createElement("h4");

        question.textContent = card.question;


        const answer = document.createElement("p");

        answer.textContent = card.answer;


        item.append(name, question, answer);

        container.appendChild(item);

    });

}

// ==========================================
// 97. UPDATE LEARNING ANALYTICS
// ==========================================

function updateLearningAnalytics() {

    const streaks = calculateStreaks();


    document.getElementById(
        "current-streak"
    ).textContent = `${streaks.current} days`;


    document.getElementById(
        "longest-streak"
    ).textContent = `${streaks.longest} days`;


    renderActivityChart(activeChartPeriod);

    renderSubjectAccuracy();

    renderDifficultFlashcards();
    renderAchievements();
}


// ==========================================
// 98. ACTIVITY CHART FILTERS
// ==========================================

const activityFilterButtons =
    document.querySelectorAll(
        ".chart-filters button"
    );


activityFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeChartPeriod = button.dataset.period;


        activityFilterButtons.forEach(item => {

            item.classList.toggle(
                "active",
                item === button
            );

        });


        renderActivityChart(activeChartPeriod);

    });

});


activityFilterButtons.forEach(button => {

    button.classList.toggle(

        "active",

        button.dataset.period === activeChartPeriod

    );

});


// ==========================================
// 99. INITIALIZE LEARNING ANALYTICS
// ==========================================



console.log("Recall learning analytics initialized!");

// ==========================================
// 100. ACHIEVEMENT DEFINITIONS
// ==========================================

const ACHIEVEMENT_DEFINITIONS = [

    {
        id: "first-step",
        name: "First Step",
        icon: "👣",
        description: "Study your first flashcard",
        target: 1,
        metric: "uniqueStudied"
    },

    {
        id: "bookworm",
        name: "Bookworm",
        icon: "📚",
        description: "Complete 50 flashcard reviews",
        target: 50,
        metric: "reviews"
    },

    {
        id: "on-fire",
        name: "On Fire",
        icon: "🔥",
        description: "Achieve a 5-day streak",
        target: 5,
        metric: "longestStreak"
    },

    {
        id: "perfectionist",
        name: "Perfectionist",
        icon: "🎯",
        description: "Score 100% in a graded quiz",
        target: 1,
        metric: "perfectQuizzes"
    },

    {
        id: "quiz-master",
        name: "Quiz Master",
        icon: "🏆",
        description: "Complete 10 quizzes",
        target: 10,
        metric: "completedQuizzes"
    },

    {
        id: "scholar",
        name: "Scholar",
        icon: "🎓",
        description: "Study 200 unique flashcards",
        target: 200,
        metric: "uniqueStudied"
    }

];

// ==========================================
// 101. ACHIEVEMENT METRICS
// ==========================================

function getAchievementMetrics() {

    const streaks = calculateStreaks();

    return {

        uniqueStudied: new Set(
            learningProgress.studiedCardIds
        ).size,

        reviews:
            learningProgress.studyActivity.length,

        longestStreak:
            streaks.longest,

        completedQuizzes:
            learningProgress.quizHistory.length,

        perfectQuizzes:
            learningProgress.quizHistory.filter(

                quiz =>

                    ["mcq", "typed"].includes(quiz.type)

                    && quiz.accuracy === 100

            ).length

    };

}


// ==========================================
// 102. CHECK ACHIEVEMENTS
// ==========================================

function checkAchievements(notify = true) {

    const metrics = getAchievementMetrics();

    const newlyUnlocked = [];


    ACHIEVEMENT_DEFINITIONS.forEach(achievement => {

        const alreadyUnlocked =
            learningProgress.achievements.some(

                item => item.id === achievement.id

            );


        if (

            !alreadyUnlocked &&

            metrics[achievement.metric] >=
                achievement.target

        ) {

            newlyUnlocked.push({

                id: achievement.id,

                unlockedAt: new Date().toISOString()

            });

        }

    });


    if (newlyUnlocked.length === 0) {

        renderAchievements();

        return;

    }


    const previousAchievements = [
        ...learningProgress.achievements
    ];


    learningProgress.achievements.push(
        ...newlyUnlocked
    );


    if (!saveData()) {

        learningProgress.achievements =
            previousAchievements;

        showToast(
            "Unable to save achievements.",
            "error"
        );

        renderAchievements();

        return;

    }


    if (notify) {

        newlyUnlocked.forEach(item => {

            const achievement =
                ACHIEVEMENT_DEFINITIONS.find(

                    definition =>
                        definition.id === item.id

                );

            showToast(

                `${achievement.icon} Achievement unlocked: ${achievement.name}!`

            );

        });

        launchCelebration();

    }


    renderAchievements();

}

// ==========================================
// 103. RENDER ACHIEVEMENTS
// ==========================================

function renderAchievements() {

    const container = document.getElementById(
        "achievements-grid"
    );

    container.replaceChildren();


    const metrics = getAchievementMetrics();


    ACHIEVEMENT_DEFINITIONS.forEach(achievement => {

        const unlocked =
            learningProgress.achievements.find(

                item => item.id === achievement.id

            );


        const current = unlocked

            ? achievement.target

            : Math.min(

                metrics[achievement.metric],

                achievement.target

            );


        const card = document.createElement("article");

        card.className = unlocked

            ? "achievement-card unlocked"

            : "achievement-card locked";


        const icon = document.createElement("div");

        icon.className = "achievement-icon";

        icon.textContent = achievement.icon;


        const name = document.createElement("h4");

        name.textContent = achievement.name;


        const description = document.createElement("p");

        description.textContent =
            achievement.description;


        const progress = document.createElement("progress");

        progress.className = "achievement-progress";

        progress.max = achievement.target;

        progress.value = current;

        progress.setAttribute(
            "aria-label",
            achievement.name + " progress"
        );


        const status = document.createElement("span");

        status.className = "achievement-status";

        status.textContent = unlocked

            ? "✓ Unlocked"

            : `${current} / ${achievement.target}`;


        card.append(

            icon,

            name,

            description,

            progress,

            status

        );


        if (unlocked) {

            const date = document.createElement("small");

            date.textContent =

                "Unlocked on " +

                new Date(
                    unlocked.unlockedAt
                ).toLocaleDateString();

            card.appendChild(date);

        }


        container.appendChild(card);

    });

}

// ==========================================
// 104. CELEBRATION ANIMATION
// ==========================================

function launchCelebration() {

    if (

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    ) {

        return;

    }


    const previous =
        document.querySelector(".celebration-container");

    if (previous) {
        previous.remove();
    }


    const container = document.createElement("div");

    container.className = "celebration-container";

    container.setAttribute("aria-hidden", "true");


    const colors = [

        "#B56F80",

        "#DDA5A8",

        "#9275F5",

        "#E9C16A",

        "#83C7AB",

        "#83B9DD"

    ];


    for (let i = 0; i < 60; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = `${Math.random() * 100}%`;

        piece.style.background =

            colors[i % colors.length];

        piece.style.animationDelay =

            `${Math.random() * 0.6}s`;

        piece.style.animationDuration =

            `${1.5 + Math.random() * 1.5}s`;

        container.appendChild(piece);

    }


    document.body.appendChild(container);


    setTimeout(() => {

        container.remove();

    }, 4000);

}
// ==========================================
// 105. INITIALIZE ACHIEVEMENTS
// ==========================================

checkAchievements(false);
updateLearningAnalytics();
console.log("Recall achievements initialized!");

// ==========================================
// 106. RESET LEARNING PROGRESS
// ==========================================

const resetProgressButton =
    document.getElementById("reset-progress");


function resetLearningProgress() {

    const confirmed = window.confirm(

        "Are you sure you want to reset your learning progress?\n\n" +

        "This will clear your study activity, quiz history, streaks and achievements.\n\n" +

        "Your flashcards, subjects and bookmarks will be preserved.\n\n" +

        "This action cannot be undone without a backup."

    );


    if (!confirmed) {

        return;

    }


    const previousProgress = learningProgress;


    learningProgress = {

        studiedCardIds: [],

        studyActivity: [],

        quizHistory: [],

        achievements: []

    };


    if (!saveData()) {

        learningProgress = previousProgress;

        showToast(
            "Unable to reset progress.",
            "error"
        );

        return;

    }


    quizActive = false;

    quizQuestions = [];

    quizResponses = [];

    quizScore = 0;

    currentQuizIndex = 0;

    quizAnswered = false;


    showQuizScreen("setup");

    updateStudyStatistics();

    updateQuizStatistics();

    updateLearningAnalytics();


    showToast(
        "Learning progress reset successfully!"
    );

}


// ==========================================
// 107. RESET PROGRESS EVENT LISTENER
// ==========================================

resetProgressButton.addEventListener(

    "click",

    resetLearningProgress

);


console.log("Recall progress reset initialized!");

// ==========================================
// 108. ACCOUNT-SPECIFIC LEARNING DATA
// ==========================================

function loadAccountData(userId) {

    DATA_STORAGE_KEY = `recall-data-v1-${userId}`;

    const accountData = loadData();

    subjects = accountData.subjects;

    flashcards = accountData.flashcards;

    learningProgress = accountData.progress;


    quizActive = false;

    quizQuestions = [];

    quizResponses = [];

    quizScore = 0;

    currentQuizIndex = 0;

    quizAnswered = false;


    showQuizScreen("setup");

    searchFlashcards.value = "";

    filterSubject.value = "all";

    filterStatus.value = "all";

    studySubject.value = "all";


    if (appDialog.open) {

        closeDialog();

    }


    refreshLearningViews();

    updateStudyStatistics();

    updateQuizStatistics();

    checkAchievements(false);

    updateLearningAnalytics();

    showPage("dashboard");


    console.log("Account learning data loaded.");

}


// ==========================================
// 109. CLEAR ACTIVE ACCOUNT DATA
// ==========================================

function clearAccountData() {

    DATA_STORAGE_KEY = "recall-data-v1";

    const emptyData = createDefaultData();

    subjects = emptyData.subjects;

    flashcards = emptyData.flashcards;

    learningProgress = emptyData.progress;


    quizActive = false;

    quizQuestions = [];

    quizResponses = [];

    quizScore = 0;

    currentQuizIndex = 0;

    quizAnswered = false;


    if (appDialog.open) {

        closeDialog();

    }


    showQuizScreen("setup");

    refreshLearningViews();

    updateStudyStatistics();

    updateQuizStatistics();

    updateLearningAnalytics();

    showPage("dashboard");

}


// ==========================================
// 110. EXPOSE ACCOUNT FUNCTIONS
// ==========================================

window.loadAccountData = loadAccountData;

window.clearAccountData = clearAccountData;
