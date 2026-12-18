export const projects = [
  {
    id: "sql-migrator",
    title: "SQL Migrator – Backend ETL System",
    shortTitle: "SQL Migrator",
    category: "Backend Development | Database Engineering",
    type: "Production ETL & Database Migration",
    prominence: "primary", // visual prominence
    association: "Dinesh IT Systems",
    associationType: "Industry / Internship Project",
    summary: "Worked on SQL Migrator, a backend ETL system for SQL-to-SQL database migration. Developed the migration module and contributed to testing, supporting database migration, CSV/Excel import and export, and migration report generation.",
    description: "SQL Migrator is a robust backend ETL (Extract, Transform, Load) platform engineered to streamline seamless database migrations between diverse SQL engines. Vaishnav developed the core migration module and testing suites, ensuring full data type compatibility, relational constraint preservation, and validation across MySQL and PostgreSQL. The system integrates automated file ingestion (CSV/Excel), error auditing, and secure tokenized authentication.",
    keyFeatures: [
      "SQL-to-SQL database migration between MySQL and PostgreSQL",
      "Bulk CSV and Excel data import with schema mapping",
      "Structured CSV and Excel data export utilities",
      "Automated database migration reports and audit logs",
      "Rigorous data validation & schema constraint checks",
      "REST API integration for programmatic migration triggers",
      "JWT-based authentication and secure role-based access control",
      "Comprehensive test suites written with pytest"
    ],
    technologies: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Pandas",
      "MySQL",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "pytest"
    ],
    architectureHighlights: [
      {
        step: "01. Extraction & Parsing",
        detail: "Extracts table schemas, data types, indexes, and primary/foreign keys directly from source databases or flat CSV/Excel files."
      },
      {
        step: "02. Transformation & Mapping",
        detail: "Normalizes dialetical SQL differences using SQLAlchemy and Pandas vectorization to ensure compatible cross-database typing."
      },
      {
        step: "03. Validation & Loading",
        detail: "Performs checksums, row-count verifications, and batch inserts into the target database within atomic transactions."
      },
      {
        step: "04. Reporting & Audit",
        detail: "Generates exportable migration logs detailing execution duration, affected records, warnings, and error diagnostics."
      }
    ],
    status: "Completed & Verified",
    repoUrl: "https://github.com/sql-migrator-team/SQL-MIGRATOR",
    demoUrl: null,
    imageType: "sql-migrator-diagram"
  },
  {
    id: "kino-movie-system",
    title: "KINO – Big Data Movie Recommendation System",
    shortTitle: "KINO",
    category: "Big Data | Data Science | Web Development",
    type: "Distributed Recommendation Engine",
    prominence: "primary", // visual prominence
    association: "St. Thomas College of Engineering & Technology",
    associationType: "Academic Engineering Project",
    summary: "KINO is a Big Data project designed to make movie discovery easier and more enjoyable. The platform features a highlighted movie, movie details, and a mood-based search interface that helps users discover movies based on how they feel.",
    description: "KINO harnesses the computational power of Apache PySpark and distributed columnar storage in Apache HBase to solve the problem of content discovery overload. By mapping emotional states and keywords to cinematic attributes, users can discover targeted movies aligned with their real-time mood. The platform connects a modern web client with high-speed FastAPI endpoints, aggregating enriched metadata from the TMDb API.",
    keyFeatures: [
      "Featured highlighted movie showcase with dynamic trailer/poster views",
      "Innovative mood-based movie discovery engine correlating sentiment with film attributes",
      "Real-time trending movies and box-office highlights",
      "Comprehensive genre browsing and deep catalog search",
      "Rich movie details including cast, director, runtime, ratings, and synopsis",
      "Algorithmic similar movie recommendations using distributed processing",
      "Fast, responsive user-friendly interface optimized across all screen sizes"
    ],
    technologies: [
      "Python",
      "Apache PySpark",
      "Apache HBase",
      "FastAPI",
      "TMDb API",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    architectureHighlights: [
      {
        step: "01. Data Ingestion & Storage",
        detail: "High-volume movie catalogs and user interaction vectors stored efficiently in Apache HBase columnar schemas."
      },
      {
        step: "02. Distributed Processing",
        detail: "Apache PySpark jobs execute distributed similarity calculations, rating normalizations, and clustering."
      },
      {
        step: "03. Mood-Based Search Engine",
        detail: "Maps input feelings (e.g. relaxed, adventurous, contemplative) to genre distributions and narrative tones."
      },
      {
        step: "04. Asynchronous Delivery",
        detail: "FastAPI endpoints serve sub-second queries with cached responses and TMDb live metadata hydration."
      }
    ],
    status: "Completed & Deployed",
    repoUrl: null,
    demoUrl: "https://kino-movie-recommendation.onrender.com/",
    imageType: "kino-diagram"
  },
  {
    id: "pipeline-hazards-ripes",
    title: "Pipeline Hazards – Processor Simulation Using Ripes",
    shortTitle: "Pipeline Hazards",
    category: "Computer Architecture | Assembly Language",
    type: "Systems & Architecture Research",
    prominence: "secondary", // academic architectural study
    association: "St. Thomas College of Engineering & Technology",
    associationType: "Academic Systems Project",
    summary: "Analyzed pipeline hazards, 5-stage RV32IM execution (IF, ID, EX, MEM, WB without forwarding), and L1 Data Cache behavior in the Ripes simulator using a custom RISC-V assembly array-sum program demonstrating RAW dependencies and load-use hazards.",
    description: "An in-depth investigation into microprocessor instruction pipelining and cache memory performance using the Ripes visual simulation tool (RV32IM 5-stage processor without forwarding). Executing a RISC-V assembly array-summation program exposed Read-After-Write (RAW) dependency chains and load-use hazards (109 cycles, 43 retired instructions, CPI: 2.53, IPC: 0.394), alongside L1 Data Cache analysis using LRU replacement, write-back, and write-allocate policies (0.7143 hit rate).",
    keyFeatures: [
      "5-stage RISC-V (RV32IM) pipeline simulation across IF, ID, EX, MEM, and WB without forwarding",
      "RISC-V assembly array-sum program highlighting RAW dependency chains & load-use hazards",
      "L1 Data Cache configuration & analysis (LRU replacement, Write-back, Write allocate)",
      "Cache efficiency metrics evaluation (Hit rate: 0.7143, Hits: 5, Misses: 2, 4928-bit size)",
      "Execution performance profiling (Cycles: 109, Retired Instrs: 43, CPI: 2.53, IPC: 0.394)",
      "Control hazard & branch penalty analysis with stalling, forwarding, and pipeline flushing"
    ],
    technologies: [
      "Ripes Simulator",
      "RISC-V Assembly (RV32IM)",
      "L1 Cache Analysis",
      "Computer Architecture"
    ],
    keyConcepts: [
      "Five-stage instruction pipeline (IF, ID, EX, MEM, WB)",
      "Data hazards (RAW dependency chains & load-use stalls)",
      "L1 Data Cache (LRU, Write-back, Write allocate policies)",
      "Performance metrics (Cycles, Retired Instructions, CPI & IPC)",
      "Structural & control hazard mitigation (stalling & forwarding)",
      "Pipeline flushing on branch mispredictions"
    ],
    screenshots: [
      {
        id: "l1-cache",
        tabLabel: "01. L1 Data Cache",
        title: "L1 Data Cache Analysis in RISC-V Simulation",
        description: "This screenshot shows the L1 Data Cache configuration and performance analysis in Ripes. The cache uses settings like LRU replacement, write-back policy, and write allocation to analyze memory access behavior. Statistics such as hit rate (.7143), hits (5), and misses (2) help evaluate cache efficiency in a RISC-V based processor.",
        metrics: ["Hit Rate: .7143", "Hits: 5 / Misses: 2", "Policy: LRU / Write-back"],
        image: "/projects/ripes-l1-data-cache.jpg"
      },
      {
        id: "assembly-hazards",
        tabLabel: "02. Hazards & Assembly",
        title: "Understanding Pipeline Hazards using RISC-V in Ripes Simulator",
        description: "Exploring pipeline hazards in a 5-stage processor using the Ripes simulator. This program demonstrates data hazards (RAW dependency and load-use hazard) while calculating the sum of array values using RISC-V assembly, visualizing how hazards affect instruction execution in pipelined processors.",
        metrics: ["ISA: RV32IM", "RAW & Load-Use Hazards", "GPR Result: 0x4b (75)"],
        image: "/projects/ripes-assembly-hazards.jpg"
      },
      {
        id: "pipeline-execution",
        tabLabel: "03. 5-Stage Execution",
        title: "5-Stage RISC-V Pipeline Execution Visualization",
        description: "This screenshot shows the execution of the program on a 5-stage pipelined processor using Ripes across Fetch, Decode, Execute, Memory, and Write Back stages. Register values, instruction memory, and execution statistics (Cycles: 109, Instrs. retired: 43, CPI: 2.53, IPC: 0.394) demonstrate how pipeline behavior and hazards affect processor performance.",
        metrics: ["Cycles: 109", "CPI: 2.53", "IPC: 0.394"],
        image: "/projects/ripes-pipeline-execution.jpg"
      }
    ],
    status: "Academic Research & Analysis",
    repoUrl: null,
    demoUrl: null,
    imageType: "ripes-diagram"
  }
];

