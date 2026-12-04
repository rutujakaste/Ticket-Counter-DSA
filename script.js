/* ==========================================================================
   Ticket Counter – Answer to Sell
   Data Structures (Queue & Array), CRUD Operations, and Cinema Game Logic
   ========================================================================== */

/**
 * Queue Data Structure implemented using a standard JavaScript Array.
 * Follows FIFO (First In, First Out) principle:
 * - New customers enter at the rear via enqueue()
 * - Front customer leaves first via dequeue()
 */
class CustomerQueue {
  constructor() {
    this.items = [];
  }

  /**
   * Adds a new customer object to the rear of the queue.
   * @param {Object} customer - { id, name, anger }
   */
  enqueue(customer) {
    this.items.push(customer);
  }

  /**
   * Removes and returns the customer at the front of the queue.
   * @returns {Object|null} The removed front customer, or null if empty.
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }

  /**
   * Returns the customer at the front of the queue without removing them.
   * @returns {Object|null} The front customer, or null if empty.
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  /**
   * Returns the customer at the rear (end) of the queue.
   * @returns {Object|null} The rear customer, or null if empty.
   */
  rear() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * Returns a shallow copy of all customers currently in the queue.
   * @returns {Array<Object>}
   */
  displayQueue() {
    return [...this.items];
  }

  /**
   * Checks whether the queue has no customers.
   * @returns {boolean}
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Returns the number of customers in the queue.
   * @returns {number}
   */
  size() {
    return this.items.length;
  }

  /**
   * Updates the name of a customer at a given index (CRUD - Update).
   * @param {number} index
   * @param {string} newName
   * @returns {boolean}
   */
  updateAt(index, newName) {
    if (index < 0 || index >= this.items.length) {
      return false;
    }
    this.items[index].name = newName;
    return true;
  }

  /**
   * Deletes a customer at a given index using array splice (CRUD - Delete).
   * @param {number} index
   * @returns {Object|null}
   */
  deleteAt(index) {
    if (index < 0 || index >= this.items.length) {
      return null;
    }
    const removed = this.items.splice(index, 1);
    return removed[0];
  }

  /**
   * Empties all customers from the queue.
   */
  clear() {
    this.items = [];
  }
}

/**
 * Array Data Structure: DSA Question Bank (20 Multiple-Choice Questions)
 * Covers: Stack, Queue, Array, Linked List, Searching, Sorting,
 *         LIFO, FIFO, Enqueue, Dequeue, Push, and Pop.
 */
const questionBank = [
  {
    topic: "Queue & FIFO",
    question: "Which principle does a standard Queue data structure follow?",
    options: [
      "LIFO (Last In, First Out)",
      "FIFO (First In, First Out)",
      "Random Access Order",
      "Sorted Priority Order"
    ],
    answer: 1
  },
  {
    topic: "Stack & LIFO",
    question: "Which principle does a Stack data structure follow?",
    options: [
      "FIFO (First In, First Out)",
      "LILO (Last In, Last Out)",
      "LIFO (Last In, First Out)",
      "FILO (First In, Last Out) only for trees"
    ],
    answer: 2
  },
  {
    topic: "Enqueue",
    question: "In a Queue, what does the enqueue() operation do?",
    options: [
      "Removes an element from the front",
      "Returns the middle element",
      "Adds an element to the rear of the queue",
      "Sorts the elements in ascending order"
    ],
    answer: 2
  },
  {
    topic: "Dequeue",
    question: "In a Queue, what does the dequeue() operation do?",
    options: [
      "Inserts an element at the rear",
      "Removes an element from the front of the queue",
      "Doubles the size of the array",
      "Deletes the last element of a stack"
    ],
    answer: 1
  },
  {
    topic: "Push",
    question: "What is the purpose of the push() operation in a Stack?",
    options: [
      "Add an element to the top of the stack",
      "Remove an element from the bottom of the stack",
      "Search for an element in the stack",
      "Reverse all elements in the stack"
    ],
    answer: 0
  },
  {
    topic: "Pop",
    question: "What does the pop() operation do on a non-empty Stack?",
    options: [
      "Inserts a new item at index 0",
      "Views the bottom item without removing it",
      "Removes and returns the top element of the stack",
      "Sorts the stack elements"
    ],
    answer: 2
  },
  {
    topic: "Array",
    question: "How are elements of an Array stored in memory?",
    options: [
      "At random unrelated addresses",
      "In contiguous (adjacent) memory locations",
      "Only in tree nodes",
      "Only as key-value pairs"
    ],
    answer: 1
  },
  {
    topic: "Array",
    question: "What is the time complexity to access an element by index in an Array?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
    answer: 2
  },
  {
    topic: "Linked List",
    question: "What does each node in a Singly Linked List contain?",
    options: [
      "Only an index number",
      "Data and a pointer/reference to the next node",
      "Two stacks and a queue",
      "Only the head address"
    ],
    answer: 1
  },
  {
    topic: "Linked List",
    question: "Which is a major advantage of a Linked List over a static Array?",
    options: [
      "Direct O(1) index access",
      "Dynamic size with easier insertion and deletion without shifting",
      "No extra memory needed for pointers",
      "Built-in binary search support"
    ],
    answer: 1
  },
  {
    topic: "Searching",
    question: "Which searching algorithm requires the array to be sorted beforehand?",
    options: [
      "Linear Search",
      "Sequential Search",
      "Binary Search",
      "Random Search"
    ],
    answer: 2
  },
  {
    topic: "Searching",
    question: "What is the worst-case time complexity of Linear Search on an array of n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 2
  },
  {
    topic: "Sorting",
    question: "Which sorting algorithm repeatedly compares adjacent elements and swaps them if they are in the wrong order?",
    options: [
      "Bubble Sort",
      "Binary Search",
      "Hash Sort",
      "Linear Scan"
    ],
    answer: 0
  },
  {
    topic: "Sorting",
    question: "What is the average-case time complexity of Merge Sort?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(1)"],
    answer: 1
  },
  {
    topic: "Queue",
    question: "Which real-world scenario best models a Queue (FIFO)?",
    options: [
      "A pile of dinner plates",
      "Undo button history in an editor",
      "People waiting in line at a cinema ticket counter",
      "Browser back-button stack"
    ],
    answer: 2
  },
  {
    topic: "Stack",
    question: "Which real-world action is an example of a Stack (LIFO)?",
    options: [
      "Customers waiting at a ticket booth",
      "Print jobs queued in order",
      "Undo feature in a text editor",
      "Cars passing through a one-way toll lane"
    ],
    answer: 2
  },
  {
    topic: "FIFO",
    question: "If elements 10, 20, and 30 are enqueued in that order, which element is removed first by dequeue()?",
    options: ["30", "20", "10", "None of them"],
    answer: 2
  },
  {
    topic: "LIFO",
    question: "If A, B, and C are pushed onto a Stack in that order, which element is removed first by pop()?",
    options: ["A", "B", "C", "A and B together"],
    answer: 2
  },
  {
    topic: "Searching",
    question: "What is the time complexity of Binary Search on a sorted array of size n?",
    options: ["O(n^2)", "O(n)", "O(log n)", "O(1)"],
    answer: 2
  },
  {
    topic: "Sorting",
    question: "Which sorting algorithm divides the array around a pivot element?",
    options: ["Quick Sort", "Bubble Sort", "Selection Sort", "Counting Search"],
    answer: 0
  }
];

/* ==========================================================================
   Game State & Initial Setup
   ========================================================================== */
const INITIAL_CUSTOMERS = ["Aarav", "Priya", "Rohan", "Sneha", "Kabir"];
const MAX_LIVES = 3;
const POINTS_PER_TICKET = 10;
const ANGER_STEP = 50;

const customerQueue = new CustomerQueue();

let nextCustomerId = 1;
let lives = MAX_LIVES;
let score = 0;
let ticketsSold = 0;
let isQuestionActive = false;
let isGameEnded = false;
let currentQuestion = null;
let lastQuestionIndex = -1;

/* ==========================================================================
   DOM Element References
   ========================================================================== */
const livesDisplay = document.getElementById("livesDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const ticketsSoldDisplay = document.getElementById("ticketsSoldDisplay");
const queueSizeDisplay = document.getElementById("queueSizeDisplay");

const statusBanner = document.getElementById("statusBanner");
const statusMessage = document.getElementById("statusMessage");
const counterStateBadge = document.getElementById("counterStateBadge");

const currentCustomerAvatar = document.getElementById("currentCustomerAvatar");
const currentCustomerName = document.getElementById("currentCustomerName");
const currentCustomerHint = document.getElementById("currentCustomerHint");
const angerText = document.getElementById("angerText");
const angerFill = document.getElementById("angerFill");
const angerProgressTrack = document.getElementById("angerProgressTrack");

const questionPlaceholder = document.getElementById("questionPlaceholder");
const questionContent = document.getElementById("questionContent");
const questionTopic = document.getElementById("questionTopic");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const frontCustomerInfo = document.getElementById("frontCustomerInfo");
const rearCustomerInfo = document.getElementById("rearCustomerInfo");
const queueList = document.getElementById("queueList");

const customerNameInput = document.getElementById("customerNameInput");
const addCustomerBtn = document.getElementById("addCustomerBtn");
const serveBtn = document.getElementById("serveBtn");
const updateCustomerBtn = document.getElementById("updateCustomerBtn");
const deleteCustomerBtn = document.getElementById("deleteCustomerBtn");
const viewQueueBtn = document.getElementById("viewQueueBtn");
const restartBtn = document.getElementById("restartBtn");

// Modals
const viewQueueModal = document.getElementById("viewQueueModal");
const viewQueueSummary = document.getElementById("viewQueueSummary");
const viewQueueBody = document.getElementById("viewQueueBody");

const updateCustomerModal = document.getElementById("updateCustomerModal");
const updateCustomerSelect = document.getElementById("updateCustomerSelect");
const updateCustomerNewName = document.getElementById("updateCustomerNewName");
const confirmUpdateBtn = document.getElementById("confirmUpdateBtn");

const deleteCustomerModal = document.getElementById("deleteCustomerModal");
const deleteCustomerSelect = document.getElementById("deleteCustomerSelect");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const endGameModal = document.getElementById("endGameModal");
const endGameIcon = document.getElementById("endGameIcon");
const endGameTitle = document.getElementById("endGameTitle");
const endGameSubtitle = document.getElementById("endGameSubtitle");
const finalScoreValue = document.getElementById("finalScoreValue");
const finalTicketsValue = document.getElementById("finalTicketsValue");
const modalRestartBtn = document.getElementById("modalRestartBtn");

/* ==========================================================================
   Helper Functions
   ========================================================================== */

/**
 * Creates a standardized customer object for the queue.
 * @param {string} name
 * @returns {{id: number, name: string, anger: number}}
 */
function createCustomer(name) {
  return {
    id: nextCustomerId++,
    name: name.trim(),
    anger: 0
  };
}

/**
 * Updates the top status banner message and visual style.
 * @param {string} message
 * @param {"info"|"success"|"warning"|"danger"} type
 */
function setStatus(message, type = "info") {
  statusBanner.className = `status-banner status-${type}`;
  statusMessage.textContent = message;
}

/**
 * Selects a random DSA question from the questionBank array,
 * avoiding repeating the exact previous question when possible.
 * @returns {Object}
 */
function getRandomQuestion() {
  if (questionBank.length === 1) {
    return questionBank[0];
  }
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * questionBank.length);
  } while (randomIndex === lastQuestionIndex);

  lastQuestionIndex = randomIndex;
  return questionBank[randomIndex];
}

/**
 * Renders the remaining lives as hearts.
 */
function renderLives() {
  const fullHearts = "❤️".repeat(Math.max(0, lives));
  const lostHearts = "🖤".repeat(Math.max(0, MAX_LIVES - lives));
  livesDisplay.textContent = fullHearts + lostHearts;
}

/**
 * Updates the customer anger meter bar and mood label.
 * @param {number} anger - 0, 50, or 100
 */
function renderAngerMeter(anger) {
  angerFill.style.width = `${anger}%`;
  angerProgressTrack.setAttribute("aria-valuenow", String(anger));

  angerFill.classList.remove("anger-medium", "anger-high");
  let mood = "Calm 😊";
  if (anger >= 100) {
    angerFill.classList.add("anger-high");
    mood = "Furious! 🤬";
  } else if (anger >= 50) {
    angerFill.classList.add("anger-medium");
    mood = "Annoyed 😠";
  }

  angerText.textContent = `${anger}% (${mood})`;
}

/**
 * Updates all dashboard counters, queue list, front/rear pointers,
 * current customer spotlight, and button states.
 */
function renderUI() {
  // Top HUD stats
  renderLives();
  scoreDisplay.textContent = String(score);
  ticketsSoldDisplay.textContent = String(ticketsSold);
  queueSizeDisplay.textContent = String(customerQueue.size());

  // Front & Rear pointers
  const frontCustomer = customerQueue.peek();
  const rearCustomer = customerQueue.rear();
  frontCustomerInfo.textContent = frontCustomer ? frontCustomer.name : "Empty";
  rearCustomerInfo.textContent = rearCustomer ? rearCustomer.name : "Empty";

  // Visual Queue List (displayQueue)
  const customers = customerQueue.displayQueue();
  queueList.innerHTML = "";

  if (customers.length === 0) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "queue-empty-msg";
    emptyEl.textContent = "Queue is empty! Add a customer to join the line.";
    queueList.appendChild(emptyEl);
  } else {
    customers.forEach((customer, index) => {
      const card = document.createElement("div");
      card.className = "queue-item";
      if (index === 0) card.classList.add("is-front");
      if (index === customers.length - 1) card.classList.add("is-rear");

      const posSpan = document.createElement("span");
      posSpan.className = "queue-pos";
      posSpan.textContent = `#${index + 1}`;

      const nameSpan = document.createElement("span");
      nameSpan.className = "queue-name";
      nameSpan.textContent = customer.name;

      card.appendChild(posSpan);
      card.appendChild(nameSpan);

      if (index === 0) {
        const frontTag = document.createElement("span");
        frontTag.className = "queue-tag tag-front";
        frontTag.textContent = "Front";
        card.appendChild(frontTag);
      }

      if (index === customers.length - 1 && customers.length > 1) {
        const rearTag = document.createElement("span");
        rearTag.className = "queue-tag tag-rear";
        rearTag.textContent = "Rear";
        card.appendChild(rearTag);
      } else if (customers.length === 1) {
        const rearTag = document.createElement("span");
        rearTag.className = "queue-tag tag-rear";
        rearTag.textContent = "Rear";
        card.appendChild(rearTag);
      }

      queueList.appendChild(card);
    });
  }

  // Current Customer Spotlight & Counter State
  if (isQuestionActive && frontCustomer) {
    counterStateBadge.textContent = "Serving Customer";
    counterStateBadge.className = "badge badge-active";
    currentCustomerAvatar.textContent = frontCustomer.name.charAt(0).toUpperCase();
    currentCustomerName.textContent = frontCustomer.name;
    currentCustomerHint.textContent = "Answer correctly to sell a ticket and dequeue!";
    renderAngerMeter(frontCustomer.anger);
  } else if (frontCustomer) {
    counterStateBadge.textContent = "Counter Ready";
    counterStateBadge.className = "badge badge-idle";
    currentCustomerAvatar.textContent = frontCustomer.name.charAt(0).toUpperCase();
    currentCustomerName.textContent = `${frontCustomer.name} (Next in Line)`;
    currentCustomerHint.textContent = 'Click "Serve Next Customer" to ask a DSA question.';
    renderAngerMeter(frontCustomer.anger);
  } else {
    counterStateBadge.textContent = "Queue Empty";
    counterStateBadge.className = "badge badge-idle";
    currentCustomerAvatar.textContent = "?";
    currentCustomerName.textContent = "No customer at counter";
    currentCustomerHint.textContent = "Add a customer to the queue to start selling tickets.";
    renderAngerMeter(0);
  }

  // Prevent serving another customer while a question is active or game has ended
  serveBtn.disabled = isQuestionActive || isGameEnded || customerQueue.isEmpty();
  addCustomerBtn.disabled = isGameEnded;
  updateCustomerBtn.disabled = isGameEnded;
  deleteCustomerBtn.disabled = isGameEnded;
}

/**
 * Resets the question booth back to the waiting placeholder.
 */
function resetQuestionBooth() {
  isQuestionActive = false;
  currentQuestion = null;
  questionContent.classList.add("hidden");
  questionPlaceholder.classList.remove("hidden");
  optionsContainer.innerHTML = "";
}

/**
 * Renders the active random DSA question and 4 clickable options.
 */
function renderQuestion() {
  if (!currentQuestion) return;

  questionPlaceholder.classList.add("hidden");
  questionContent.classList.remove("hidden");

  questionTopic.textContent = currentQuestion.topic;
  questionText.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  const optionLetters = ["A", "B", "C", "D"];

  currentQuestion.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = optionLetters[index];

    const textSpan = document.createElement("span");
    textSpan.textContent = optionText;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    btn.addEventListener("click", () => handleAnswerSelection(index, btn));
    optionsContainer.appendChild(btn);
  });
}

/* ==========================================================================
   Core Game Flow Functions
   ========================================================================== */

/**
 * Serves the first customer in the FIFO queue using peek()
 * and displays a random DSA question.
 */
function serveNextCustomer() {
  if (isGameEnded) {
    setStatus("Game has ended! Click Restart Game to play again.", "warning");
    return;
  }

  // Prevent serving another customer while a question is active
  if (isQuestionActive) {
    setStatus("Finish the active question for the current customer first!", "warning");
    return;
  }

  // Handle empty queue condition
  if (customerQueue.isEmpty()) {
    setStatus("Queue is empty! Add a customer before serving.", "warning");
    renderUI();
    return;
  }

  const frontCustomer = customerQueue.peek();
  currentQuestion = getRandomQuestion();
  isQuestionActive = true;

  renderQuestion();
  renderUI();
  setStatus(`Now serving ${frontCustomer.name} (peek). Answer the DSA question to sell a ticket!`, "info");
}

/**
 * Evaluates the player's selected answer for the current customer.
 * @param {number} selectedIndex
 * @param {HTMLButtonElement} buttonEl
 */
function handleAnswerSelection(selectedIndex, buttonEl) {
  if (!isQuestionActive || isGameEnded || !currentQuestion) return;

  const frontCustomer = customerQueue.peek();
  if (!frontCustomer) return;

  if (selectedIndex === currentQuestion.answer) {
    // Correct answer: +10 score, +1 ticket sold, dequeue customer
    score += POINTS_PER_TICKET;
    ticketsSold += 1;
    const servedCustomer = customerQueue.dequeue();

    resetQuestionBooth();
    renderUI();
    setStatus(
      `✅ Correct! ${servedCustomer.name} bought a movie ticket (+${POINTS_PER_TICKET} pts) and left via dequeue().`,
      "success"
    );

    // Win condition: all customers in the queue have been successfully served
    if (customerQueue.isEmpty()) {
      endGame(true);
    }
  } else {
    // Wrong answer: increase anger by 50%
    frontCustomer.anger = Math.min(100, frontCustomer.anger + ANGER_STEP);
    buttonEl.classList.add("option-wrong");
    buttonEl.disabled = true;

    if (frontCustomer.anger >= 100) {
      // Anger reached 100%: customer leaves queue and player loses 1 life
      const angryCustomer = customerQueue.dequeue();
      lives = Math.max(0, lives - 1);

      resetQuestionBooth();
      renderUI();
      setStatus(
        `😡 ${angryCustomer.name}'s anger hit 100%! They stormed out (dequeue) and you lost 1 life.`,
        "danger"
      );

      if (lives <= 0) {
        endGame(false);
      } else if (customerQueue.isEmpty()) {
        setStatus(
          `😡 ${angryCustomer.name} left angry! Queue is now empty—add a customer or restart.`,
          "warning"
        );
      }
    } else {
      // Anger is 50%: allow customer to try again
      renderUI();
      setStatus(
        `❌ Wrong answer! ${frontCustomer.name}'s anger increased to ${frontCustomer.anger}%. Try again!`,
        "warning"
      );
    }
  }
}

/**
 * Triggers the end-of-game screen for either Win or Game Over.
 * @param {boolean} isWin
 */
function endGame(isWin) {
  isGameEnded = true;
  isQuestionActive = false;
  renderUI();

  finalScoreValue.textContent = String(score);
  finalTicketsValue.textContent = String(ticketsSold);

  if (isWin) {
    endGameIcon.textContent = "🏆";
    endGameTitle.textContent = "YOU WIN!";
    endGameTitle.className = "end-game-title win";
    endGameSubtitle.textContent = "Every customer in the queue got their movie ticket!";
  } else {
    endGameIcon.textContent = "💔";
    endGameTitle.textContent = "GAME OVER!";
    endGameTitle.className = "end-game-title lose";
    endGameSubtitle.textContent = "You lost all 3 lives! Better luck next showtime.";
  }

  openModal(endGameModal);
}

/**
 * Resets the entire game to its starting state.
 */
function restartGame() {
  closeAllModals();
  customerQueue.clear();
  nextCustomerId = 1;

  INITIAL_CUSTOMERS.forEach((name) => {
    customerQueue.enqueue(createCustomer(name));
  });

  lives = MAX_LIVES;
  score = 0;
  ticketsSold = 0;
  isGameEnded = false;
  lastQuestionIndex = -1;

  resetQuestionBooth();
  renderUI();
  setStatus('Game restarted! Click "Serve Next Customer" to start selling tickets.', "info");
}

/* ==========================================================================
   CRUD Operations (Create, Read, Update, Delete)
   ========================================================================== */

/**
 * CREATE: Adds a new customer to the rear of the queue using enqueue().
 */
function addCustomer() {
  if (isGameEnded) return;

  const rawName = customerNameInput.value.trim();
  if (!rawName) {
    setStatus("Please enter a customer name before clicking Add Customer.", "warning");
    customerNameInput.focus();
    return;
  }

  const newCustomer = createCustomer(rawName);
  customerQueue.enqueue(newCustomer);
  customerNameInput.value = "";

  renderUI();
  setStatus(`🎟️ Added "${newCustomer.name}" to the rear of the queue (enqueue).`, "success");
}

/**
 * READ: Opens the View Queue modal showing all customers via displayQueue().
 */
function openViewQueueModal() {
  const customers = customerQueue.displayQueue();
  const front = customerQueue.peek();
  const rear = customerQueue.rear();

  viewQueueSummary.textContent = `Queue Size: ${customers.length} | Front (peek): ${
    front ? front.name : "None"
  } | Rear: ${rear ? rear.name : "None"}`;

  viewQueueBody.innerHTML = "";

  if (customers.length === 0) {
    const emptyNote = document.createElement("p");
    emptyNote.className = "queue-empty-msg";
    emptyNote.textContent = "The customer queue is currently empty.";
    viewQueueBody.appendChild(emptyNote);
  } else {
    const table = document.createElement("table");
    table.className = "queue-table";

    const thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>Pos</th><th>Name</th><th>Anger</th><th>Role</th></tr>";
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    customers.forEach((customer, index) => {
      const tr = document.createElement("tr");

      const tdPos = document.createElement("td");
      tdPos.textContent = `#${index + 1}`;

      const tdName = document.createElement("td");
      tdName.textContent = customer.name;

      const tdAnger = document.createElement("td");
      tdAnger.textContent = `${customer.anger}%`;

      const tdRole = document.createElement("td");
      if (index === 0 && customers.length === 1) {
        tdRole.textContent = "Front & Rear";
      } else if (index === 0) {
        tdRole.textContent = "Front (Next)";
      } else if (index === customers.length - 1) {
        tdRole.textContent = "Rear";
      } else {
        tdRole.textContent = "Waiting";
      }

      tr.appendChild(tdPos);
      tr.appendChild(tdName);
      tr.appendChild(tdAnger);
      tr.appendChild(tdRole);
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    viewQueueBody.appendChild(table);
  }

  openModal(viewQueueModal);
  setStatus("Viewing all customers in the queue (displayQueue).", "info");
}

/**
 * UPDATE: Opens the Update Customer modal to rename any customer in the queue.
 */
function openUpdateCustomerModal() {
  if (isGameEnded) return;

  const customers = customerQueue.displayQueue();
  if (customers.length === 0) {
    setStatus("Cannot update: the customer queue is empty!", "warning");
    return;
  }

  updateCustomerSelect.innerHTML = "";
  customers.forEach((customer, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `#${index + 1} - ${customer.name}`;
    updateCustomerSelect.appendChild(option);
  });

  updateCustomerNewName.value = customers[0].name;
  openModal(updateCustomerModal);
  updateCustomerNewName.focus();
}

/**
 * Confirms and applies the customer name update.
 */
function confirmUpdateCustomer() {
  const index = Number(updateCustomerSelect.value);
  const newName = updateCustomerNewName.value.trim();

  if (!newName) {
    setStatus("Updated customer name cannot be empty.", "warning");
    updateCustomerNewName.focus();
    return;
  }

  const customers = customerQueue.displayQueue();
  const oldName = customers[index] ? customers[index].name : "";

  if (customerQueue.updateAt(index, newName)) {
    closeModal(updateCustomerModal);
    renderUI();
    setStatus(`✏️ Updated customer "${oldName}" to "${newName}".`, "success");
  }
}

/**
 * DELETE: Opens the Delete Customer modal to remove a customer from the queue.
 */
function openDeleteCustomerModal() {
  if (isGameEnded) return;

  const customers = customerQueue.displayQueue();
  if (customers.length === 0) {
    setStatus("Cannot delete: the customer queue is empty!", "warning");
    return;
  }

  deleteCustomerSelect.innerHTML = "";
  customers.forEach((customer, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `#${index + 1} - ${customer.name}${index === 0 ? " (Front)" : ""}`;
    deleteCustomerSelect.appendChild(option);
  });

  openModal(deleteCustomerModal);
}

/**
 * Confirms and removes the selected customer from the queue.
 */
function confirmDeleteCustomer() {
  const index = Number(deleteCustomerSelect.value);
  const removed = customerQueue.deleteAt(index);

  if (removed) {
    // If the front customer being actively served was deleted, reset the active question
    if (index === 0 && isQuestionActive) {
      resetQuestionBooth();
    }
    closeModal(deleteCustomerModal);
    renderUI();
    setStatus(`🗑️ Removed "${removed.name}" from the queue.`, "info");
  }
}

/* ==========================================================================
   Modal Utilities & Event Listeners
   ========================================================================== */

function openModal(modalEl) {
  modalEl.classList.remove("hidden");
}

function closeModal(modalEl) {
  modalEl.classList.add("hidden");
}

function closeAllModals() {
  [viewQueueModal, updateCustomerModal, deleteCustomerModal, endGameModal].forEach(closeModal);
}

// Button Event Listeners
addCustomerBtn.addEventListener("click", addCustomer);
customerNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addCustomer();
  }
});

serveBtn.addEventListener("click", serveNextCustomer);
viewQueueBtn.addEventListener("click", openViewQueueModal);
updateCustomerBtn.addEventListener("click", openUpdateCustomerModal);
deleteCustomerBtn.addEventListener("click", openDeleteCustomerModal);
restartBtn.addEventListener("click", restartGame);
modalRestartBtn.addEventListener("click", restartGame);

confirmUpdateBtn.addEventListener("click", confirmUpdateCustomer);
updateCustomerSelect.addEventListener("change", () => {
  const customers = customerQueue.displayQueue();
  const idx = Number(updateCustomerSelect.value);
  if (customers[idx]) {
    updateCustomerNewName.value = customers[idx].name;
  }
});
updateCustomerNewName.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    confirmUpdateCustomer();
  }
});

confirmDeleteBtn.addEventListener("click", confirmDeleteCustomer);

// Close modal buttons & backdrop click
document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-close-modal");
    const modal = document.getElementById(targetId);
    if (modal) closeModal(modal);
  });
});

[viewQueueModal, updateCustomerModal, deleteCustomerModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

// Initialize the game when the page loads
restartGame();

