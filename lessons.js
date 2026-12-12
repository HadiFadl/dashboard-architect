export const stages = [
  {
    "title": "Dataset understanding",
    "icon": "01",
    "tag": "Discover",
    "goal": "Understand what one row represents, which attributes are available, and what the dataset cannot tell you.",
    "lesson": "A dataset is not just a collection of columns. Its grain (what one row represents), units, semantics, provenance and time coverage determine which questions can be answered. IDs may look numeric but are usually categorical. A date is not necessarily an event date.",
    "example": "In a sales dataset, one row might be an order line rather than an order. Counting rows would overcount orders when an order contains several products.",
    "mistake": "Assuming column names prove meaning, or treating IDs as measures.",
    "fields": [
      [
        "source",
        "Source and domain",
        "Where did the data come from? What is the domain?"
      ],
      [
        "grain",
        "Grain and coverage",
        "One row represents…; date range, population, units"
      ],
      [
        "dictionary",
        "Data dictionary / schema",
        "List attributes, types, meanings, units and identifiers"
      ],
      [
        "unknowns",
        "Unknowns and constraints",
        "What must be confirmed with the data owner?"
      ]
    ],
    "task": "Review my dataset description and profile. Identify likely grain, semantic roles, dimensions, measures, keys, units and ambiguities. Suggest a data dictionary and questions for the data owner. Distinguish observed facts from hypotheses; do not infer semantics solely from column names.",
    "checks": [
      "I know what one row represents or explicitly recorded uncertainty.",
      "I checked the column meanings and units against the source.",
      "I removed confidential information from anything I plan to share."
    ],
    "quiz": [
      "Order IDs are stored as integers. What is their likely analytical role?",
      [
        "A measure to average",
        "An identifier to distinguish orders",
        "A continuous variable for a histogram"
      ],
      1,
      "A numeric storage type does not make an identifier a quantitative measure."
    ]
  },
  {
    "title": "Data quality & preparation",
    "icon": "02",
    "tag": "Prepare",
    "goal": "Plan defensible transformations before calculating anything.",
    "lesson": "Quality is fitness for use. Completeness, validity, uniqueness, consistency and timeliness depend on context. Cleaning decisions change denominators and can bias results; retain raw data and document changes.",
    "example": "A missing delivery date may mean an order has not shipped, rather than a data entry error. Removing it could bias delivery performance.",
    "mistake": "Automatically deleting all nulls or duplicates without understanding grain.",
    "fields": [
      [
        "issues",
        "Observed quality issues",
        "Missing values, duplicates, invalid codes, anomalies"
      ],
      [
        "rules",
        "Validation rules",
        "Business rules, ranges, keys and consistency checks"
      ],
      [
        "transforms",
        "Preparation plan",
        "Type conversions, joins, missing-value treatment, audit trail"
      ],
      [
        "qualityLimits",
        "Residual limitations",
        "What cannot be fixed or verified?"
      ]
    ],
    "task": "Propose a data quality assessment and preparation plan. For each issue explain evidence, rule, impact, recommended treatment, validation test and trade-offs. Do not silently impute or delete records. Provide before/after checks and a reproducible transformation plan, not invented results.",
    "checks": [
      "I justified missing-value and duplicate handling.",
      "I documented transformations and retained the raw source.",
      "I know how to test preparation results."
    ],
    "quiz": [
      "A null shipping date is found. What should you do first?",
      [
        "Replace with today's date",
        "Delete the record",
        "Investigate what a null means in the business process"
      ],
      2,
      "The appropriate treatment depends on context."
    ]
  },
  {
    "title": "Business understanding",
    "icon": "03",
    "tag": "Frame",
    "goal": "Connect the dashboard to real users, questions and decisions.",
    "lesson": "Start with decisions, not charts. An operational dashboard supports frequent action, a strategic dashboard tracks goals, and an analytical dashboard supports exploration. Define stakeholders, scope and success criteria.",
    "example": "A regional manager needs to identify declining stores and investigate causes, not simply see every sales column.",
    "mistake": "Using 'show all data' as a dashboard objective.",
    "fields": [
      [
        "audience",
        "Audience and role",
        "Who uses the dashboard and what do they know?"
      ],
      [
        "objective",
        "Decision and objective",
        "Which action should the dashboard support?"
      ],
      [
        "questions",
        "Analytical questions",
        "List specific questions the dashboard must answer"
      ],
      [
        "scope",
        "Scope and success criteria",
        "Frequency, boundaries, decision deadlines, success"
      ]
    ],
    "task": "Challenge and refine the audience, business objectives and analytical questions. Map each question to a decision and data needed. Flag questions that cannot be answered by the available data. Recommend a dashboard type and scope with rationale.",
    "checks": [
      "I named the audience and decisions.",
      "My analytical questions are specific and answerable.",
      "I defined what success looks like."
    ],
    "quiz": [
      "Which is the strongest dashboard objective?",
      [
        "Use five chart types",
        "Help store managers identify weekly stockouts and prioritize replenishment",
        "Display every field"
      ],
      1,
      "An effective objective names a user, decision and action."
    ]
  },
  {
    "title": "Exploratory analysis",
    "icon": "04",
    "tag": "Explore",
    "goal": "Investigate patterns before choosing what deserves dashboard space.",
    "lesson": "EDA uses distributions, summaries, comparisons, trends and relationships to uncover insights and test assumptions. Compare at the correct grain and consider sample size, missingness, confounders and seasonality.",
    "example": "Monthly sales may rise because there are more orders or because average order value rises. Separate the drivers before concluding.",
    "mistake": "Interpreting correlation as causation or claiming results without running an analysis.",
    "fields": [
      [
        "hypotheses",
        "Questions and hypotheses",
        "What patterns do you expect? What alternatives exist?"
      ],
      [
        "analyses",
        "Analysis plan",
        "Groups, distributions, comparisons and time series"
      ],
      [
        "findings",
        "Verified findings",
        "Record only results you actually computed; include evidence"
      ],
      [
        "caveats",
        "Caveats",
        "Confounders, sampling, missingness, uncertainty"
      ]
    ],
    "task": "Design an EDA plan tied to the business questions. Recommend summaries, grouping, exploratory charts and checks. Provide reproducible steps or code suited to my selected platform if helpful. Label hypotheses separately from findings; never claim to have run analysis without actual data or execution. Suggest ways to verify my recorded findings.",
    "checks": [
      "I distinguished hypotheses from measured findings.",
      "I checked denominators, grain and sample sizes.",
      "I avoided causal claims without evidence."
    ],
    "quiz": [
      "Two metrics move together. What can you conclude?",
      [
        "One causes the other",
        "They may be associated; causality needs more evidence",
        "The relationship is always stable"
      ],
      1,
      "Association alone does not establish causality."
    ]
  },
  {
    "title": "Metrics & KPIs",
    "icon": "05",
    "tag": "Measure",
    "goal": "Choose meaningful measures with unambiguous calculation rules.",
    "lesson": "A metric measures something; a KPI is a metric tied to a priority objective, often with a target or benchmark. Specify aggregation, numerator, denominator, units, time window and filter behavior.",
    "example": "Return rate = returned eligible orders / eligible orders, over the same defined period. Averaging regional rates may be misleading.",
    "mistake": "Summing percentages or inventing a target without stakeholder evidence.",
    "fields": [
      [
        "metrics",
        "Candidate metrics and KPIs",
        "Names and linked business questions"
      ],
      [
        "formulas",
        "Calculation definitions",
        "Formula, grain, aggregation, denominator, units"
      ],
      [
        "targets",
        "Targets and thresholds",
        "Known targets or clearly mark unknown"
      ],
      [
        "metricTests",
        "Validation cases",
        "Edge cases, zero denominator, sample reconciliation"
      ]
    ],
    "task": "Review candidate metrics and KPIs against objectives. For each give business purpose, exact formula, required fields, grain, aggregation, time window, unit, filter behavior, limitations and validation cases. Distinguish KPIs from ordinary metrics. Flag unavailable fields and do not invent targets.",
    "checks": [
      "Each KPI links to an objective.",
      "I verified formulas and denominators.",
      "I recorded target provenance or marked it unknown."
    ],
    "quiz": [
      "How should a total return rate usually be computed across regions?",
      [
        "Average regional percentages without weights",
        "Sum returned orders divided by sum eligible orders",
        "Sum the regional rates"
      ],
      1,
      "The ratio of totals respects different denominators."
    ]
  },
  {
    "title": "Visualization selection",
    "icon": "06",
    "tag": "Encode",
    "goal": "Match each question to the appropriate visual encoding.",
    "lesson": "Position on a common scale generally supports precise comparisons. Bars compare categories, lines show ordered trends, scatterplots show associations and histograms show distributions. Use color sparingly and avoid misleading axes.",
    "example": "Use sorted horizontal bars to compare regions, a line chart for monthly trends, and a scatterplot for cost versus profit.",
    "mistake": "Choosing 3D pie charts for precise comparisons or truncating a bar baseline.",
    "fields": [
      [
        "mapping",
        "Question-to-chart mapping",
        "Question → chart → metric/dimensions"
      ],
      [
        "encodings",
        "Encodings and aggregation",
        "Axes, color, scale, labels, aggregation"
      ],
      [
        "alternatives",
        "Alternatives and rationale",
        "Why this chart rather than another?"
      ],
      [
        "chartRisks",
        "Visual risks",
        "Misleading scales, clutter, accessibility"
      ]
    ],
    "task": "Critique my chart choices. Return a mapping of question, chart type, fields, encodings, aggregation, scale, sorting, labels and rationale. Offer one alternative where appropriate and explain trade-offs. Flag misleading encodings and recommend accessible color choices.",
    "checks": [
      "Every chart answers a specific question.",
      "I can justify chart choices and scales.",
      "Color is not the only channel for meaning."
    ],
    "quiz": [
      "Which chart is usually best for monthly trends?",
      [
        "A line chart with ordered time",
        "A pie chart with one slice per month",
        "A 3D exploded donut"
      ],
      0,
      "A line chart encodes progression along an ordered time axis."
    ]
  },
  {
    "title": "Dashboard design",
    "icon": "07",
    "tag": "Compose",
    "goal": "Create a coherent information hierarchy and layout.",
    "lesson": "Design for scanning: show the highest-priority information first, group related visuals, use whitespace, clear labels, consistent formats and accessible contrast. Choose a layout appropriate to the screen and audience.",
    "example": "Top row: three headline KPIs; middle: trend and comparison; bottom: detailed breakdown. This is a starting point, not a universal rule.",
    "mistake": "Filling every available space with visuals or making decorative color compete with data.",
    "fields": [
      [
        "layout",
        "Layout and hierarchy",
        "Sections, priority, placement and screen size"
      ],
      [
        "style",
        "Visual language",
        "Color palette, typography, spacing, accessibility"
      ],
      [
        "story",
        "Narrative / reading order",
        "What should the user understand first, next, last?"
      ],
      [
        "wireframe",
        "Wireframe description",
        "Sketch or describe the layout and labels"
      ]
    ],
    "task": "Review my dashboard blueprint and propose a text wireframe, reading order and responsive layout. Explain hierarchy, spacing, consistent formatting, accessible contrast and why each visual belongs. Keep decoration subordinate to data. Do not build the dashboard yet.",
    "checks": [
      "I prioritized the audience's main decision.",
      "My layout groups related information.",
      "I checked contrast and readability."
    ],
    "quiz": [
      "What should determine the most prominent dashboard area?",
      [
        "The most colorful chart",
        "The user's most important decision or information need",
        "The longest table"
      ],
      1,
      "Visual hierarchy should follow user priorities."
    ]
  },
  {
    "title": "Interactivity",
    "icon": "08",
    "tag": "Connect",
    "goal": "Design interactions that support exploration without confusion.",
    "lesson": "Filters narrow scope; drill-down changes granularity; cross-filtering links views; tooltips add context. Specify defaults, scope, reset, empty states and keyboard-accessible alternatives.",
    "example": "Selecting a region updates regional trends and detail tables while an overall benchmark remains clearly labeled as unfiltered.",
    "mistake": "Adding interactions without defining which visuals or metrics they affect.",
    "fields": [
      [
        "filters",
        "Filters and defaults",
        "Fields, default values, scope and reset"
      ],
      [
        "drills",
        "Drill-down and navigation",
        "Hierarchy, cross-filter behavior, tooltips"
      ],
      [
        "states",
        "Interaction states",
        "Empty results, loading, errors, keyboard access"
      ],
      [
        "interactionTests",
        "Interaction tests",
        "Expected responses for sample selections"
      ]
    ],
    "task": "Specify each interaction, its source, target, filter scope, default, reset behavior and edge cases. Identify misleading cross-filtering and conflicts. Provide test scenarios including empty results and accessibility.",
    "checks": [
      "I defined filter scope and defaults.",
      "I documented reset and empty states.",
      "I have interaction test cases."
    ],
    "quiz": [
      "A region filter should affect only some visuals. What is essential?",
      [
        "Hide the filter",
        "Make scope clear and test affected and unaffected visuals",
        "Apply it randomly"
      ],
      1,
      "Users must understand which values are in scope."
    ]
  },
  {
    "title": "Implementation",
    "icon": "09",
    "tag": "Build",
    "goal": "Translate validated decisions into a platform-specific implementation plan.",
    "lesson": "Implementation is a translation of requirements, not a substitute for design. Maintain data preparation, model relationships, calculation definitions, visual specifications and test cases. Build outside this learning site.",
    "example": "In Power BI, define relationships and DAX measures before configuring visuals. In a web dashboard, separate data processing from rendering.",
    "mistake": "Asking AI to create a complete dashboard before validating the requirements.",
    "fields": [
      [
        "environment",
        "Implementation environment",
        "Tool version, libraries, available data source"
      ],
      [
        "requirements",
        "Implementation constraints",
        "Refresh, performance, hosting, permissions"
      ],
      [
        "deliverable",
        "Desired deliverable",
        "Report file, code, instructions, prototype"
      ],
      [
        "buildNotes",
        "Build notes / results",
        "Record what was actually implemented and changed"
      ]
    ],
    "task": "Create a platform-specific implementation plan using validated requirements from earlier stages. Provide concrete step-by-step instructions, calculations or code where appropriate, dependencies, data model, charts, layout, interactions and test cases. Identify assumptions and missing inputs. Do not fabricate data or claim the artifact is already built.",
    "checks": [
      "I reconciled implementation with the blueprint.",
      "I verified generated calculations or code.",
      "I built or documented the dashboard externally."
    ],
    "quiz": [
      "What should an implementation prompt primarily use?",
      [
        "Only a screenshot of a fashionable dashboard",
        "Validated objectives, data, measures, charts and layout",
        "A request to make it impressive"
      ],
      1,
      "Implementation should be traceable to validated requirements."
    ]
  },
  {
    "title": "Evaluation & refinement",
    "icon": "10",
    "tag": "Validate",
    "goal": "Assess accuracy, usability, accessibility and decision usefulness.",
    "lesson": "Validate against independent calculations, test edge cases and ask representative users to complete realistic tasks. Evaluate comprehension, performance, accessibility and whether the dashboard supports decisions. Document revisions.",
    "example": "Recalculate total revenue from source rows, test a zero-result filter and ask a peer to identify the worst-performing region without hints.",
    "mistake": "Treating attractive visuals or AI approval as proof of correctness.",
    "fields": [
      [
        "accuracy",
        "Accuracy evidence",
        "Reconciliation, expected vs actual, filter checks"
      ],
      [
        "usability",
        "Usability and accessibility",
        "User tasks, observations, contrast, keyboard use"
      ],
      [
        "revisions",
        "Issues and revisions",
        "Severity, evidence, fixes and retest results"
      ],
      [
        "reflection",
        "Final reflection / link",
        "Dashboard location, limitations, lessons learned"
      ]
    ],
    "task": "Act as a critical dashboard reviewer. Design or review an evaluation rubric for accuracy, business alignment, visual clarity, accessibility, interactions and performance. Separate observed evidence from untested claims, prioritize revisions and propose retests. Do not certify results you cannot inspect.",
    "checks": [
      "I reconciled key figures with the source.",
      "I tested interactions and representative user tasks.",
      "I recorded limitations, revisions and reflection."
    ],
    "quiz": [
      "What is the strongest evidence a dashboard is correct?",
      [
        "AI says it looks good",
        "Its colors are consistent",
        "Independent reconciliation and tested expected results"
      ],
      2,
      "Correctness requires evidence, not appearance or AI endorsement."
    ]
  }
];
export const samples = {
  "Retail orders": [
    [
      "Order_ID",
      "Order_Date",
      "Region",
      "Product",
      "Quantity",
      "Unit_Price",
      "Unit_Cost",
      "Status"
    ],
    [
      1001,
      "2026-01-05",
      "North",
      "Keyboard",
      2,
      45,
      25,
      "Delivered"
    ],
    [
      1001,
      "2026-01-05",
      "North",
      "Mouse",
      1,
      20,
      10,
      "Delivered"
    ],
    [
      1002,
      "2026-01-12",
      "South",
      "Monitor",
      1,
      180,
      120,
      "Delivered"
    ],
    [
      1003,
      "2026-02-02",
      "East",
      "Mouse",
      3,
      20,
      10,
      "Returned"
    ],
    [
      1004,
      "2026-02-08",
      "West",
      "Keyboard",
      1,
      45,
      25,
      "Pending"
    ],
    [
      1005,
      "2026-03-03",
      "North",
      "Monitor",
      2,
      180,
      120,
      "Delivered"
    ],
    [
      1006,
      "2026-03-12",
      "South",
      "Mouse",
      null,
      20,
      10,
      "Delivered"
    ],
    [
      1007,
      "2026-03-14",
      "East",
      "Keyboard",
      2,
      45,
      25,
      "Delivered"
    ]
  ],
  "Campus energy": [
    [
      "Building",
      "Date",
      "Energy_kWh",
      "Occupancy",
      "Outdoor_C"
    ],
    [
      "Library",
      "2026-01-05",
      340,
      180,
      12
    ],
    [
      "Lab",
      "2026-01-05",
      520,
      90,
      12
    ],
    [
      "Library",
      "2026-02-05",
      310,
      160,
      15
    ],
    [
      "Lab",
      "2026-02-05",
      490,
      95,
      15
    ],
    [
      "Library",
      "2026-03-05",
      280,
      200,
      18
    ],
    [
      "Lab",
      "2026-03-05",
      null,
      105,
      18
    ]
  ],
  "Help desk tickets": [
    [
      "Ticket_ID",
      "Opened",
      "Category",
      "Priority",
      "Resolution_hours",
      "Status"
    ],
    [
      1,
      "2026-01-02",
      "Access",
      "High",
      2,
      "Closed"
    ],
    [
      2,
      "2026-01-04",
      "Network",
      "Medium",
      8,
      "Closed"
    ],
    [
      3,
      "2026-02-03",
      "Software",
      "Low",
      24,
      "Closed"
    ],
    [
      4,
      "2026-02-05",
      "Access",
      "High",
      null,
      "Open"
    ],
    [
      5,
      "2026-03-02",
      "Network",
      "High",
      4,
      "Closed"
    ],
    [
      6,
      "2026-03-03",
      "Software",
      "Medium",
      12,
      "Closed"
    ]
  ]
};
