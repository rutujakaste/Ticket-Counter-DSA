/*
 * ============================================================================
 * Project: Ticket Counter - Answer to Sell (DSA Cinema Game in C)
 * Student: Mansi Rohidas Sonawane
 * Roll No: IT2222 | Class: SY Engineering | Dept: Information Technology
 * College: Zeal College of Engineering & Research, Pune
 *
 * Data Structures Used:
 *   1. Queue (FIFO) implemented using a C Array (enqueue, dequeue, peek, displayQueue)
 *   2. Array storing 20 DSA Multiple-Choice Questions
 *   3. Customer CRUD Operations (Create, Read, Update, Delete)
 * ============================================================================
 */

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define MAX_CUSTOMERS 50
#define MAX_NAME_LEN 50
#define TOTAL_QUESTIONS 20
#define MAX_LIVES 3
#define POINTS_PER_TICKET 10
#define ANGER_STEP 50

/* Structure representing a customer in the ticket counter queue */
typedef struct {
    char name[MAX_NAME_LEN];
    int anger; /* 0, 50, or 100 */
} Customer;

/* Structure representing a DSA multiple-choice question */
typedef struct {
    char topic[40];
    char question[180];
    char options[4][100];
    int correctOption; /* 1 to 4 */
} Question;

/* Queue implemented using an array */
typedef struct {
    Customer items[MAX_CUSTOMERS];
    int rear; /* -1 when queue is empty; front is always index 0 when non-empty */
} CustomerQueue;

/* Global game state */
CustomerQueue customerQueue;
int lives = MAX_LIVES;
int score = 0;
int ticketsSold = 0;
int isGameEnded = 0;
int lastQuestionIndex = -1;

/* Array Data Structure: 20 DSA Multiple-Choice Questions */
const Question questionBank[TOTAL_QUESTIONS] = {
    {
        "Queue & FIFO",
        "Which principle does a standard Queue data structure follow?",
        {
            "LIFO (Last In, First Out)",
            "FIFO (First In, First Out)",
            "Random Access Order",
            "Sorted Priority Order"
        },
        2
    },
    {
        "Stack & LIFO",
        "Which principle does a Stack data structure follow?",
        {
            "FIFO (First In, First Out)",
            "LILO (Last In, Last Out)",
            "LIFO (Last In, First Out)",
            "Tree Level Order"
        },
        3
    },
    {
        "Enqueue",
        "In a Queue, what does the enqueue() operation do?",
        {
            "Removes an element from the front",
            "Returns the middle element",
            "Adds an element to the rear of the queue",
            "Sorts the elements in ascending order"
        },
        3
    },
    {
        "Dequeue",
        "In a Queue, what does the dequeue() operation do?",
        {
            "Inserts an element at the rear",
            "Removes an element from the front of the queue",
            "Doubles the size of the array",
            "Deletes the last element of a stack"
        },
        2
    },
    {
        "Push",
        "What is the purpose of the push() operation in a Stack?",
        {
            "Add an element to the top of the stack",
            "Remove an element from the bottom of the stack",
            "Search for an element in the stack",
            "Reverse all elements in the stack"
        },
        1
    },
    {
        "Pop",
        "What does the pop() operation do on a non-empty Stack?",
        {
            "Inserts a new item at index 0",
            "Views the bottom item without removing it",
            "Removes and returns the top element of the stack",
            "Sorts the stack elements"
        },
        3
    },
    {
        "Array",
        "How are elements of an Array stored in memory?",
        {
            "At random unrelated addresses",
            "In contiguous (adjacent) memory locations",
            "Only in tree nodes",
            "Only as key-value pairs"
        },
        2
    },
    {
        "Array",
        "What is the time complexity to access an element by index in an Array?",
        {"O(n)", "O(log n)", "O(1)", "O(n^2)"},
        3
    },
    {
        "Linked List",
        "What does each node in a Singly Linked List contain?",
        {
            "Only an index number",
            "Data and a pointer to the next node",
            "Two stacks and a queue",
            "Only the head address"
        },
        2
    },
    {
        "Linked List",
        "Which is a major advantage of a Linked List over a static Array?",
        {
            "Direct O(1) index access",
            "Dynamic size with easier insertion/deletion without shifting",
            "No extra memory needed for pointers",
            "Built-in binary search support"
        },
        2
    },
    {
        "Searching",
        "Which searching algorithm requires the array to be sorted beforehand?",
        {"Linear Search", "Sequential Search", "Binary Search", "Random Search"},
        3
    },
    {
        "Searching",
        "What is the worst-case time complexity of Linear Search on n elements?",
        {"O(1)", "O(log n)", "O(n)", "O(n log n)"},
        3
    },
    {
        "Sorting",
        "Which sorting algorithm swaps adjacent elements if they are in wrong order?",
        {"Bubble Sort", "Binary Search", "Hash Sort", "Linear Scan"},
        1
    },
    {
        "Sorting",
        "What is the average-case time complexity of Merge Sort?",
        {"O(n)", "O(n log n)", "O(n^2)", "O(1)"},
        2
    },
    {
        "Queue",
        "Which real-world scenario best models a Queue (FIFO)?",
        {
            "A pile of dinner plates",
            "Undo history in a text editor",
            "Customers waiting in line at a cinema ticket counter",
            "Browser back-button stack"
        },
        3
    },
    {
        "Stack",
        "Which real-world action is an example of a Stack (LIFO)?",
        {
            "Customers waiting at a ticket booth",
            "Print jobs queued in order",
            "Undo feature in a text editor",
            "Cars in a one-way toll lane"
        },
        3
    },
    {
        "FIFO",
        "If 10, 20, and 30 are enqueued in order, which is removed first by dequeue()?",
        {"30", "20", "10", "None of them"},
        3
    },
    {
        "LIFO",
        "If A, B, and C are pushed onto a Stack in order, which is removed first by pop()?",
        {"A", "B", "C", "A and B together"},
        3
    },
    {
        "Searching",
        "What is the time complexity of Binary Search on a sorted array of size n?",
        {"O(n^2)", "O(n)", "O(log n)", "O(1)"},
        3
    },
    {
        "Sorting",
        "Which sorting algorithm divides the array around a pivot element?",
        {"Quick Sort", "Bubble Sort", "Selection Sort", "Counting Search"},
        1
    }
};

/* ============================================================================
 * Input Utility Functions (Safe reading without scanf buffer issues)
 * ============================================================================ */

/* Reads a trimmed line of text from stdin */
void readLine(char *buffer, int maxLen) {
    if (fgets(buffer, maxLen, stdin) == NULL) {
        buffer[0] = '\0';
        return;
    }
    buffer[strcspn(buffer, "\r\n")] = '\0';

    /* Trim leading spaces */
    int start = 0;
    while (buffer[start] != '\0' && isspace((unsigned char)buffer[start])) {
        start++;
    }
    if (start > 0) {
        memmove(buffer, buffer + start, strlen(buffer + start) + 1);
    }

    /* Trim trailing spaces */
    int len = (int)strlen(buffer);
    while (len > 0 && isspace((unsigned char)buffer[len - 1])) {
        buffer[--len] = '\0';
    }
}

/* Reads an integer choice safely; returns -1 on invalid input */
int readInt(void) {
    char line[64];
    char *endPtr = NULL;
    readLine(line, sizeof(line));
    if (line[0] == '\0') {
        return -1;
    }
    long val = strtol(line, &endPtr, 10);
    if (*endPtr != '\0') {
        return -1;
    }
    return (int)val;
}

/* Reads MCQ answer choice: accepts 1-4 or A-D (case-insensitive) */
int readOptionChoice(void) {
    char line[32];
    readLine(line, sizeof(line));
    if (strlen(line) != 1) {
        return -1;
    }
    char ch = (char)toupper((unsigned char)line[0]);
    if (ch >= '1' && ch <= '4') {
        return ch - '0';
    }
    if (ch >= 'A' && ch <= 'D') {
        return (ch - 'A') + 1;
    }
    return -1;
}

/* ============================================================================
 * Queue Data Structure Operations (FIFO using Array)
 * ============================================================================ */

void initQueue(CustomerQueue *q) {
    q->rear = -1;
}

int isEmpty(const CustomerQueue *q) {
    return q->rear == -1;
}

int isFull(const CustomerQueue *q) {
    return q->rear >= MAX_CUSTOMERS - 1;
}

int queueSize(const CustomerQueue *q) {
    return q->rear + 1;
}

/* Adds a customer at the rear of the queue (FIFO) */
int enqueue(CustomerQueue *q, const char *name) {
    if (isFull(q)) {
        return 0;
    }
    q->rear++;
    snprintf(q->items[q->rear].name, MAX_NAME_LEN, "%s", name);
    q->items[q->rear].anger = 0;
    return 1;
}

/* Removes and returns the customer at the front of the queue (FIFO) */
int dequeue(CustomerQueue *q, Customer *removedCustomer) {
    if (isEmpty(q)) {
        return 0;
    }
    if (removedCustomer != NULL) {
        *removedCustomer = q->items[0];
    }
    for (int i = 0; i < q->rear; i++) {
        q->items[i] = q->items[i + 1];
    }
    q->rear--;
    return 1;
}

/* Returns pointer to the front customer without removing them */
Customer *peek(CustomerQueue *q) {
    if (isEmpty(q)) {
        return NULL;
    }
    return &q->items[0];
}

/* Displays all customers currently in the queue along with Front & Rear info */
void displayQueue(const CustomerQueue *q) {
    printf("\n--- Customer Queue (FIFO) ---\n");
    if (isEmpty(q)) {
        printf("Queue is empty! No customers waiting.\n");
        printf("Front: Empty | Rear: Empty | Size: 0\n");
        return;
    }

    printf("Front (peek): %s | Rear: %s | Queue Size: %d\n",
           q->items[0].name, q->items[q->rear].name, queueSize(q));
    printf("---------------------------------------------\n");
    for (int i = 0; i <= q->rear; i++) {
        printf("  #%d  %-20s | Anger: %3d%%", i + 1, q->items[i].name, q->items[i].anger);
        if (i == 0 && q->rear == 0) {
            printf("  [FRONT & REAR]");
        } else if (i == 0) {
            printf("  [FRONT]");
        } else if (i == q->rear) {
            printf("  [REAR]");
        }
        printf("\n");
    }
    printf("---------------------------------------------\n");
}

/* ============================================================================
 * Game Initialization & Display Helpers
 * ============================================================================ */

void restartGame(void) {
    const char *initialCustomers[5] = {"Aarav", "Priya", "Rohan", "Sneha", "Kabir"};
    initQueue(&customerQueue);
    for (int i = 0; i < 5; i++) {
        enqueue(&customerQueue, initialCustomers[i]);
    }
    lives = MAX_LIVES;
    score = 0;
    ticketsSold = 0;
    isGameEnded = 0;
    lastQuestionIndex = -1;
}

void printDashboard(void) {
    printf("\n=====================================================\n");
    printf("          TICKET COUNTER - ANSWER TO SELL            \n");
    printf("=====================================================\n");
    printf("Lives: ");
    for (int i = 0; i < lives; i++) {
        printf("<3 ");
    }
    printf("(%d/%d) | Score: %d | Tickets Sold: %d | Queue Size: %d\n",
           lives, MAX_LIVES, score, ticketsSold, queueSize(&customerQueue));

    if (!isEmpty(&customerQueue)) {
        printf("Front (peek): %s | Rear: %s\n",
               customerQueue.items[0].name,
               customerQueue.items[customerQueue.rear].name);
    } else {
        printf("Front (peek): Empty | Rear: Empty\n");
    }
    printf("=====================================================\n");
}

int getRandomQuestionIndex(void) {
    int idx;
    do {
        idx = rand() % TOTAL_QUESTIONS;
    } while (TOTAL_QUESTIONS > 1 && idx == lastQuestionIndex);
    lastQuestionIndex = idx;
    return idx;
}

/* ============================================================================
 * CRUD & Gameplay Actions
 * ============================================================================ */

/* CREATE: Add a customer to the rear of the queue */
void handleAddCustomer(void) {
    char name[MAX_NAME_LEN];
    if (isFull(&customerQueue)) {
        printf("\n[!] Queue is full (max %d customers).\n", MAX_CUSTOMERS);
        return;
    }
    printf("\nEnter new customer name: ");
    readLine(name, sizeof(name));
    if (name[0] == '\0') {
        printf("[!] Customer name cannot be empty.\n");
        return;
    }
    if (enqueue(&customerQueue, name)) {
        printf("[+] Added '%s' to the rear of the queue (enqueue).\n", name);
    }
}

/* UPDATE: Change an existing customer's name */
void handleUpdateCustomer(void) {
    if (isEmpty(&customerQueue)) {
        printf("\n[!] Cannot update: the queue is empty.\n");
        return;
    }
    displayQueue(&customerQueue);
    printf("Enter customer position number (1-%d) to update: ", queueSize(&customerQueue));
    int pos = readInt();
    if (pos < 1 || pos > queueSize(&customerQueue)) {
        printf("[!] Invalid customer position.\n");
        return;
    }

    char newName[MAX_NAME_LEN];
    printf("Enter new name for '%s': ", customerQueue.items[pos - 1].name);
    readLine(newName, sizeof(newName));
    if (newName[0] == '\0') {
        printf("[!] Updated name cannot be empty.\n");
        return;
    }

    printf("[*] Updated '%s' to '%s'.\n", customerQueue.items[pos - 1].name, newName);
    snprintf(customerQueue.items[pos - 1].name, MAX_NAME_LEN, "%s", newName);
}

/* DELETE: Remove a selected customer from the queue */
void handleDeleteCustomer(void) {
    if (isEmpty(&customerQueue)) {
        printf("\n[!] Cannot delete: the queue is empty.\n");
        return;
    }
    displayQueue(&customerQueue);
    printf("Enter customer position number (1-%d) to delete: ", queueSize(&customerQueue));
    int pos = readInt();
    if (pos < 1 || pos > queueSize(&customerQueue)) {
        printf("[!] Invalid customer position.\n");
        return;
    }

    char removedName[MAX_NAME_LEN];
    snprintf(removedName, MAX_NAME_LEN, "%s", customerQueue.items[pos - 1].name);

    for (int i = pos - 1; i < customerQueue.rear; i++) {
        customerQueue.items[i] = customerQueue.items[i + 1];
    }
    customerQueue.rear--;
    printf("[-] Removed '%s' from the queue.\n", removedName);
}

/* Serve the front customer using peek() and a random DSA MCQ */
void handleServeCustomer(void) {
    if (isEmpty(&customerQueue)) {
        printf("\n[!] Queue is empty! Add a customer before serving.\n");
        return;
    }

    Customer *current = peek(&customerQueue);
    int qIndex = getRandomQuestionIndex();
    const Question *q = &questionBank[qIndex];

    printf("\n>>> Now Serving: %s (Front of Queue via peek)\n", current->name);
    printf("-----------------------------------------------------\n");
    printf("Topic: [%s]\n", q->topic);
    printf("Q: %s\n", q->question);
    printf("  1) [A] %s\n", q->options[0]);
    printf("  2) [B] %s\n", q->options[1]);
    printf("  3) [C] %s\n", q->options[2]);
    printf("  4) [D] %s\n", q->options[3]);

    while (1) {
        printf("\nCurrent Anger Meter for %s: %d%%\n", current->name, current->anger);
        printf("Enter your answer (1-4 or A-D): ");
        int choice = readOptionChoice();

        if (choice == -1) {
            printf("[!] Invalid choice. Please enter 1-4 or A-D.\n");
            continue;
        }

        if (choice == q->correctOption) {
            score += POINTS_PER_TICKET;
            ticketsSold += 1;
            Customer served;
            dequeue(&customerQueue, &served);
            printf("\n[CORRECT!] %s received a movie ticket (+%d pts) and left via dequeue().\n",
                   served.name, POINTS_PER_TICKET);

            if (isEmpty(&customerQueue)) {
                printf("\n*****************************************************\n");
                printf("                     YOU WIN!                        \n");
                printf("   All customers in the queue were served!           \n");
                printf("   Final Score: %d | Total Tickets Sold: %d          \n", score, ticketsSold);
                printf("*****************************************************\n");
                isGameEnded = 1;
            }
            break;
        } else {
            current->anger += ANGER_STEP;
            if (current->anger >= 100) {
                Customer angry;
                dequeue(&customerQueue, &angry);
                lives--;
                printf("\n[ANGRY!] Wrong answer! %s's anger reached 100%% and they left!\n",
                       angry.name);
                printf("You lost 1 life! Remaining lives: %d\n", lives);

                if (lives <= 0) {
                    printf("\n*****************************************************\n");
                    printf("                    GAME OVER!                       \n");
                    printf("   You lost all 3 lives!                             \n");
                    printf("   Final Score: %d | Total Tickets Sold: %d          \n", score, ticketsSold);
                    printf("*****************************************************\n");
                    isGameEnded = 1;
                } else if (isEmpty(&customerQueue)) {
                    printf("[!] Queue is now empty. Add more customers or restart.\n");
                }
                break;
            } else {
                printf("[WRONG!] %s's anger increased to %d%%. Try again!\n",
                       current->name, current->anger);
            }
        }
    }
}

/* ============================================================================
 * Main Program Loop
 * ============================================================================ */

int main(void) {
    srand((unsigned int)time(NULL));
    restartGame();

    printf("Welcome to Ticket Counter - Answer to Sell (C Console Edition)!\n");

    while (1) {
        printDashboard();

        if (isGameEnded) {
            printf("\nGame Ended! Choose an option:\n");
            printf("  1. Restart Game\n");
            printf("  2. Exit\n");
            printf("Enter choice: ");
            int endChoice = readInt();
            if (endChoice == 1) {
                restartGame();
                printf("\n[Restarted!] New game started with 3 lives and 5 customers.\n");
                continue;
            } else if (endChoice == 2) {
                printf("Thanks for playing Ticket Counter - Answer to Sell!\n");
                break;
            } else {
                printf("[!] Please enter 1 or 2.\n");
                continue;
            }
        }

        printf("\nGame Menu:\n");
        printf("  1. Add Customer (Enqueue)\n");
        printf("  2. Serve Next Customer (Peek & Ask DSA Question)\n");
        printf("  3. Update Customer Name\n");
        printf("  4. Delete Customer\n");
        printf("  5. View Queue (Display Queue)\n");
        printf("  6. Restart Game\n");
        printf("  7. Exit\n");
        printf("Enter your choice (1-7): ");

        int choice = readInt();
        switch (choice) {
            case 1:
                handleAddCustomer();
                break;
            case 2:
                handleServeCustomer();
                break;
            case 3:
                handleUpdateCustomer();
                break;
            case 4:
                handleDeleteCustomer();
                break;
            case 5:
                displayQueue(&customerQueue);
                break;
            case 6:
                restartGame();
                printf("\n[Restarted!] Game reset to 3 lives, 0 score, and 5 customers.\n");
                break;
            case 7:
                printf("Goodbye! Thanks for playing Ticket Counter - Answer to Sell.\n");
                return 0;
            default:
                printf("\n[!] Invalid choice. Please enter a number between 1 and 7.\n");
                break;
        }
    }

    return 0;
}
