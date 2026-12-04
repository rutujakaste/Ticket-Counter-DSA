# Ticket Counter – Answer to Sell

An interactive, cinema-themed Data Structures & Algorithms (DSA) educational game built with pure **HTML**, **CSS**, and **JavaScript**. Players manage a cinema ticket counter where customers wait in a **FIFO Queue** and answer DSA multiple-choice questions stored in an **Array** to purchase movie tickets.

---

## 1. Game Introduction
**Ticket Counter – Answer to Sell** turns core Data Structures concepts into an engaging real-world simulation. Customers arrive at a cinema ticket booth and stand in a queue. The counter serves the first customer in line (`peek()`). To buy a ticket, the customer must answer a random DSA multiple-choice question. Correct answers earn points and sell tickets (`dequeue()`), while wrong answers raise the customer's anger meter—threatening the player's 3 lives!

---

## 2. Problem Statement
Many beginners struggle to connect abstract data structure operations—such as **FIFO queues**, **`enqueue()`**, **`dequeue()`**, **`peek()`**, and **array-based storage**—with real-world applications and interactive CRUD workflows. Static textbook diagrams rarely demonstrate how queue state changes dynamically during insertions, deletions, updates, and error handling (such as empty queue conditions).

---

## 3. Objectives
- Demonstrate the **Queue (FIFO)** data structure using real JavaScript array methods (`push`, `shift`, `splice`, `.length`).
- Use a JavaScript **Array** to store and randomly sample a bank of 20 DSA multiple-choice questions.
- Implement full **CRUD (Create, Read, Update, Delete)** operations on customers in the queue.
- Provide visual feedback for queue pointers (**Front** and **Rear**), queue size, customer anger meter, lives, and score.
- Reinforce foundational DSA concepts (Stack, Queue, Array, Linked List, Searching, Sorting, LIFO, FIFO, Enqueue, Dequeue, Push, Pop) through gameplay.

---

## 4. Technologies Used
- **HTML5** (`index.html`) – Semantic page structure, accessible modals, and game layout.
- **CSS3** (`style.css`) – Cinema marquee theme, responsive Grid/Flexbox layout for desktop and mobile, and animated anger progress meter.
- **Vanilla JavaScript (ES6)** (`script.js`) – `CustomerQueue` class, `questionBank` array, CRUD handlers, DOM rendering, and game state management.

> No React, backend server, database, or external frameworks are used.

---

## 5. Queue Implementation (FIFO)
The queue is implemented in `script.js` inside the `CustomerQueue` class using a JavaScript array (`this.items = []`) following **First In, First Out (FIFO)** order:

| Method | Array Operation | Purpose |
| :--- | :--- | :--- |
| `enqueue(customer)` | `this.items.push(customer)` | Adds a new customer to the **rear** of the queue. |
| `dequeue()` | `this.items.shift()` | Removes and returns the customer at the **front** of the queue. |
| `peek()` | `this.items[0]` | Displays the **front** customer without removing them. |
| `rear()` | `this.items[this.items.length - 1]` | Displays the **rear** (last) customer in the queue. |
| `displayQueue()` | `[...this.items]` | Returns all customers currently waiting in the queue. |
| `size()` / `isEmpty()` | `this.items.length` | Tracks queue length and handles empty queue checks. |

---

## 6. Array Implementation (Question Bank)
The DSA question bank is stored in a JavaScript array named `questionBank` containing **20 multiple-choice questions** covering:
- **Stack** & **LIFO** (`push()`, `pop()`)
- **Queue** & **FIFO** (`enqueue()`, `dequeue()`)
- **Array** (contiguous memory, $O(1)$ indexing)
- **Linked List** (nodes, pointers, dynamic insertion/deletion)
- **Searching** (Linear Search, Binary Search)
- **Sorting** (Bubble Sort, Merge Sort, Quick Sort)

Whenever a customer is served via `Serve Next Customer`, `getRandomQuestion()` picks a random question from `questionBank` (avoiding repeating the immediately previous question) and renders its 4 clickable answer options.

---

## 7. CRUD Operations
All four CRUD operations are available directly from the game controls:
- **Create (`Add Customer`)**: Enter a customer name and click **Add Customer** to `enqueue()` them at the rear of the queue. Empty names are validated with a warning message.
- **Read (`View Queue`)**: View customers live in the queue panel, or click **View Queue** to open a detailed `displayQueue()` modal showing positions, anger levels, Front (`peek()`), and Rear information.
- **Update (`Update Customer`)**: Click **Update Customer**, select any customer in the queue, and enter a new name (`updateAt(index, newName)`). If the front customer is updated while being served, the counter updates immediately.
- **Delete (`Delete Customer`)**: Click **Delete Customer**, select any customer in the queue, and remove them using `splice()` (`deleteAt(index)`). If the active front customer is deleted, the active question resets cleanly.

---

## 8. Game Rules
1. The game starts with **3 lives** (`❤️❤️❤️`), score `0`, tickets sold `0`, and 5 initial customers in the queue.
2. Customers are always served in **FIFO** order—only the front customer can be served.
3. Clicking **Serve Next Customer** calls `peek()` on the front customer and displays a random DSA question with 4 options. Another customer cannot be served while a question is active.
4. **Correct Answer**:
   - Displays a success message.
   - Increases score by **+10 points**.
   - Increases tickets sold by **+1**.
   - Removes the customer from the queue via `dequeue()`.
5. **Wrong Answer**:
   - Displays a warning message.
   - Increases the customer's anger meter by **+50%**.
   - Allows the customer to try again on the remaining options.
6. **Anger Reaches 100%**:
   - The customer gets furious, leaves the queue (`dequeue()`), and the player loses **1 life**.
7. **Game Ending**:
   - **YOU WIN!** is displayed when all customers in the queue are successfully served.
   - **GAME OVER!** is displayed when all **3 lives** are lost.
   - Final score, total tickets sold, and a **Restart Game** button are displayed.

---

## 9. How to Run
1. Download or clone the repository.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Play directly—no installation or build step required.

---

## 10. Testing Summary
All core game mechanics, data structure operations, CRUD actions, and edge cases were verified:
- **Queue Operations**: Verified `enqueue()`, `dequeue()`, `peek()`, `rear()`, and `displayQueue()` maintain strict FIFO order and accurate queue size.
- **Active Question Lock**: Verified clicking **Serve Next Customer** while a question is active is blocked until the current customer finishes.
- **Correct Answer Flow**: Verified score increments by 10, tickets sold increments by 1, and front customer is dequeued.
- **Anger & Lives Flow**: Verified first wrong answer raises anger to 50% and allows retry; second wrong answer raises anger to 100%, dequeues the customer, and reduces lives by 1.
- **Win & Game Over Conditions**: Verified **YOU WIN!** triggers when all customers are served and **GAME OVER!** triggers when 3 lives are lost, with **Restart Game** cleanly resetting all state.
- **CRUD & Empty Queue Handling**: Verified Create, Read, Update, and Delete work smoothly and empty queue conditions display helpful status messages without errors.

---

## 11. Conclusion
**Ticket Counter – Answer to Sell** successfully combines theoretical Data Structures (**Queue** and **Array**) with practical **CRUD operations** and interactive game mechanics in a clean, responsive web application. It serves as both an engaging DSA quiz game and a clear visual demonstration of FIFO queue behavior.

---

## Student Details
- **Name:** Mansi Rohidas Sonawane
- **Roll No:** IT2222
- **Class:** SY Engineering
- **Department:** Information Technology
- **College:** Zeal College of Engineering & Research, Pune

