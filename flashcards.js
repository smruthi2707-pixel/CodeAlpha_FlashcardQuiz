
// ==========================================
// RECALL - DEFAULT FLASHCARD DATASET
// 8 Subjects | 200 Flashcards
// ==========================================


// ==========================================
// 1. DEFAULT SUBJECTS
// ==========================================

const DEFAULT_SUBJECTS = [
    {
        id: "html-css",
        name: "HTML & CSS",
        icon: "</>",
        color: "#DDA5A8"
    },
    {
        id: "javascript",
        name: "JavaScript",
        icon: "JS",
        color: "#E9C16A"
    },
    {
        id: "python",
        name: "Python",
        icon: "Py",
        color: "#83B9DD"
    },
    {
        id: "sql-dbms",
        name: "SQL & DBMS",
        icon: "DB",
        color: "#83C7AB"
    },
    {
        id: "ai-ml",
        name: "AI & Machine Learning",
        icon: "AI",
        color: "#BCA9FF"
    },
    {
        id: "networks",
        name: "Computer Networks",
        icon: "NW",
        color: "#80C8CF"
    },
    {
        id: "operating-systems",
        name: "Operating Systems",
        icon: "OS",
        color: "#A6A8DF"
    },
    {
        id: "aptitude",
        name: "Aptitude",
        icon: "∑",
        color: "#E6AC83"
    }
];


// ==========================================
// 2. QUESTION AND ANSWER DATA
// ==========================================

const DEFAULT_QUESTION_BANK = {

    // --------------------------------------
    // HTML & CSS - 25 Flashcards
    // --------------------------------------

    "html-css": [

        ["What does HTML stand for?",
         "HyperText Markup Language"],

        ["What does CSS stand for?",
         "Cascading Style Sheets"],

        ["What is the purpose of HTML?",
         "To define the structure and content of a web page."],

        ["What is semantic HTML?",
         "HTML that uses elements describing the meaning of content."],

        ["Which element defines the largest default heading?",
         "<h1>"],

        ["Which attribute specifies a hyperlink destination?",
         "href"],

        ["Which attribute specifies an image source?",
         "src"],

        ["What is the purpose of alt text?",
         "To provide a text alternative for an image."],

        ["Which element creates an unordered list?",
         "<ul>"],

        ["Which element groups form controls with a caption?",
         "<fieldset>"],

        ["What is the CSS box model?",
         "Content, padding, border and margin."],

        ["What does padding control?",
         "Space between content and border."],

        ["What does margin control?",
         "Space outside an element's border."],

        ["Which selector targets an ID?",
         "The # selector."],

        ["Which selector targets a class?",
         "The . selector."],

        ["What does display: flex enable?",
         "A one-dimensional flexible layout."],

        ["What does CSS Grid enable?",
         "A two-dimensional layout of rows and columns."],

        ["What does justify-content control in flexbox?",
         "Alignment along the main axis."],

        ["What does align-items control in flexbox?",
         "Alignment along the cross axis."],

        ["What is a media query?",
         "A conditional CSS rule based on media features."],

        ["What does rem measure?",
         "A length relative to the root element's font size."],

        ["What does position: fixed do?",
         "Positions an element relative to the viewport in typical layouts."],

        ["What does box-sizing: border-box include in width?",
         "Content, padding and border."],

        ["What is a CSS pseudo-class?",
         "A selector for an element's state or condition."],

        ["What does z-index control?",
         "Stacking order within a stacking context."]

    ],


    // --------------------------------------
    // JavaScript - 25 Flashcards
    // --------------------------------------

    "javascript": [

        ["What is JavaScript?",
         "A programming language used to add behavior to web pages."],

        ["Which keyword declares a block-scoped reassignable variable?",
         "let"],

        ["Which keyword declares a block-scoped non-reassignable binding?",
         "const"],

        ["What does === compare?",
         "Strict equality without type coercion."],

        ["What is an array?",
         "An ordered collection of values."],

        ["What is an object?",
         "A collection of properties keyed by names or symbols."],

        ["What does typeof return?",
         "A string indicating the operand's type."],

        ["What is the DOM?",
         "Document Object Model"],

        ["Which method selects an element by its ID?",
         "document.getElementById()"],

        ["Which method selects the first matching CSS selector?",
         "document.querySelector()"],

        ["Which method registers an event listener?",
         "addEventListener()"],

        ["What does Array.map() return?",
         "A new array containing transformed elements."],

        ["What does Array.filter() return?",
         "A new array containing elements that pass a test."],

        ["What does Array.reduce() do?",
         "Combines array elements into an accumulated result."],

        ["What is a callback?",
         "A function passed to other code to be invoked later or during an operation."],

        ["What is a closure?",
         "A function together with access to its lexical environment."],

        ["What is a Promise?",
         "An object representing the eventual outcome of an asynchronous operation."],

        ["What does await do?",
         "Waits for a promise to settle within an async context."],

        ["What does JSON.stringify() do?",
         "Converts a supported JavaScript value into JSON text."],

        ["What does JSON.parse() do?",
         "Parses JSON text into a JavaScript value."],

        ["What is localStorage?",
         "Browser storage for persistent string key-value pairs."],

        ["What does preventDefault() do?",
         "Prevents an event's default action when cancelable."],

        ["What is event bubbling?",
         "Propagation of an event from its target toward ancestors."],

        ["What is NaN?",
         "A numeric value representing Not-a-Number."],

        ["What does the spread syntax do with an array?",
         "Expands its iterable elements into another expression."]

    ],


    // --------------------------------------
    // Python - 25 Flashcards
    // --------------------------------------

    "python": [

        ["Which keyword defines a function?",
         "def"],

        ["Which keyword defines a class?",
         "class"],

        ["What is a Python list?",
         "An ordered mutable sequence."],

        ["What is a tuple?",
         "An ordered immutable sequence."],

        ["What is a dictionary?",
         "A mapping of hashable keys to values."],

        ["What is a set?",
         "An unordered collection of distinct hashable elements."],

        ["What does len() return?",
         "The number of items in an object."],

        ["What does range() represent?",
         "An immutable sequence of integers."],

        ["What is indentation used for?",
         "Defining blocks of code."],

        ["Which keyword handles an exception?",
         "except"],

        ["Which keyword raises an exception?",
         "raise"],

        ["What is a lambda expression?",
         "An expression creating an anonymous function."],

        ["What is a list comprehension?",
         "A concise expression for constructing a list from an iterable."],

        ["What does None represent?",
         "The absence of a value."],

        ["What does == test?",
         "Value equality."],

        ["What does is test?",
         "Object identity."],

        ["What is a module?",
         "A unit of Python code that can be imported."],

        ["What is pip?",
         "A Python package installer."],

        ["What is a virtual environment?",
         "An isolated Python environment for project dependencies."],

        ["What is inheritance?",
         "Creating a class based on another class."],

        ["What is polymorphism?",
         "Using a common interface with different implementations."],

        ["What is self in an instance method?",
         "The conventional name for the instance argument."],

        ["What does yield do?",
         "Produces a generator value and suspends execution."],

        ["What is slicing?",
         "Selecting a subsequence using start, stop and step indices."],

        ["What does with help manage?",
         "Resources through a context manager."]

    ],


    // --------------------------------------
    // SQL & DBMS - 25 Flashcards
    // --------------------------------------

    "sql-dbms": [

        ["What does SQL stand for?",
         "Structured Query Language"],

        ["What does DBMS stand for?",
         "Database Management System"],

        ["What is a primary key?",
         "A column or set of columns uniquely identifying a row and disallowing NULL."],

        ["What is a foreign key?",
         "A constraint referencing a key in another or the same table."],

        ["Which SQL command retrieves rows?",
         "SELECT"],

        ["Which SQL command adds rows?",
         "INSERT"],

        ["Which SQL command modifies existing rows?",
         "UPDATE"],

        ["Which SQL command removes selected rows?",
         "DELETE"],

        ["Which clause filters individual rows?",
         "WHERE"],

        ["Which clause sorts query results?",
         "ORDER BY"],

        ["Which clause groups rows for aggregation?",
         "GROUP BY"],

        ["Which clause filters groups?",
         "HAVING"],

        ["What does COUNT(*) return?",
         "The number of rows."],

        ["What does INNER JOIN return?",
         "Rows satisfying the join condition in both inputs."],

        ["What does LEFT JOIN preserve?",
         "All rows from the left input, with NULLs for unmatched right columns."],

        ["What is database normalization?",
         "Organizing relations to reduce redundancy and update anomalies."],

        ["What does ACID stand for?",
         "Atomicity, Consistency, Isolation, Durability"],

        ["What is a transaction?",
         "A logical unit of database work."],

        ["What does COMMIT do?",
         "Makes transaction changes permanent under normal durability guarantees."],

        ["What does ROLLBACK do?",
         "Undoes uncommitted transaction changes."],

        ["What is an index?",
         "A data structure that can speed up data retrieval."],

        ["What does NULL represent?",
         "A missing or unknown value."],

        ["What is a view?",
         "A named query presented as a virtual table."],

        ["What is a subquery?",
         "A query nested inside another SQL statement."],

        ["What does DISTINCT do?",
         "Removes duplicate result rows."]

    ],


    // --------------------------------------
    // AI & Machine Learning - 25 Flashcards
    // --------------------------------------

    "ai-ml": [

        ["What does AI stand for?",
         "Artificial Intelligence"],

        ["What is machine learning?",
         "Learning patterns from data to make predictions or decisions."],

        ["What is supervised learning?",
         "Learning from labeled examples."],

        ["What is unsupervised learning?",
         "Finding patterns in data without target labels."],

        ["What is reinforcement learning?",
         "Learning behavior through interaction and rewards."],

        ["What is classification?",
         "Predicting discrete class labels."],

        ["What is regression?",
         "Predicting numerical target values."],

        ["What is clustering?",
         "Grouping similar data points."],

        ["What is a feature?",
         "An input variable used by a model."],

        ["What is a label?",
         "A target value associated with a training example."],

        ["What is overfitting?",
         "Learning training-specific patterns that generalize poorly."],

        ["What is underfitting?",
         "Failing to capture important patterns in the data."],

        ["What is a test set used for?",
         "Evaluating generalization on held-out data."],

        ["What is cross-validation?",
         "Evaluating a model across multiple training and validation splits."],

        ["What is accuracy in classification?",
         "The fraction of predictions that are correct."],

        ["What is precision?",
         "True positives divided by predicted positives."],

        ["What is recall?",
         "True positives divided by actual positives."],

        ["What is F1 score?",
         "The harmonic mean of precision and recall."],

        ["What is a confusion matrix?",
         "A table comparing actual and predicted classes."],

        ["What is gradient descent?",
         "An optimization method that updates parameters against the gradient."],

        ["What is a neural network?",
         "A model composed of connected computational units."],

        ["What is an epoch?",
         "One complete pass through the training dataset."],

        ["What is a learning rate?",
         "A parameter controlling the size of optimization updates."],

        ["What does NLP stand for?",
         "Natural Language Processing"],

        ["What is data leakage?",
         "Using information during training that would not be available at prediction time."]

    ],


    // --------------------------------------
    // Computer Networks - 25 Flashcards
    // --------------------------------------

    "networks": [

        ["What does LAN stand for?",
         "Local Area Network"],

        ["What does WAN stand for?",
         "Wide Area Network"],

        ["What does IP stand for?",
         "Internet Protocol"],

        ["What does DNS stand for?",
         "Domain Name System"],

        ["What does DNS do?",
         "Resolves domain names to records such as IP addresses."],

        ["What does HTTP stand for?",
         "Hypertext Transfer Protocol"],

        ["What does HTTPS use to protect HTTP traffic?",
         "TLS"],

        ["What does TCP stand for?",
         "Transmission Control Protocol"],

        ["What does UDP stand for?",
         "User Datagram Protocol"],

        ["Which transport protocol provides reliable ordered byte streams?",
         "TCP"],

        ["Which transport protocol sends datagrams without delivery guarantees?",
         "UDP"],

        ["What is a router?",
         "A device that forwards packets between networks."],

        ["What is a network switch?",
         "A device that forwards frames within a local network."],

        ["What is a MAC address?",
         "A link-layer network interface identifier."],

        ["How many bits are in an IPv4 address?",
         "32"],

        ["How many bits are in an IPv6 address?",
         "128"],

        ["What does DHCP stand for?",
         "Dynamic Host Configuration Protocol"],

        ["What is a subnet mask used for?",
         "Identifying the network portion of an IPv4 address."],

        ["What is bandwidth?",
         "The data transfer capacity of a communication link."],

        ["What is latency?",
         "The delay in communication."],

        ["How many layers are in the OSI model?",
         "7"],

        ["Which OSI layer handles routing?",
         "Network layer"],

        ["Which OSI layer handles frames?",
         "Data link layer"],

        ["What is a firewall?",
         "A system that filters network traffic according to rules."],

        ["What is a port number?",
         "A transport-layer identifier for a communication endpoint."]

    ],


    // --------------------------------------
    // Operating Systems - 25 Flashcards
    // --------------------------------------

    "operating-systems": [

        ["What is an operating system?",
         "Software that manages hardware resources and provides services to programs."],

        ["What is a process?",
         "An instance of a program in execution."],

        ["What is a thread?",
         "A unit of execution within a process."],

        ["What is multitasking?",
         "Managing execution of multiple tasks concurrently."],

        ["What is a kernel?",
         "The core of an operating system."],

        ["What is a system call?",
         "A controlled interface for requesting kernel services."],

        ["What is CPU scheduling?",
         "Selecting which ready task runs on the CPU."],

        ["What does FCFS stand for?",
         "First Come First Served"],

        ["What is round-robin scheduling?",
         "Scheduling tasks in rotation using time slices."],

        ["What is a context switch?",
         "Saving one execution context and restoring another."],

        ["What is a deadlock?",
         "A situation where tasks wait indefinitely for resources held by one another."],

        ["What is starvation?",
         "Indefinite postponement of a task's access to resources."],

        ["What is a semaphore?",
         "A synchronization primitive using a counter."],

        ["What is a mutex?",
         "A synchronization primitive providing mutual exclusion."],

        ["What is a race condition?",
         "Behavior that depends on uncontrolled timing of concurrent operations."],

        ["What is virtual memory?",
         "An abstraction providing virtual address spaces mapped to physical resources."],

        ["What is paging?",
         "Managing memory in fixed-size pages and frames."],

        ["What is a page fault?",
         "An exception caused by an unavailable or invalid page mapping."],

        ["What is thrashing?",
         "Excessive paging that severely reduces useful execution."],

        ["What is a file system?",
         "A method of organizing and accessing stored files."],

        ["What is fragmentation?",
         "Memory or storage being divided into inefficiently usable pieces."],

        ["What is a device driver?",
         "Software that enables an operating system to control a device."],

        ["What is a shell?",
         "An interface for interacting with operating system services."],

        ["What is IPC?",
         "Interprocess Communication"],

        ["What is a critical section?",
         "Code that accesses shared resources requiring coordinated access."]

    ],


    // --------------------------------------
    // Aptitude - 25 Flashcards
    // --------------------------------------

    "aptitude": [

        ["What is 20% of 150?",
         "30"],

        ["What is 15% of 200?",
         "30"],

        ["What is the average of 10, 20 and 30?",
         "20"],

        ["What is the ratio 12:18 in simplest form?",
         "2:3"],

        ["What is the LCM of 6 and 8?",
         "24"],

        ["What is the HCF of 18 and 24?",
         "6"],

        ["What is the square root of 144?",
         "12"],

        ["What is 7 squared?",
         "49"],

        ["What is 2 to the power of 5?",
         "32"],

        ["What is 3/4 expressed as a percentage?",
         "75%"],

        ["What is 0.25 expressed as a fraction in simplest form?",
         "1/4"],

        ["What is the next number in 2, 4, 8, 16?",
         "32"],

        ["What is the next number in 3, 6, 9, 12?",
         "15"],

        ["What is the next number in 1, 4, 9, 16?",
         "25"],

        ["What is the profit if cost is 100 and selling price is 125?",
         "25"],

        ["What is the profit percentage if cost is 100 and profit is 25?",
         "25%"],

        ["What is the selling price after a 10% discount on 500?",
         "450"],

        ["What is simple interest on 1000 at 5% annually for 2 years?",
         "100"],

        ["How far does a vehicle travel at 60 km/h for 2 hours?",
         "120 km"],

        ["How long does it take to travel 150 km at 50 km/h?",
         "3 hours"],

        ["What is the speed for 100 km covered in 2 hours?",
         "50 km/h"],

        ["What is the probability of heads on a fair coin toss?",
         "1/2"],

        ["What is the probability of rolling a six on a fair six-sided die?",
         "1/6"],

        ["What is the sum of interior angles of a triangle?",
         "180 degrees"],

        ["What is the area of a rectangle of length 8 and width 5?",
         "40 square units"]

    ]

};


// ==========================================
// 3. GENERATE FLASHCARD OBJECTS
// ==========================================

const DEFAULT_FLASHCARDS = DEFAULT_SUBJECTS.flatMap(
    subject => {

        return DEFAULT_QUESTION_BANK[subject.id].map(
            ([question, answer], index) => ({

                id: `${subject.id}-${String(index + 1).padStart(3, "0")}`,

                subjectId: subject.id,

                question: question,

                answer: answer,

                acceptedAnswers: [answer],

                bookmarked: false,

                difficult: false

            })
        );

    }
);


// ==========================================
// 4. DATASET VERIFICATION
// ==========================================

console.log("Recall default dataset loaded!");

console.log(
    "Default subjects:",
    DEFAULT_SUBJECTS.length
);

console.log(
    "Default flashcards:",
    DEFAULT_FLASHCARDS.length
);

DEFAULT_SUBJECTS.forEach(subject => {

    const count = DEFAULT_FLASHCARDS.filter(
        card => card.subjectId === subject.id
    ).length;

    console.log(`${subject.name}: ${count} flashcards`);

});
