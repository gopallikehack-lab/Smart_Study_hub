window.STUDY_ZONE_DATA = {
  years: [
    {
      id: "se",
      code: "S.E.",
      title: "Second Year Engineering [S.E.]",
      desc: "In the second year of Computer Engineering at VIT Pune, students delve deeper into core subjects such as Data Structures, Algorithms, Digital Logic Design, and Computer Organization.",
      tags: ["Syllabus PDF", "E-Books (4)", "PYQs (2019–2024)"],
      subjects: [
        {
          name: "Data Structures (Sem III)",
          type: "syllabus",
          summary: "Stacks, Queues, Linked Lists, Trees, Graphs, Hashing, and Asymptotic Analysis.",
          details: "Module 1: Linear Data Structures • Module 2: Linked Lists • Module 3: Trees & Binary Search Trees • Module 4: Graphs (BFS/DFS) • Module 5: Searching & Hashing Techniques."
        },
        {
          name: "Digital Logic & Computer Architecture",
          type: "ebook",
          summary: "E-Book Guide: Boolean algebra, K-Maps, combinational/sequential circuits, and pipelining.",
          details: "Curated study guide covering Number Systems, Flip-Flops, ALU Design, Control Unit (Hardwired vs Microprogrammed), and Memory Hierarchy."
        },
        {
          name: "Analysis of Algorithms (Sem IV)",
          type: "pyq",
          summary: "VIT Pune PYQ Archive (May 2019 – Dec 2024) with solved recurring patterns.",
          details: "High-frequency exam questions: Master Theorem, Greedy Knapsack, Dynamic Programming (0/1 Knapsack, LCS), N-Queens Backtracking, and NP-Completeness."
        },
        {
          name: "Database Management Systems (Sem IV)",
          type: "syllabus",
          summary: "ER Modeling, Relational Algebra, SQL, Normalization (1NF–BCNF), and Transactions.",
          details: "Includes lab manual queries, ACID properties, Concurrency Control (2PL), and Recovery protocols."
        }
      ]
    },
    {
      id: "te",
      code: "T.E.",
      title: "Third Year Engineering [T.E.]",
      desc: "Moving into the third year of Computer Engineering, students focus on specialized areas including Operating Systems, Database Management Systems, Software Engineering, and Computer Networks.",
      tags: ["Syllabus PDF", "E-Books (4)", "PYQs (2019–2024)"],
      subjects: [
        {
          name: "Operating Systems (Sem V)",
          type: "syllabus",
          summary: "Process Scheduling, Deadlocks, Virtual Memory, Paging, and Disk Scheduling.",
          details: "Covers CPU Scheduling algorithms, Semaphores & Classic Synchronization problems, Banker's Algorithm, Page Replacement (LRU/FIFO/Optimal), and Linux File Systems."
        },
        {
          name: "Computer Networks (Sem V)",
          type: "ebook",
          summary: "E-Book Notes: OSI & TCP/IP Models, IPv4 Subnetting, Routing Protocols, and HTTP/DNS.",
          details: "Concise chapter-wise notes with solved CIDR subnetting numericals, Sliding Window protocols, OSPF/BGP overview, and Congestion Control."
        },
        {
          name: "Software Engineering (Sem V)",
          type: "pyq",
          summary: "VIT Pune Previous Year Papers (2019–2024) covering SDLC, Agile, UML, and Testing.",
          details: "Frequently asked topics: Waterfall vs Agile Scrum, COCOMO estimation numericals, SRS structure, Black-box vs White-box testing, and Risk Management."
        },
        {
          name: "System Programming & Compiler Construction (Sem VI)",
          type: "ebook",
          summary: "E-Book Guide: Two-Pass Assembler, Macro Processor, Lexical Analysis, LL(1) & LR Parsers.",
          details: "Step-by-step parser construction tables, Syntax-Directed Translation, and Intermediate Code Optimization techniques."
        }
      ]
    },
    {
      id: "be",
      code: "B.E.",
      title: "Fourth Year Engineering [B.E.]",
      desc: "In the final year of Computer Engineering, students consolidate their knowledge with Machine Learning, Distributed Computing, Cybersecurity, and Capstone Project guidance.",
      tags: ["Syllabus PDF", "E-Books (4)", "PYQs (2019–2024)"],
      subjects: [
        {
          name: "Machine Learning (Sem VII)",
          type: "syllabus",
          summary: "Supervised & Unsupervised Learning, SVM, Decision Trees, Ensemble Methods, and Evaluation.",
          details: "Syllabus outline covering Linear/Logistic Regression, PCA, K-Means Clustering, Random Forests, and Model Validation Metrics."
        },
        {
          name: "Distributed Computing (Sem VII)",
          type: "ebook",
          summary: "E-Book Notes: RPC/RMI, Lamport Clocks, Mutual Exclusion, Election & Consensus.",
          details: "Includes Bully & Ring Election algorithms, Ricart-Agrawala algorithm, Vector Clocks, and Distributed File System case studies."
        },
        {
          name: "Deep Learning & NLP (Sem VIII)",
          type: "pyq",
          summary: "VIT Pune PYQ Bank (2020–2024) covering CNNs, RNNs, Attention, and Transformer architectures.",
          details: "Important exam derivations: Backpropagation, Batch Normalization, LSTM gates, Word2Vec embeddings, and Self-Attention."
        },
        {
          name: "Capstone Project & Placement Kit",
          type: "ebook",
          summary: "Final-year IEEE paper formatting, viva presentation template, and interview prep checklist.",
          details: "Structured guide for VIT Pune B.E. project black-book documentation, system architecture diagrams, and technical HR rounds."
        }
      ]
    }
  ],

  quizzes: {
    java: {
      name: "Java",
      stages: [
        {
          stage: 1,
          label: "Stage 1 • Beginner",
          questions: [
            {
              q: "Which component of Java is responsible for executing bytecode on any platform?",
              options: ["JDK", "JVM", "Javadoc", "JAVAC"],
              answer: 1
            },
            {
              q: "What is the default value of a boolean instance variable in Java?",
              options: ["true", "false", "0", "null"],
              answer: 1
            },
            {
              q: "Which keyword is used to inherit a class in Java?",
              options: ["implements", "inherits", "extends", "super"],
              answer: 2
            },
            {
              q: "What is the size of an int data type in Java?",
              options: ["8 bits", "16 bits", "32 bits", "64 bits"],
              answer: 2
            }
          ]
        },
        {
          stage: 2,
          label: "Stage 2 • Intermediate",
          questions: [
            {
              q: "Which of the following is true about String in Java?",
              options: ["String is mutable.", "String is immutable.", "String is a primitive data type.", "None of the above"],
              answer: 1
            },
            {
              q: "Which of the following is a marker interface in Java?",
              options: ["Serializable", "Comparable", "Runnable", "Iterable"],
              answer: 0
            },
            {
              q: "What is the default value of a local variable inside a Java method?",
              options: ["null", "0", "Depends on type", "Not assigned (compile error if uninitialized)"],
              answer: 3
            },
            {
              q: "Which collection preserves insertion order and does not allow duplicate elements?",
              options: ["HashSet", "TreeSet", "LinkedHashSet", "PriorityQueue"],
              answer: 2
            }
          ]
        },
        {
          stage: 3,
          label: "Stage 3 • Advanced",
          questions: [
            {
              q: "Which keyword prevents a method from being overridden in a subclass?",
              options: ["static", "final", "abstract", "volatile"],
              answer: 1
            },
            {
              q: "What happens if an unchecked exception is thrown and not caught?",
              options: ["Compile-time error", "Propagates up the call stack at runtime", "Ignored silently", "JVM restarts automatically"],
              answer: 1
            },
            {
              q: "Which interface is implemented to define a task for a thread with a return value?",
              options: ["Runnable", "Callable<V>", "Comparator<T>", "Cloneable"],
              answer: 1
            },
            {
              q: "In Java Streams, which operation is terminal?",
              options: ["map()", "filter()", "sorted()", "collect()"],
              answer: 3
            }
          ]
        }
      ]
    },
    python: {
      name: "Python",
      stages: [
        {
          stage: 1,
          label: "Stage 1 • Beginner",
          questions: [
            {
              q: "Which keyword defines a function in Python?",
              options: ["func", "define", "def", "lambda"],
              answer: 2
            },
            {
              q: "Which data type in Python is immutable?",
              options: ["list", "dict", "set", "tuple"],
              answer: 3
            },
            {
              q: "What is the output of len('StudyZone')?",
              options: ["8", "9", "10", "Error"],
              answer: 1
            },
            {
              q: "How do you start a single-line comment in Python?",
              options: ["//", "#", "/*", "--"],
              answer: 1
            }
          ]
        },
        {
          stage: 2,
          label: "Stage 2 • Intermediate",
          questions: [
            {
              q: "What does the expression [x*x for x in range(3)] evaluate to?",
              options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "(0, 1, 4)"],
              answer: 1
            },
            {
              q: "Which method adds an element to a Python set?",
              options: ["append()", "push()", "add()", "insert()"],
              answer: 2
            },
            {
              q: "What is the purpose of *args in a Python function definition?",
              options: ["Pass keyword-only arguments", "Pass a variable number of positional arguments", "Create a pointer", "Unpack a dictionary only"],
              answer: 1
            },
            {
              q: "Which statement is used for safe file handling so the file closes automatically?",
              options: ["try...close", "with open(...) as f:", "using open(...)", "defer open(...)"],
              answer: 1
            }
          ]
        },
        {
          stage: 3,
          label: "Stage 3 • Advanced",
          questions: [
            {
              q: "What makes a Python function a generator?",
              options: ["Using return twice", "Using the yield keyword", "Using async def", "Using @staticmethod"],
              answer: 1
            },
            {
              q: "What is the time complexity of average dictionary key lookup in Python?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
              answer: 2
            },
            {
              q: "Which dunder method initializes a newly created class instance?",
              options: ["__start__", "__init__", "__create__", "__call__"],
              answer: 1
            },
            {
              q: "What does the GIL stand for in CPython?",
              options: ["Global Interpreter Lock", "General Index Layer", "Graph Iteration Loop", "Global Input Loader"],
              answer: 0
            }
          ]
        }
      ]
    }
  },

  initialBlogs: [
    {
      id: "blog-1",
      date: "12 February",
      category: "Study",
      author: "Vedika Patil (B.E. Comp)",
      title: "The Procrastination Procrastinator: How to Break the Cycle",
      excerpt: "Practical Pomodoro and syllabus-chunking strategies shared by final-year seniors to stay consistent before VIT Pune semester exams.",
      fullText: "Most engineering students wait until two weeks before semester exams to open their syllabus PDFs. Instead of cramming 6 modules overnight, split each subject into 25-minute Pomodoro sprints paired with previous year question papers (PYQs). Start by mapping recurring 10-mark questions across the last 5 semester papers, then build concise formula and diagram sheets."
    },
    {
      id: "blog-2",
      date: "4 February",
      category: "Campus",
      author: "Ninad Walke (B.E. Comp)",
      title: "Sleep, Coffee, and Study Sessions: Confessions of a Student",
      excerpt: "Balancing coding labs, viva prep, and sleep without burning out during submission weeks at VIT Pune.",
      fullText: "Submission weeks at college can feel relentless with practical journals, mini-projects, and internal tests colliding at once. Protect at least 6.5 hours of sleep before lab vivas — memory recall drops sharply when sleep-deprived. Batch your lab write-ups right after practical hours so weekends stay free for skill-building and rest."
    },
    {
      id: "blog-3",
      date: "27 January",
      category: "Career",
      author: "Shweta Shimpi & Aarya Walve",
      title: "Beyond the Classroom: Exploring Internships & Placements",
      excerpt: "How to build portfolio projects, prepare DSA for campus interviews, and leverage college mentorship effectively.",
      fullText: "Campus placements reward clarity in core CS subjects (DBMS, OS, CN, OOP in Java/Python) plus 2–3 real projects you can explain end-to-end. Use Smart Study Hub quizzes to sharpen your Java and Python fundamentals, contribute to team mini-projects early in S.E./T.E., and reach out to placed seniors for mock technical interviews."
    }
  ]
};
