# DEBUGGING DETECTIVE: AN INTERACTIVE AI PROGRAMMING MENTOR
## Master Milestone Specification & Design Documentation (Weeks 1 – 5)

**Track**: Programming Mentor | **Domain**: Python Programming Education | **Core Principle**: User Control and Agency

---

HUMAN-AI INTERACTION (HCAI) TERM PROJECT REPORT

DEBUGGING DETECTIVE

An Interactive AI Programming Mentor for University Education
Master Milestone Specification & Design Documentation (Weeks 1 – 5)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


| Project Track | Programming Mentor |
| --- | --- |
| Application Domain | Python Programming Education |
| Core HAI Principle | User Control and Agency |
| Integrated Milestones | Milestone 1 (Weeks 1&2), Milestone 2 (Weeks 3&4), Milestone 3 / Phase 1 (Week 5) |
| Implementation Stack | React + TypeScript (AI Studio), FastAPI Backend Proxy, Groq / Gemini Dual Engine |
| Evaluation Status | 40/40 Benchmark Cases Verified, Dual Backend Live Tested, Prototype Deployed |



# Executive Summary & Project Progression


| ★  CORE PEDAGOGICAL MISSION "Debugging Detective" rejects the 'code-generation crutch' where AI immediately writes code for students. Instead, it scaffolds metacognitive debugging mastery by enforcing User Control and Agency at every touchpoint. Students investigate hypotheses, run targeted diagnostic probes, choose progressive assistance levels (1: Probes, 2: Hints, 3: Pseudocode, 4: Solution), and maintain sovereign control over their learning trajectory. |
| --- |


This master documentation consolidates five weeks of Human-AI Interaction research, iterative design, empirical user persona mapping, synthetic dataset curation, and end-to-end full-stack software development. The project addresses the critical pedagogical challenge faced by university computer science students: understanding the root causes of Python syntax, runtime, and logical errors without becoming cognitively dependent on automated code generators.


## Five-Week Milestone Evolution Matrix


| Phase / Week | Milestone Focus | Key Deliverables & Empirical Outcomes |
| --- | --- | --- |
| Weeks 1 & 2<br>(Milestone 1) | Concept Exploration & Scoping | Comparative prototyping (ChatGPT vs. Gemini); selection of 'The Detective’s Case File' / Hypothesis Board paradigm; establishment of User Control & Agency as core design principle. |
| Week 3<br>(Milestone 2A) | Users, Personas & Benchmark Data | Three grounded student personas (Omar, Maya, Daniel); 6-dimensional bias/inclusion audit; generation of 40-case synthetic Python debugging benchmark dataset across 4 failure domains. |
| Week 4<br>(Milestone 2B) | Journey Maps & Objectives | Four-stage user journey maps; 4 quantitative measurable objectives (progression, independent completion, agency rating, latency); 4-tier HAI Principle Ladder for User Control & Agency. |
| Week 5<br>(Milestone 3) | System Architecture & Flow Design | End-to-end conversation flow state machine; human handover policy; full-stack architecture; Shneiderman’s 8 Golden Rules compliance; staged Google AI Studio build prompts. |
| Backend Implementation | Dual-Provider API Proxy | FastAPI backend (/health, /debug) featuring resilient fallback between Groq (gpt-oss-120b) and Gemini (gemini-3.8-flash) with token security and conversation memory. |


PART I: MILESTONE 1 — PROJECT FOUNDATIONS & CONCEPT EXPLORATION (WEEKS 1 & 2)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An Interactive Programming Mentor


# 1. Project Overview

Debugging Detective is an interactive AI programming mentor designed for university students who understand basic Python but struggle to diagnose errors independently. Instead of immediately returning corrected code, the chatbot helps learners investigate likely causes, run small diagnostic tests, interpret evidence, and apply their own fixes.

The design is guided by User Control and Agency: students can choose which explanation or hypothesis to explore and how much assistance they want. The initial prototype will focus on common Python debugging scenarios rather than training a language model from scratch.


# 2. Target User and Problem

Target users are university students who have learned basic Python syntax—including loops, functions, and lists—but find runtime errors and tracebacks difficult to interpret.

Common behaviors the project aims to address include:

- Copying a traceback into a search engine or general-purpose AI tool and accepting a fix without understanding it.
- Changing code randomly until the error disappears.
- Giving up when an error message seems unfamiliar or intimidating.
These behaviors can prevent learners from building a useful mental model of program state and from developing independent debugging skills. Debugging Detective aims to make the reasoning process visible and manageable.


# 3. Concept Draft A — Guided Diagnosis (ChatGPT)

Core idea: a question-first debugging mentor that guides the student through a sequence of diagnostic questions and progressive hints.


## Proposed interaction flow

The student submits a Python code snippet and the error message or traceback.

The chatbot identifies the likely error location and asks one focused diagnostic question.

The student chooses an assistance level, such as a small hint, a conceptual explanation, or a more direct suggestion.

The student proposes and applies a fix.

The chatbot reviews the attempt, explains the underlying cause, and suggests a test to verify the fix.


## Strengths

- Simple interaction model that is feasible to prototype and evaluate.
- Encourages students to reason about the cause instead of immediately copying corrected code.
- Allows assistance to be adapted to the learner's needs.

## Weaknesses

- A question-first flow may feel slow when the error is simple or obvious.
- Students who are completely stuck may not know how to answer an open diagnostic question.
- The chatbot may misidentify the cause when the submitted context is incomplete.

# 4. Concept Draft B — The Detective’s Case File (Gemini)

Core idea: a hypothesis-board model that presents a small set of plausible causes as selectable “suspects.” The student chooses what to investigate, runs a targeted diagnostic probe, interprets the evidence, and applies a fix.


## Proposed interaction flow

Case intake: the student submits the broken Python code and traceback.

Case summary: the chatbot explains the error in plain language and displays three plausible hypotheses.

Hypothesis selection: the student selects a hypothesis or enters a personal hypothesis.

Diagnostic probe: the chatbot suggests a small experiment or print statement rather than immediately providing a fix.

Evidence evaluation: the student reports the result and the chatbot helps interpret it.

Independent remedy: the student applies a fix and tests the updated code.

Case closure: the chatbot validates the result and asks for a one-sentence reflection on the root cause.


## User control and assistance levels

- Level 1 — Diagnostic probes: guiding questions or small debugging experiments.
- Level 2 — Conceptual hint: explain the relevant Python concept without giving the exact fix.
- Level 3 — Pseudocode / skeleton: reveal the structure of the solution without immediately supplying complete code.
- Level 4 — Reveal solution: provide a direct correction, then ask the learner to explain the change.

## Handling missing context and uncertainty

- If code or a traceback is missing, ask the student to provide the relevant snippet and error details.
- For a logic error without a traceback, request an expected-versus-actual example, including input, expected output, and actual output.
- For complex or multi-file errors, acknowledge uncertainty and ask the student to isolate the relevant file or function.

## Strengths

- Hypotheses give students a clear starting point and may reduce the cognitive load of beginning a debugging task.
- Students actively select a line of investigation and gather evidence before changing code.
- Explicit assistance levels make the learner’s control over support visible.

## Weaknesses

- Incorrect or weak hypotheses could misdirect the investigation.
- Selecting a hypothesis may add friction for students who prefer an immediate answer.
- Large scripts or missing runtime context may make reliable diagnosis difficult.

# 5. Side-by-Side Comparison


| Criterion | Concept A: Guided Diagnosis | Concept B: Hypothesis Board |
| --- | --- | --- |
| Starting point | One focused diagnostic question | Three selectable hypotheses |
| Student role | Answers questions and tries a fix | Chooses a hypothesis and runs a probe |
| Cognitive support | Step-by-step conversational guidance | Structured suspects reduce the blank-page problem |
| User control | Chooses the assistance level | Chooses hypothesis and one of four assistance levels |
| Distinctiveness | Familiar guided-tutoring pattern | Case-file metaphor and hypothesis board |
| Implementation effort | Lower; mainly conversational logic | Moderate; hypothesis generation and possible card UI |
| Main risk | May feel slow or overly Socratic | Hypotheses may be inaccurate or misleading |



# 6. Selected Direction and Rationale

If we selected one direction we will find that :-

Selected direction: Concept B — The Detective’s Case File, implemented initially as a simplified hypothesis-board workflow.

This direction is selected because it gives the student a concrete starting point, makes the investigation process visible, and offers a distinctive interaction model while supporting User Control and Agency. To keep the project feasible, the first version will use a limited set of common Python errors and a text-first interface. A graphical suspect-card interface can be added if time permits.

The design should not present three hypotheses merely to fill a fixed number of slots. Hypotheses must be plausible given the code and error message; when the evidence is insufficient, the chatbot should ask for more context or explicitly state its uncertainty.

In reality, however, we found that each approach has its own distinct advantages; therefore, we decided to adopt a hybrid approach that combines elements from both.


# 7. Example Interaction

Student code:

def calculate_averages(data):
    averages = []
    for i in range(len(data) + 1):
        avg = sum(data[i]) / len(data[i])
        averages.append(avg)
    return averages

Reported error: IndexError: list index out of range on the line that accesses data[i].

Debugging Detective: “The error means the program tried to access a list position that does not exist. One possible cause is that the loop goes one step beyond the final valid index. Let’s test that hypothesis before changing the code.”

Diagnostic probe:

print(f"Current index i is: {i}, length of data is: {len(data)}")

If the student observes i == len(data) at the crash, the chatbot explains that valid indices range from 0 to len(data) - 1, then asks the student to revise the loop bound and test the function.

Technical note: an empty inner list would normally cause ZeroDivisionError at the division step, rather than explain the reported IndexError. The chatbot should therefore rank hypotheses according to the evidence instead of treating every suggestion as equally likely.


# 8. Evaluation Plan

The prototype can be evaluated using a small, predefined set of Python debugging tasks.

- Debugging success: percentage of tasks for which the student reaches a correct, tested fix.
- Assistance usage: number and level of hints requested before a successful fix.
- Independent transfer: percentage of participants who solve a new, structurally similar debugging problem without using the two highest assistance levels.
- Uncertainty handling: whether the chatbot requests missing information rather than confidently presenting unsupported diagnoses.
The proposed Independent Transfer Rate (ITR) is a longer-term outcome: the percentage of students who solve a novel, structurally similar Python error (for example, transferring from an IndexError in lists to a KeyError in dictionaries) within seven days without requesting Level 3 or Level 4 assistance. If the project timeline does not allow a seven-day follow-up, a shorter controlled transfer test can be used.

PART II: MILESTONE 2 (PART A) — USERS, PERSONAS & BENCHMARK DATASET (WEEK 3)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 1. Project Overview

Debugging Detective is an interactive programming mentor designed for university students who know basic Python but sometimes struggle to identify, understand, and fix errors in their programs.

Unlike tools that immediately generate corrected code, Debugging Detective acts as a consultant that students can turn to whenever they encounter a problem. Students submit their code along with the relevant output or error message and work with the mentor to understand the problem and reach a solution.

The system combines two complementary interaction paths:

- Conversational Mentoring: Students discuss the problem with the chatbot, receive explanations, explore possible causes, and request hints at different levels.
- Hypothesis-Based Investigation: Students select a suitable debugging template or hypothesis from a structured set of possibilities and investigate the problem through guided steps.
Students remain in control of the interaction. They can choose their preferred path, adjust the level of assistance, and switch approaches whenever needed.

The project focuses initially on common Python syntax errors, runtime errors, and logical errors. Its purpose is to support independent debugging and understanding rather than simply producing working code.


## 2. Fictional User Personas

The following personas are fictional design profiles. They do not represent real individuals, and no real user data has been used to create them.


## Persona 1: Omar Hassan — Below-Typical Technical Level

Background: Omar is a fictional first-year university student studying computer science. He has learned basic Python concepts, including variables, conditions, loops, and lists, but he still finds it difficult to interpret error messages and understand why his code fails.

Technical Level: Below typical for the intended user group.

AI Experience: Novice AI user. He has tried a general-purpose chatbot a few times but is unfamiliar with how to ask useful technical questions or evaluate AI-generated answers.

Cultural Background: Egyptian; grew up in a primarily Arabic-speaking environment and is more comfortable discussing difficult concepts in Arabic.

Accessibility Need: Omar has difficulty distinguishing some colors. The interface should not communicate error severity, selection, or success through color alone. It should also use readable text, clear labels, and recognizable icons.

Goals:

- Understand Python errors using simple explanations.
- Learn how to identify the cause of a bug.
- Fix problems without copying a complete solution every time.
- Feel comfortable asking for help when he is stuck.
Pain Points:

- Tracebacks contain unfamiliar technical terms.
- Open-ended questions can be difficult when he has no idea where to begin.
- Long explanations can overwhelm him.
- He may accept an AI suggestion without knowing whether it is correct.
Expected System Support:

- Plain-language explanations.
- A hypothesis/template path that provides a clear starting point.
- Short diagnostic steps and examples.
- Adjustable assistance levels.
- Text labels and symbols that do not rely on color alone.
Relevant Design Decision: The system should allow Omar to start with a structured template instead of requiring him to formulate a diagnostic hypothesis independently.


## Persona 2: Maya Chen — Typical Technical Level

Background: Maya is a fictional second-year university student who understands fundamental Python programming and can usually write small functions and work with lists and dictionaries. However, debugging becomes difficult when the program produces an unexpected result or when several possible causes exist.

Technical Level: Typical for the intended user group.

AI Experience: Novice AI user. She occasionally uses AI assistants but is not confident about checking their explanations or recognizing when their suggestions are incorrect.

Cultural Background: Chinese; studies in an international university environment and is accustomed to learning from materials written in English.

Goals:

- Understand why her code produces an unexpected result.
- Receive useful hints without losing control of the problem-solving process.
- Learn debugging techniques that can be reused in future assignments.
- Complete programming tasks efficiently while improving her skills.
Pain Points:

- Generic AI tools sometimes provide complete solutions too early.
- She may not know which debugging strategy is appropriate.
- Long conversations can become difficult to follow.
- She needs a balance between explanation and efficiency.
Expected System Support:

- A conversational path for discussing the code and exploring possible causes.
- A hypothesis-based path when she needs more structure.
- The ability to switch between paths.
- Short explanations followed by practical tests.
- A way to request more or less assistance at any time.
Relevant Design Decision: The system should offer both interaction paths without forcing Maya to follow one fixed workflow.


## Persona 3: Daniel Okafor — Advanced Technical Level

Background: Daniel is a fictional third-year computer science student who is comfortable with Python functions, data structures, and common runtime errors. He can usually debug simple problems independently but sometimes struggles with complex logical errors, edge cases, and unexpected interactions between functions.

Technical Level: Advanced relative to the intended user group.

AI Experience: Experienced AI user. He regularly uses AI coding assistants and understands that their answers may be incomplete or incorrect.

Cultural Background: Nigerian; studies in a multicultural academic environment and regularly collaborates with students from different backgrounds.

Goals:

- Diagnose difficult problems efficiently.
- Compare plausible explanations for a bug.
- Validate hypotheses through small experiments.
- Avoid unnecessary explanations of concepts he already understands.
- Improve his debugging strategy for unfamiliar problems.
Pain Points:

- Basic tutorials can feel repetitive.
- Generic chatbots may confidently suggest incorrect causes.
- Long, sequential conversations can slow down simple investigations.
- He needs to distinguish evidence-based explanations from speculation.
Expected System Support:

- Concise technical explanations.
- Direct access to hypothesis templates and diagnostic tests.
- The option to skip introductory explanations.
- Clear acknowledgment of uncertainty.
- The ability to request a deeper explanation when needed.
Relevant Design Decision: The system should allow Daniel to move directly to hypothesis testing or request advanced assistance without forcing him through beginner-level steps.


## 3. Bias-Check Notes

The team reviewed the proposed personas and interaction concept to identify possible stereotypes, exclusions, and assumptions.


## 3.1 Names and Cultural Backgrounds

Potential issue: Cultural backgrounds may be incorrectly associated with technical ability, confidence, or AI proficiency.

Review: The personas have different fictional cultural backgrounds, but their technical levels and AI experience are specified independently.

Change made: Cultural background is included only as context for considering language and learning preferences. It is not used to explain programming ability, intelligence, motivation, or technical performance.


## 3.2 Technical Ability and AI Experience

Potential issue: A student with limited programming experience might automatically be assumed to have limited AI experience, while an advanced programmer might be assumed to use AI effectively.

Review: Technical ability and AI familiarity are treated as separate characteristics.

Change made: The personas include two novice AI users at different technical levels, while the advanced persona has more experience using AI tools. These are individual fictional profiles, not general claims about students at those levels.


## 3.3 Accessibility and Interface Design

Potential issue: A color-dependent interface could make important information difficult to interpret for users with color-vision deficiencies.

Review: The design was checked for reliance on color alone to communicate errors, selected options, or successful completion.

Change made: The proposed interface will use text labels, icons, clear contrast, and other visual cues in addition to color. Keyboard accessibility and readable text should also be considered during implementation.


## 3.4 Language and Cultural Inclusion

Potential issue: A system that relies exclusively on complex English explanations may create unnecessary difficulty for students who are less comfortable with technical English.

Review: The target users may have different language preferences and levels of familiarity with technical terminology.

Change made: The design should favor clear, plain-language explanations and avoid unnecessary jargon. Arabic-language support may be considered if it is feasible within the project scope.


## 3.5 Different Learning Preferences

Potential issue: A single fixed interaction style may not suit every learner. A question-first approach may overwhelm some students, while a rigid template may frustrate others.

Review: The two proposed interaction paths were compared against the needs of all three personas.

Change made: The system will provide both conversational mentoring and hypothesis-based investigation. Users can select the approach they prefer and switch approaches when necessary.


## 3.6 Assumptions and Limitations

These personas are initial design hypotheses, not evidence collected from real students. Their needs should be reviewed with the teaching assistant or instructor and, if permitted, evaluated through later usability testing.

The team will avoid treating these personas as representative of every student from a particular culture, technical level, or accessibility group.


## 4. Data Source Description


## 4.1 Proposed Data Source

The project will use a small, team-created synthetic dataset of Python debugging cases. The initial target is 40 cases, with the final count reported after the dataset has been created and checked.

The dataset will contain fictional code examples and deliberately constructed programming errors. It will not contain real student submissions, personal information, private repositories, or screenshots containing personal data.


## 4.2 Proposed Dataset Structure

Each debugging case may include the following fields:

- 1. Case ID: A unique identifier for the case.
- 2. Problem Type: Syntax error, runtime error, logical error, or insufficient context.
- 3. Python Code: A short code snippet illustrating the problem.
- 4. Observed Output or Error: The traceback, unexpected output, or missing information.
- 5. Expected Behavior: What the program should do.
- 6. Root Cause: The underlying reason for the error.
- 7. Hypotheses or Template: One or more plausible causes to investigate.
- 8. Diagnostic Probe: A small experiment, print statement, or test that helps distinguish between hypotheses.
- 9. Progressive Hints: Hints that provide increasing levels of assistance.
- 10. Reference Fix and Explanation: A verified solution and a short explanation of why it works.
- 11. Validation Test: A test used to check whether the fix resolves the problem.
Not every field must be shown to the student. Reference fixes and root-cause labels can be used for testing and evaluation.


## 4.3 Initial Dataset Categories

The initial target of 40 cases will be distributed across these categories:


| Category | Planned Number | Examples |
| --- | --- | --- |
| Syntax errors | 10 | Missing colon, incorrect indentation, unmatched parentheses |
| Runtime errors | 12 | IndexError, TypeError, ZeroDivisionError, KeyError |
| Logical errors | 12 | Incorrect conditions, off-by-one errors, incorrect calculations |
| Insufficient-context cases | 6 | Missing code, missing traceback, unclear expected output |
| Total | 40 | — |


These numbers are proposed targets, not claims about an already completed dataset. The distribution may be adjusted after the team reviews the examples.


## 4.4 Why This Data Fits the Programming Mentor Track

The dataset directly supports the project's central task: helping students understand and debug Python programs.

It can be used to:

- Provide realistic but controlled debugging scenarios.
- Test whether the mentor identifies plausible causes.
- Check whether diagnostic probes help distinguish between hypotheses.
- Evaluate progressive assistance and user control.
- Test whether the system asks for additional information when the evidence is insufficient.
- Compare the mentor's explanations and suggested fixes against verified reference answers.
The dataset is intentionally limited to Python to keep the project feasible for a university term.


## 4.5 Source, License, and Permission

The proposed dataset will be created by the project team from scratch using synthetic examples. It will not be copied from private student work or collected from real users.

Because the team creates the dataset, it can document its authorship and specify the conditions under which the team permits its use. The team should record any third-party material separately and verify its license before incorporating it.

The Python language documentation may be consulted as a technical reference for language behavior. The team should follow the applicable terms when using or reproducing third-party material.


## 4.6 Data Quality and Validation

Before using a case as a reference example, the team should:

- Run the code in a suitable Python environment whenever possible.
- Verify that the observed error or output matches the case description.
- Confirm that the reference fix addresses the intended problem.
- Check that the diagnostic probe provides useful evidence.
- Ensure that hypotheses are plausible and not presented as equally likely when the evidence favors one explanation.
- Mark cases with insufficient information so that the expected behavior is to ask for clarification rather than invent a diagnosis.
The dataset will be versioned as it is expanded or corrected. Its final size and composition will be reported based on the cases actually completed and validated.


## 6. Week 3 Check-in Readiness Checklist

Before the check-in, the team should confirm the following:

- Three fictional personas are included at below-typical, typical, and advanced technical levels.
- At least two personas are novice AI users.
- At least one persona has a clearly described accessibility need.
- Cultural backgrounds vary without linking culture to technical ability.
- Bias-check notes describe the reviewed areas, identified risks, and resulting changes.
- The data source is described, including its intended size, structure, license or permission, and relevance to the Programming Mentor track.
- The actual dataset has been created, or its current status is clearly stated without presenting planned cases as completed data.
- Prompt log entries include exact prompts, tool names, actual output summaries, and team changes.
- The team can open the document or run a demonstration during the check-in.
- Every team member can explain the personas, data decisions, and how the design supports User Control and Agency.
Important Note: This document is a design draft. The personas are fictional, the 40-case dataset is a proposed target, and the Week 3 prompt-log entries marked for completion must be updated after the team performs the corresponding work.

PART III: MILESTONE 2 (PART B) — JOURNEYS, OBJECTIVES & HAI PRINCIPLE LADDER (WEEK 4)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 1. Project Overview

Project Name: Debugging Detective — An Interactive Programming Mentor

Target Users: University students who know basic Python but struggle to identify, understand, and fix programming errors.

Selected HAI Principle: User Control and Agency.

Project Goal: To help students debug their Python programs independently by supporting investigation, hypothesis testing, and progressive assistance instead of immediately providing corrected code.

The system supports two complementary interaction paths:

- 1. Conversational Diagnosis: Students discuss their code and debugging problem with the mentor through an iterative conversation.
- 2. Hypothesis Board: Students review possible causes, select hypotheses, run diagnostic probes, and use evidence to identify the root cause.
Students can select their preferred path and assistance level, and switch between paths during an investigation.

The initial prototype will use predefined responses and synthetic debugging cases. Real AI integration will be considered in a later development stage.


## 2. Journey Maps


## Persona 1: Omar Hassan — Below-Typical Technical Level

Profile: Omar is an Egyptian university student who is relatively inexperienced with AI tools. He struggles with Python debugging and has a color-vision accessibility need. He prefers clear explanations, simple language, and structured steps.

Primary Goal: Understand a programming error and fix it without depending entirely on the mentor.


| Journey Stage | User Actions | Pain Points | How User Control & Agency Helps |
| --- | --- | --- | --- |
| Start | Opens Debugging Detective and starts a new investigation. | May not know which information to provide. | The system provides a clear starting point and an optional example. |
| Ask | Submits Python code and the error message, then selects Conversational Diagnosis or Hypothesis Board. | Technical terminology and unfamiliar interfaces may cause confusion. | The user chooses the interaction path and can request a different form of guidance. |
| Understand | Reviews a simple explanation and the first diagnostic hint. | May struggle to understand why an error occurred. | The user controls how much explanation is provided and can request another hint. |
| Act/Fix | Tests a suggested diagnostic step and modifies the code. | May not know whether the change addresses the root cause. | The user performs the investigation and decides whether to apply the proposed fix. |
| Finish | Runs the code again and checks the result. | May finish without understanding the underlying concept. | The system provides a brief explanation and an optional reflection question. |


Accessibility considerations: Do not rely on color alone to communicate status. Use readable text, clear labels, sufficient contrast, and keyboard-accessible controls.


## Persona 2: Maya Chen — Typical Technical Level

Profile: Maya is an international university student with basic Python experience. She is a novice AI user and can usually understand programming concepts but sometimes struggles to identify the cause of logic errors.

Primary Goal: Debug problems efficiently while understanding why the solution works.


| Journey Stage | User Actions | Pain Points | How User Control & Agency Helps |
| --- | --- | --- | --- |
| Start | Opens the application and selects a new investigation. | May be unsure whether to use chat or structured diagnosis. | The system explains both available paths briefly and lets Maya choose. |
| Ask | Submits code, actual output, and expected output. | Describing the problem precisely can be difficult. | The user controls the information provided and can answer clarification questions. |
| Understand | Reviews possible explanations or discusses the problem in chat. | Generic explanations may not address her specific error. | Maya can request a different hint, ask follow-up questions, or switch paths. |
| Act/Fix | Tests a hypothesis and changes the relevant code. | Several possible causes may appear reasonable. | Maya chooses which hypothesis to investigate and evaluates the evidence. |
| Finish | Verifies the output and summarizes the cause. | May accept a correction without understanding it. | The system encourages reflection and lets Maya decide when to finish. |



## Persona 3: Daniel Okafor — Advanced Technical Level

Profile: Daniel is a Nigerian university student with strong Python skills and previous experience using AI tools. He prefers concise guidance, precise diagnostic tests, and minimal unnecessary explanation.

Primary Goal: Diagnose difficult bugs efficiently while retaining control over the debugging process.


| Journey Stage | User Actions | Pain Points | How User Control & Agency Helps |
| --- | --- | --- | --- |
| Start | Opens a new investigation and selects Hypothesis Board. | Basic onboarding may slow him down. | He can start directly with the debugging task and select a preferred assistance level. |
| Ask | Submits code, traceback, and relevant test cases. | The system may lack context about functions or dependencies. | Daniel can supply additional evidence or decline an unsupported diagnosis. |
| Understand | Reviews competing hypotheses and their diagnostic probes. | Obvious hints and generic explanations provide little value. | He can request concise, technical guidance and choose which hypothesis to test. |
| Act/Fix | Runs targeted tests and evaluates evidence. | Incorrect or weak hypotheses waste time. | He can reject hypotheses, add his own, and switch to conversational diagnosis. |
| Finish | Verifies the fix using relevant tests. | A single successful example may not establish correctness. | He chooses the final verification tests and decides when the investigation is complete. |


Journey-map conclusion: The three personas share the same basic workflow, but their preferred explanation depth, interaction path, and level of independence differ. The system should adapt its assistance without removing the user's control.


## 3. Measurable Objectives

The following targets are provisional design goals for the initial prototype. They will be reviewed after usability testing and may be adjusted based on the results.


| ID | Objective and Metric | Target | Measurement Method |
| --- | --- | --- | --- |
| O1 | Diagnostic accuracy: The proportion of diagnosable benchmark cases for which the system identifies the correct root cause. | At least 85% | Test the system against labeled cases in the synthetic debugging dataset. Exclude insufficient-context cases from this denominator and evaluate them separately. |
| O2 | Task completion: The proportion of participants who complete a debugging task and verify the result. | At least 80% | Observe participants performing representative debugging tasks and record successful completion. |
| O3 | User Control and Agency: The proportion of participants who can select an interaction path, change assistance level, and switch paths when needed without moderator intervention. | At least 90% | Use a task checklist during usability testing. Participants must complete the relevant control actions successfully. |
| O4 | Independent problem-solving: The proportion of test tasks completed without revealing the full corrected code. | At least 70% | Record whether participants diagnose and verify a solution using hints or diagnostic steps without requesting or receiving the full solution. |
| O5 | Uncertainty handling: The proportion of insufficient-context benchmark cases in which the system requests relevant missing information instead of asserting an unsupported root cause. | At least 90% | Test the six insufficient-context cases and review the system's responses against predefined expected behaviors. |


Measurement Notes

- O1 and O5 are AI-quality objectives to be evaluated when the diagnostic system is implemented.
- O2 is a usability objective.
- O3 directly measures the selected HAI principle.
- O4 measures whether the system supports independent learning rather than simply supplying answers.
- With only six insufficient-context cases, O5 will have limited statistical resolution. Each case should therefore be inspected individually, and the benchmark should expand as the project develops.
- These are target values, not achieved results. Actual performance must be reported only after testing.

## 4. HAI Principle Ladder — User Control and Agency

The ladder defines progressively stronger forms of user control. Each level includes an observable behavior and a measurable objective.


## Level 1 — Inform

Purpose: Make the system's role and the available choices clear.

System behavior:

- Explain that the mentor helps students investigate errors rather than automatically replacing their code.
- Show the available interaction paths.
- Display the available assistance levels in understandable language.
Linked objective: O2 — Task completion.

Success criterion: At least 80% of participants can start an investigation and identify the available paths without moderator assistance.


## Level 2 — Explain

Purpose: Help students understand the reasoning behind diagnostic suggestions.

System behavior:

- Explain why a hypothesis might fit the observed error.
- Connect diagnostic suggestions to the code and evidence supplied.
- Distinguish verified information from uncertain possibilities.
Linked objective: O1 — Diagnostic accuracy.

Success criterion: The system identifies the correct root cause in at least 85% of diagnosable benchmark cases and provides an explanation consistent with the evidence.


## Level 3 — Allow Control

Purpose: Give users meaningful control over the investigation and the amount of help they receive.

System behavior:

- Allow users to select Conversational Diagnosis or Hypothesis Board.
- Provide adjustable assistance, from diagnostic prompts and conceptual hints to pseudocode and the full solution.
- Allow users to change the assistance level or switch interaction paths during an investigation.
- Let users select, reject, or add hypotheses.
Linked objective: O3 — User Control and Agency.

Success criterion: At least 90% of participants complete the specified control tasks without moderator intervention.


## Level 4 — Enable Feedback

Purpose: Let users evaluate the mentor's suggestions and influence the direction of the investigation.

System behavior:

- Allow users to report that a suggestion is incorrect or unhelpful.
- Let users provide new evidence and revise or reject hypotheses.
- Ask targeted questions when information is missing.
- Support another diagnostic attempt when a proposed fix fails.
Linked objective: O5 — Uncertainty handling.

Success criterion: At least 90% of insufficient-context benchmark cases lead to an appropriate request for missing information rather than an unsupported definite diagnosis.

Ladder Summary


| Level | HAI Capability | Main Objective |
| --- | --- | --- |
| 1 | Inform | O2 — Task completion |
| 2 | Explain | O1 — Diagnostic accuracy |
| 3 | Allow control | O3 — User Control and Agency |
| 4 | Enable feedback | O5 — Uncertainty handling |


O4, independent problem-solving, is a cross-level outcome: it evaluates whether the overall interaction design helps students solve problems without relying on complete solutions.


## 5. Tool Choices


## 5.1 Prototype Interface

Selected tool: Base44

Base44 will be used for the initial web interface and interaction-flow prototype.

The prototype should include:

- Dashboard and new-investigation flow.
- Code and error submission.
- Conversational Diagnosis mode.
- Hypothesis Board with hypotheses, evidence, diagnostic steps, and conclusion.
- Assistance-level controls.
- Saved investigations, where supported by the prototype.
- English and Arabic interface support, including right-to-left layout.
- Accessible text labels and status indicators that do not depend on color alone.
At this stage, the prototype may use predefined responses and mock data. A working AI integration is not assumed.


## 5.2 Dataset and Knowledge Source

Selected format: JSON

The synthetic debugging dataset will serve as the initial benchmark and reference source.

It contains structured cases with code, observed behavior, expected behavior, root causes, hypotheses, diagnostic probes, progressive hints, reference fixes, and validation tests.

The dataset will support:

- Testing the interaction flow with consistent examples.
- Checking diagnostic responses against known cases.
- Providing example hypotheses and hints.
- Evaluating uncertainty handling.
The dataset should not automatically be treated as a complete knowledge base. Its initial purpose is to provide a controlled set of examples for prototyping and evaluation.


## 5.3 AI Model

Initial prototype: No live AI model is required. Predefined responses will be used to test the interface and user journey.

Planned implementation: Evaluate a hosted large language model API for generating conversational explanations, diagnostic hypotheses, and progressive hints. The final provider will be selected after comparing availability, cost, privacy requirements, integration complexity, and output quality.

The implementation must not be described as AI-powered until a real model is connected and tested.


## 5.4 Backend

Initial prototype: Use the capabilities already provided by Base44 for the mock-data workflow.

Planned implementation: A Python backend using FastAPI is a candidate for a later stage. It could receive debugging submissions, retrieve relevant reference cases, call the selected model, and return structured responses to the interface.

This is a proposed future architecture, not an already implemented component.


## 5.5 How Responses Will Be Grounded

The future system should use a controlled process:

- 1. Receive the student's code, observed output or traceback, and expected behavior.
- 2. Check whether enough information is available.
- 3. Retrieve relevant examples from the synthetic dataset or a future verified reference collection.
- 4. Ask the model to generate hypotheses and hints based on the supplied code and relevant evidence.
- 5. Validate generated code or diagnostic suggestions where practical.
- 6. Present uncertainty explicitly and ask for more information when needed.
- 7. Let the student choose the next diagnostic step.
The model should not be allowed to treat a similar dataset example as proof that the student's problem has the same cause. The submitted code and available evidence must remain central to diagnosis.

Tool-Choice Summary


| Component | Initial Choice | Status |
| --- | --- | --- |
| Interface | Base44 | Prototype tool |
| Dataset | Synthetic JSON | Prepared project component; validation results must be documented |
| AI model | Hosted LLM API, provider to be selected | Planned |
| Backend | FastAPI | Candidate for later implementation |
| Reference source | Synthetic debugging dataset | Initial benchmark and reference source |
| Testing | Python validation script and usability tasks | To be run and documented |



## 6. Evaluation Plan

The initial evaluation will combine technical checks and usability testing.

Technical evaluation

- Run the validation script against the synthetic dataset.
- Measure root-cause accuracy on diagnosable cases.
- Check whether the system asks for missing information on insufficient-context cases.
- Inspect the correctness of hypotheses, hints, and suggested fixes.
Usability evaluation

- Ask representative participants to complete debugging tasks using the prototype.
- Observe whether they can choose and change interaction paths.
- Record task completion, assistance-level changes, and independent problem-solving.
- Collect feedback on clarity, accessibility, and perceived control.
Because the personas are fictional design tools, they should not be treated as actual research participants or evidence of real user preferences. Usability claims will be based on actual testing when conducted.


## 8. Week 4 Completion Checklist

- Journey map completed for Omar.
- Journey map completed for Maya.
- Journey map completed for Daniel.
- Each journey includes start, ask, understand, act/fix, finish, pain points, and the role of User Control and Agency.
- At least four measurable objectives defined, including AI quality, UX, and the selected HAI principle.
- HAI Principle Ladder includes Inform, Explain, Allow control, and Enable feedback.
- Each ladder level is linked to a measurable objective.
- Initial and planned tool choices are distinguished clearly.
- The dataset is identified as a reference source and benchmark, not a live AI model.
- Week 4 prompt log is completed using actual tool history.
- The team can open the prototype and demonstrate its current functionality.
- The team can explain which features are implemented, which are simulated, and which are planned.
Milestone 2 outcome: A documented plan connecting the needs of three different learners to measurable objectives, user-control capabilities, and a feasible technical implementation path.

PART IV: MILESTONE 3 — SYSTEM ARCHITECTURE, FLOW DESIGN & BACKEND IMPLEMENTATION (WEEK 5)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


| Project detail | Description |
| --- | --- |
| Track | Programming Mentor |
| Domain | Python Programming Education |
| Core HAI Principle | User Control and Agency |
| Target users | University students who know basic Python but struggle to debug independently |
| Interface prototype | Google AI Studio (React + TypeScript) prototype running on clearly labelled demo responses; it replaces the earlier Base44 prototype |
| Document status | Week 5 deliverable: design specification plus first backend implementation (see Section 3.1 for the status of each component) |
| Backend and model | Python FastAPI backend (mainp.py, api.py); Groq is the primary model provider and Google Gemini the automatic fallback |


Scope note: This document covers the Week 5 deliverables: the conversation flow, the system architecture, the Shneiderman checklist, the first model call from the team's own backend, and the prompt log. The interface prototype runs on demo responses and is not yet connected to the backend. Dataset retrieval, backend input checks, and output validation remain planned. Section 3.1 states the status of every component.


# 1. Week 5 Scope and Design Decisions

This week extends the existing Debugging Detective concept without changing its target users or core HAI principle. The system remains a Python debugging mentor that students consult when they need help. It does not continuously monitor their coding activity.

- Two interaction paths are retained: Conversational Diagnosis and Hypothesis Board.
- The student chooses the path, assistance level, hypothesis to investigate, and whether to continue, switch paths, retry, or finish.
- The system should encourage diagnosis and verification rather than immediately replacing the student's code.
- The synthetic JSON debugging dataset is treated as a reference/benchmark source, not as a model and not as proof that a new case has the same root cause.
- The interface prototype is now built with Google AI Studio (React + TypeScript), replacing the earlier Base44 prototype. The backend is Python with FastAPI. Groq is the primary hosted model provider, with Google Gemini as an automatic fallback.

## 1.1 Design assumptions and boundaries


| Item | Week 5 design decision |
| --- | --- |
| Input | Python code plus traceback/error or observed output; expected behavior is requested especially for logic errors. |
| Supported scope | Common Python syntax, runtime, and logical errors represented by the team's dataset. |
| Missing information | Ask targeted clarification questions; do not invent a diagnosis. |
| Complex cases | Acknowledge limits and recommend an instructor/TA or an official technical source. |
| Model output | Suggestions are hypotheses until supported by the user's evidence and tests. |
| Execution | Do not execute arbitrary submitted code by default. If code execution is added, it requires isolation, resource limits, and a timeout. |



# 2. Conversation Flow Diagram


*Figure 1: Debugging Detective End-to-End Conversation Flow & Transition State Machine*

The flow starts with a clear greeting, then lets the student submit a debugging case and choose one of the two interaction paths. Clarification, recovery, fallback, and human handover are explicit branches.


## 2.1 Conversation stages


| Stage | System behavior | User choices / quick replies |
| --- | --- | --- |
| 1. Greeting | Introduce Debugging Detective as a Python debugging mentor; explain that the student stays in control. | New investigation | My investigations | Help / Example |
| 2. Case intake | Collect code and relevant error/output. For logic errors, request expected and actual behavior and a sample input when useful. | Paste code | Add traceback | Add expected output | Use example |
| 3. Input check | Check whether the information is enough to begin a responsible diagnosis. | Continue | Add missing details | Cancel |
| 4. Choose path | Offer the two project interaction paths with a short explanation. | Conversational Diagnosis | Hypothesis Board |
| 5A. Conversational | Ask one focused question at a time; explain likely causes using the supplied evidence. | Answer question | Show a hint | More detail | Switch to Hypothesis Board |
| 5B. Hypothesis Board | Show only plausible, evidence-related hypotheses; allow selection or user-added hypothesis; propose a diagnostic probe. | Investigate this | Add my hypothesis | Reject | Switch to Conversation |
| 6. Assistance | Apply the selected assistance level without forcing the user to accept a full solution. | Level 1 Probe | Level 2 Conceptual hint | Level 3 Pseudocode | Level 4 Full solution |
| 7. Test and review | Ask the student to run the probe/fix and report the new output. Compare evidence with the hypothesis. | It worked | Still failing | Different result | I need more help |
| 8. Closure | Summarize the root cause, evidence, applied fix, and a verification suggestion. Invite a brief reflection. | Finish case | Try another test | New investigation |



## 2.2 Error recovery, fallback, and handover


| Situation | Recovery behavior | Example message / action |
| --- | --- | --- |
| Code or traceback missing | Identify exactly what is missing and ask for only that information. Keep the investigation state. | “I need the relevant code snippet and the error message to investigate this. You can paste them here or choose Add details.” |
| Logic error with no traceback | Ask for input, expected output, and actual output; do not treat absence of traceback as a system failure. | “This looks like an unexpected-result problem. What input did you use, what did you expect, and what did the program return?” |
| Unclear or conflicting details | Restate the conflict and ask the user to correct or clarify it. Do not continue with a confident diagnosis. | “The code and the reported output do not seem to match. Could you check which version produced this result?” |
| Model/API timeout or unavailable | Retry once when appropriate; preserve the submitted case; then show fallback and offer a non-AI route. | Fallback: “I can’t reach the debugging service right now. Your case details are still here. Please try again, or use the dataset examples / official Python documentation while the service is unavailable.” |
| Low confidence / insufficient evidence after clarification | State what is known and unknown; avoid presenting guesses as facts; recommend human handover if the case remains unresolved. | “I don’t have enough evidence to identify the cause reliably. I can’t confirm a diagnosis. Please ask your instructor/TA or consult the relevant official Python documentation.” |
| Complex or unsupported case | Explain scope boundary (e.g., multi-file, environment/dependency, framework-specific issue) and direct the user to a suitable human or official source. | Offer: Ask instructor/TA | Open official Python documentation | Return to a simpler isolated example |
| User asks for a person | Stop automated diagnosis and present the handover route; do not imply that a message was sent unless an actual contact integration exists. | “This case may need a human review. Please share the code, full traceback, and steps to reproduce it with your instructor or teaching assistant.” |
| Suggested fix fails | Do not repeat the same fix as if successful. Ask for the new output and reopen diagnosis. | “Thanks for testing it. Since the issue remains, let’s use the new output as evidence and reconsider the hypotheses.” |



## 2.3 Human handover policy

- Handover is offered when the user explicitly requests a person, the issue remains unresolved after reasonable clarification/retry, the model cannot support a reliable diagnosis, or the problem is outside the project's Python scope.
- Recommended destinations: course instructor or teaching assistant for course-specific code; official Python documentation for language/API behavior.
- The handover package should include the user's code, full error/output, expected behavior, steps already tried, and the system's uncertainty note—only if the user chooses to copy/share it.
The current design does not assume that the system can email, message, or automatically contact an instructor. Human handover means a clear referral and a user-controlled summary unless a real contact channel is implemented later.


# 3. System Architecture Diagram


*Figure 2: Debugging Detective High-Level Full-Stack System Architecture Diagram*

The diagram shows the architecture as of Week 5. Each component carries a status tag and a border style (solid = implemented, dash-dot = partially implemented, dashed = planned), so status is never conveyed by color alone. The star marks where the core feature, User Control and Agency, lives.


## 3.1 Component responsibilities


| Component | Responsibility | Status at Week 5 design stage |
| --- | --- | --- |
| Interface (Google AI Studio, React) | Dashboard, case submission, two interaction paths, quick replies, assistance controls, feedback, handover notice, investigation history; English/Arabic with RTL and light/dark themes. | Implemented as a prototype on clearly labelled demo (mock) responses. All AI calls go through one service layer prepared to call the backend; the live connection to the FastAPI backend is planned for the next milestone. |
| Python backend (FastAPI) | Receive requests, validate input, maintain investigation context, retrieve reference cases, call model API, apply safeguards, format response. | Partially implemented. Done: POST /debug and GET /health, API-key check, input size limits, conversation history, assistance level sent to the model, Groq-to-Gemini fallback, generic error responses. Planned: input sufficiency checks, dataset retrieval, output validation, structured hypotheses for the Hypothesis Board. |
| Hosted LLM API (Groq primary, Google Gemini fallback) | Generate focused questions, explanations, candidate hypotheses, diagnostic probes, and progressive hints. | Implemented. The first live model call from the team's own backend code was made through Groq (openai/gpt-oss-120b). Gemini is configured as the automatic fallback. |
| Synthetic JSON dataset | Provide labeled examples, root causes, probes, hints, reference fixes, and validation tests for retrieval/testing. | Dataset created according to the team's update; its exact validation status must be reported from the actual validator output. Not yet connected to the backend; retrieval is planned. |
| Safeguards | Check missing context, constrain scope, communicate uncertainty, screen output structure, and prevent unsafe/uncontrolled code execution. | Partially implemented. Done: API-key protection, input length limits, no execution of submitted code, generic error messages, and the level rule given to the model in its instructions. Planned: context sufficiency checks, output validation against the selected level, uncertainty screening. The level rule is not yet verified by backend code. |
| Human/official sources | Provide escalation when the automated mentor cannot responsibly continue. | Implemented in the interface prototype as a referral notice plus a summary the user copies; no automatic external contact. |



## 3.2 Typical request sequence

Student enters a Python debugging case in the interface and chooses an interaction path and assistance level.

The interface sends the case and user choices to the Python backend over an authenticated HTTPS endpoint (the endpoint and its API-key check exist; the interface is not yet connected to it).

The backend validates the input and checks whether required context is present. If not, it returns a clarification request without asking the model to guess.

The backend retrieves relevant examples from the synthetic JSON dataset. Retrieved cases are supporting references only; they do not determine the new case's answer.

The backend sends the student's code, relevant evidence, selected path, assistance level, and carefully selected reference context to the hosted model API.

The backend checks the model response for required structure, unsupported certainty, and alignment with the requested assistance level. If validation fails, it retries safely or returns the fallback.

The backend returns the response and available next actions to the interface. The student decides what to test, whether to change assistance level, switch paths, reject a hypothesis, or finish.

Status of these steps: steps 5 (model request) and 7 (response) are implemented in the backend; steps 3, 4 and 6 (context checks, dataset retrieval, output validation) are planned; step 2 is implemented on the backend side only.


## 3.3 Where User Control and Agency lives

The principle is primarily visible in the interface layer (the AI Studio prototype), because that is where the student makes the choices. The backend must preserve and respect those choices rather than silently overriding them.


| User-control capability | Interface expression | Backend responsibility |
| --- | --- | --- |
| Choose interaction path | Visible Conversational Diagnosis / Hypothesis Board selector. | Keep the selected mode in the request/session and return a response appropriate to it. |
| Choose assistance level | Four explicit levels, from diagnostic probe to full solution. | Respect the requested level; do not reveal a full solution at a lower level. |
| Select/reject/add hypothesis | Selectable hypothesis cards or equivalent controls. | Treat selection as the investigation direction; allow rejection and revised evidence. |
| Switch paths | A visible switch action during the investigation. | Transfer relevant case context without forcing the student to restart. |
| Feedback and correction | Quick replies such as incorrect, unhelpful, still failing, or add evidence. | Use feedback to revise the diagnosis and ask for missing information. |
| Decide when to finish | Finish / continue testing / new investigation controls. | Do not mark the case solved solely because the model suggested a fix. |



## 3.4 First model call from the team's own backend

- What was called: the function call_debugging_detective_ai in mainp.py, exposed through the FastAPI endpoint POST /debug (api.py). A request carries the code, the error, the selected assistance level, and optional conversation history.
- Model path: Groq (openai/gpt-oss-120b) is called first. If Groq fails or returns an empty answer, the backend automatically calls Google Gemini.
- Test case: a short function that loops with range(len(data) + 1) and raises IndexError, submitted at assistance level 1.
- Result: Groq returned a live response that asked diagnostic questions about the data and the loop range and gave no corrected code, which matches Level 1 (diagnostic probes).
- Limits: the Level 1 behavior comes from the instructions sent to the model; backend code does not yet verify that a response stays within the selected level. The interface is not yet connected to this backend.
- Evidence: the team's recording of this response accompanies the check-in.

# 4. Shneiderman's 8 Golden Rules Checklist

The checklist maps each rule to a concrete screen or flow decision. The team verified these decisions against the implemented AI Studio interface prototype (which runs on demo responses); screen names refer to that prototype.


| Rule | Design decision that satisfies it | Screen / flow location |
| --- | --- | --- |
| 1. Strive for consistency | Use the same names for the two paths, the four assistance levels, and recurring actions across Dashboard, New Investigation, Conversation, Hypothesis Board, and My Investigations. Keep button placement and status labels consistent. | Dashboard; New Investigation; both investigation modes. |
| 2. Enable shortcuts | Provide quick replies for common actions and allow experienced users to go directly to Hypothesis Board, add a hypothesis, or choose a higher assistance level without answering unnecessary introductory questions. Shortcuts must remain optional. | Greeting quick replies; path selector; Hypothesis Board; assistance controls. |
| 3. Offer informative feedback | Show clear status after submission, validation, retrieval, model response, retry, and save/finish actions. Explain why information is requested and distinguish hypothesis from verified cause. | Case intake; input check; diagnosis response; retry and closure. |
| 4. Design dialogs that give closure | At case completion, provide a concise summary: reported problem, confirmed cause (or unresolved status), evidence, user-applied change, and verification result. Offer a clear Finish action. | Case closure / investigation summary. |
| 5. Prevent errors and handle them simply | Validate required fields; ask for expected/actual output for logic errors; flag missing traceback/context; do not fabricate a diagnosis; use one retry for transient service failure then fallback. Avoid accidental full-solution disclosure. | Case intake; input validation; uncertainty handling; fallback. |
| 6. Permit easy reversal of actions | Let the user switch interaction paths, change assistance level, reject a hypothesis, edit submitted details, and return to an earlier step without losing the case context. | Conversation and Hypothesis Board controls; investigation state. |
| 7. Support the user's sense of control | Make the user's choices explicit: mode, assistance level, hypothesis, next diagnostic test, retry, handover, and when to finish. The mentor recommends; the student decides. | Core principle across the entire investigation; especially path and assistance controls. |
| 8. Reduce short-term memory load | Keep the submitted code, error, expected/actual behavior, selected hypothesis, prior probes, and results visible in a case summary/history. Ask one focused question at a time and use plain-language labels. | Case summary; conversation history; Hypothesis Board evidence panel; progressive steps. |



# 5. Design Validation Notes

- The two paths are complementary, not competing products. A user can switch between them during the same investigation.
- Quick replies should be contextual. Do not show every possible action at every step.
- A hypothesis must be plausible given the submitted evidence. If evidence is weak, ask for clarification instead of filling a fixed number of hypothesis cards.
- A fallback must preserve the case details and explain the next available action. It must not pretend that the model answered.
- Human handover is a referral, not an automatic message, unless the team later implements and tests an actual contact integration.
- Do not claim more than is implemented. The first live model call from the team's own backend code (mainp.py, Groq) has been made, and the same function is exposed by the FastAPI endpoint POST /debug. Dataset retrieval, backend input checks, output validation, and the live connection from the interface to the backend are still planned.
- The model must not run arbitrary student code on the backend without a properly isolated execution environment and explicit safeguards.
- The interface currently runs on demo responses, which are labelled as such on screen; they are not AI diagnoses.

# 7. Phase 1 Completion Checklist

☑  Conversation flow diagram includes greeting and project purpose.

☑  Both main paths are shown: Conversational Diagnosis and Hypothesis Board.

☑  Contextual quick replies are included.

☑  Missing information and failed-fix recovery are documented.

☑  A fallback message for model/API unavailability is written.

☑  Human handover triggers and destinations are defined.

☑  System architecture includes interface, backend, model, knowledge source/tools, and safeguards.

☑  Existing, planned, and undecided components are clearly distinguished.

☑  User Control and Agency is marked in the architecture and mapped to backend responsibilities.

☑  All eight Shneiderman rules are mapped to concrete screens or flow decisions.

☐  Prompt-log entries A1 to A3: the team confirms the tool and output for each draft, or marks it 'not submitted'. Entries B1 to B8 are complete.

☐  The team reviews the diagrams against the current AI Studio prototype before presenting.

☑  First model call from the team's own backend is made (Groq via mainp.py; FastAPI endpoint implemented). Evidence is the team's recording.


# 8. What to Present at the Check-in

Show the conversation flow diagram and explain one normal case plus one recovery case (for example, missing traceback or unavailable model).

Show the architecture diagram. State clearly which components are implemented (interface prototype on demo responses, FastAPI endpoint, Groq and Gemini model calls), which are partial (backend validation and safeguards), and which are planned (dataset retrieval, output validation, live interface-to-backend connection).

Walk through the eight-rule checklist and point to the relevant screen or interaction decision for each rule.

Show the first real model response from the team's own backend, live or as a recording. The response must come from the team's backend code, not from a public AI website.

Present the actual Week 5 prompt log, including team changes.

Important status statement for the check-in: the interface prototype and the first backend model call are implemented. The interface runs on demo responses and is not yet connected to the backend. Dataset retrieval, backend input checks, output validation, and any human-contact integration are not implemented.

PART V: CONSOLIDATED APPENDICES

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


# Appendix A: Complete Unified AI Prompt Engineering Log

In compliance with HCAI coursework standards, this appendix documents every prompt submitted to AI models (ChatGPT, Google Gemini, Anthropic Claude, and Groq) throughout Weeks 1 through 5. It captures the exact prompt text, the AI model's response summary, and the team's critical human-in-the-loop modifications.


## Week 5 Prompt Log Entries (Architecture, Flow, & Live Backend)

This appendix has two parts. Part 1 (A1 to A3) holds the design-prompt drafts prepared for Week 5; for each one the team must confirm whether it was submitted and with which tool (highlighted fields). Part 2 (B1 to B8) records the prompts that were actually submitted to AI tools while building the interface and the backend, in order of use, using the exact message text. Outputs are summarized from what was actually received; no output is invented.


### Entry A1 — Conversation Flow Design


| Field | Record |
| --- | --- |
| Tool | [Team to confirm: tool used, or write 'not submitted'] |
| Purpose | Develop the conversation flow, including greeting, main paths, quick replies, clarification, error recovery, fallback, and human handover. |
| Prompt draft | You are a Human-AI Interaction and conversational UX specialist. Help us design the conversation flow for Debugging Detective, a Python debugging mentor for university students who know basic Python but struggle to debug independently. Preserve our two paths: Conversational Diagnosis and Hypothesis Board. The core HAI principle is User Control and Agency. Provide a flow from greeting to case closure. Include quick replies, missing-context handling, retry behavior, a clear fallback message for model/API unavailability, and human handover triggers and destination. Do not claim that human contact is automated. Keep the user in control of path, assistance level, hypothesis selection, switching, and completion. Distinguish design recommendations from implemented features. |
| Output summary | [Team to complete if submitted; otherwise write 'not submitted'] |
| Team changes | [Team to complete if submitted; otherwise write 'not submitted'] |



### Entry A2 — System Architecture


| Field | Record |
| --- | --- |
| Tool | [Team to confirm: tool used, or write 'not submitted'] |
| Purpose | Design the interface-backend-model-knowledge-source-safeguards architecture and locate the HAI feature. |
| Prompt draft | Act as a software architect for our university project Debugging Detective. The interface prototype is built with Base44. We plan to use a Python backend (FastAPI is a candidate), a hosted LLM API whose provider is not selected yet, and our team's synthetic Python debugging dataset in JSON. Design a clear system architecture showing interface, backend, model, knowledge source/tools, and safeguards. Explain the request/response sequence, missing-context checks, retrieval role, output validation, uncertainty handling, fallback, and human referral. Explicitly show where User Control and Agency is implemented and how backend behavior preserves user choices. Mark every component as existing, planned, or undecided; do not invent integrations. |
| Output summary | [Team to complete if submitted; otherwise write 'not submitted'] |
| Team changes | [Team to complete if submitted; otherwise write 'not submitted'] |



### Entry A3 — Shneiderman Checklist Review


| Field | Record |
| --- | --- |
| Tool | [Team to confirm: tool used, or write 'not submitted'] |
| Purpose | Review the proposed screens and flow against Shneiderman's eight Golden Rules. |
| Prompt draft | Review the following Debugging Detective design against Shneiderman's 8 Golden Rules: consistency, shortcuts, informative feedback, closure, error prevention/recovery, reversal, user control, and reduced short-term memory load. The system has Dashboard, New Investigation, Conversational Diagnosis, Hypothesis Board, and My Investigations. It supports path switching and four assistance levels. For each rule, identify the exact screen or flow decision that supports it, identify any gap, and suggest one practical improvement. Do not mark a rule as satisfied unless a concrete design decision supports it. Distinguish proposed design from implemented evidence. |
| Output summary | [Team to complete if submitted; otherwise write 'not submitted'] |
| Team changes | [Team to complete if submitted; otherwise write 'not submitted'] |



### Entry B1 — Interface generation (Base44)


| Field | Record |
| --- | --- |
| Tool | Base44 |
| Purpose | Generate the first Debugging Detective interface prototype. |
| Prompt (exact, as provided by the team) | Build a web application interface for a university project called "Debugging Detective", which is an interactive Python programming mentor designed for university students who know basic Python but struggle to diagnose errors independently.<br>The core design principle is "User Control and Agency": the system must never immediately provide a corrected code snippet or increase the assistance level automatically. Only the user can change the assistance level, and the selected level must be respected throughout the investigation.<br>Please generate a clean, modern, fully responsive UI containing the following screens/components with smooth navigation, a functional English/Arabic language switch (including complete RTL layout support in Arabic, translated interface labels, navigation, forms, messages, and interactive components), and a fully functional Dark Mode and Light Mode toggle (with persistent theme state and smooth transitions across all components):<br>1. Theme & Language Support:<br>- A prominent Theme Toggle switch (Sun/Moon icon) accessible in the navigation bar or header to switch seamlessly between Light Mode and Dark Mode.<br>- Tailored color palettes for both modes ensuring high contrast, readability, and reduced eye strain for coding and debugging sessions.<br>- Fully functional Language Switcher (English / العربية) with complete RTL layout adaptation for Arabic text and interface elements.<br>2. Dashboard / Home Screen:<br>- Welcome banner introducing "Debugging Detective" and its core philosophy (independent debugging, not instant code replacement).<br>- Quick action cards to start a "New Investigation", view "My Investigations", and access "Help & Examples".<br>3. New Investigation (Case Intake Screen):<br>- Form fields to input: Python Code Snippet (textarea with code formatting style/syntax highlighting placeholder), Observed Error/Traceback, and Expected Behavior (especially important for logic errors).<br>- Input validation check before submission (reminds the user if essential context like the error message is missing).<br>- Quick reply buttons / sample templates (e.g., "Use example case", "Paste code", "Add expected output").<br>4. Dual Interaction Path Selector (Core Feature - Logically separated for future FastAPI backend integration):<br>After case intake, allow the user to explicitly choose between two complementary investigation paths:<br>- Path A: "Conversational Diagnosis" (Iterative, guided discussion asking one focused question at a time).<br>- Path B: "Hypothesis Board" (Displays 3 context-aware, evidence-grounded plausible cause hypotheses as selectable suspect cards. Hypotheses must be tied to the submitted code and observed evidence, including a short explanation, supporting evidence, and a targeted diagnostic probe. Never present speculative hypotheses as confirmed facts).<br>- A visible toggle allowing the user to switch between these two paths at any time during the investigation.<br>5. Assistance Level Selector (4 Distinct Levels - User-Controlled):<br>Provide a clear, visible control panel where the user can choose or adjust their desired level of assistance at any time:<br>- Level 1: Diagnostic Probes (Guiding questions or small debugging experiments).<br>- Level 2: Conceptual Hint (Explains the relevant Python concept without giving the fix).<br>- Level 3: Pseudocode / Skeleton (Reveals structural logic without full code).<br>- Level 4: Reveal Solution (Direct correction, followed by a reflection prompt — manually triggered exclusively by the user).<br>6. Test, Review & Feedback Panel:<br>- Interactive feedback buttons for the user to report results: "It worked", "Still failing", "Different result", or "I need more help".<br>- Error recovery / Fallback messaging display if an API timeout occurs or context is insufficient.<br>- Human Handover option (clear referral notice directing the user to their instructor, TA, or official Python documentation if unresolved).<br>- Case closure summary showing reported problem, confirmed cause, applied fix, and verification result.<br>- Explicit indicator noting that prototype/demo responses are distinct from actual AI-generated responses (do not simulate real AI diagnosis as if fully connected yet).<br>7. My Investigations (History Screen):<br>- A sidebar or list tracking saved investigation sessions, structured with a clear data structure designed for persistent storage through a future backend integration (using realistic local persistence for the current prototype).<br>Design & Architecture Requirements:<br>- Keep the interface components logically separated from the AI interaction logic using a modular structure that allows future connection to a Python FastAPI backend through API endpoints without redesigning the UI.<br>- Use clean card layouts, clear typography, and recognizable icons.<br>- Ensure high contrast and accessibility compliance in both light and dark themes (do not rely on color alone to communicate status, errors, or success).<br>- Maintain a professional, academic, yet engaging aesthetic suitable for computer science students. |
| Output summary | Per the team's report, Base44 produced an interface prototype from this prompt. The team found it was not working as expected and that the free plan was not practical for the project. |
| Team changes | Base44 was dropped as the interface tool. The team also tried Lovable and ran out of tokens before the interface was finished (the Lovable prompt is not recorded here). The same interface goals were later re-specified for Google AI Studio (B6, B7). |



### Entry B2 — Backend code repair


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Fix the backend notebook (main.ipynb) whose model calls were failing. |
| Prompt (exact message text) | can you fix this code<br>Attachment: main.ipynb |
| Output summary | Claude found that both model calls failed with 404 errors because the model names had been retired (Groq's llama-3.3-70b-versatile and, for new users, Gemini's gemini-2.5-flash). It checked Groq's deprecation information on the web and returned a corrected notebook: API keys moved out of the code into environment variables, model names set in one place, a larger token limit and low reasoning effort for the Groq reasoning model, the system prompt passed to Gemini as a system instruction, and the assistance level validated. Claude tested only syntax and the fallback flow with dummy keys (its environment could not reach the APIs) and warned that the keys hard-coded in the notebook must be revoked. |
| Team changes | Retained: the corrected structure, which the team then moved into mainp.py (B3). The team was advised to revoke the hard-coded keys. |



### Entry B3 — Environment, API keys, and the first live Groq response


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Diagnose why mainp.py would not run, then confirm that the backend works and check the Gemini fallback. |
| Prompt 1 (exact message text) | check this<br>i have a project HCAI<br>and i'm working on it<br>i build the interface on base44<br>and i build the backend file main.ipynb afterthat<br>i tranfered the file from main.ipynb to mainp.py<br>and i used the same virtual environment on both files<br>but i had a proble<br>Attachments: mainp.py and the PowerShell terminal log |
| Prompt 2 (exact message text) | ok i did it<br>i have a project HCAI<br>and i'm working on it<br>i build the interface on base44<br>and i build the backend file main.ipynb afterthat<br>i tranfered the file from main.ipynb to mainp.py<br>and i used the same virtual environment on both files<br>but i had a proble<br>Attachments: mainp.py and the PowerShell terminal log<br>i solved python problem and followed the steps<br>and made .env file and ran the mainp.py file<br>[PowerShell output of the successful run pasted here]<br>now everything is good ?<br>if true what is the next step ..... should i go to the interface on base44 to work there ? |
| Prompt 3 (exact message text) | i tried to test if gemini api is ok or not check it<br>i have a project HCAI<br>and i'm working on it<br>i build the interface on base44<br>and i build the backend file main.ipynb afterthat<br>i tranfered the file from main.ipynb to mainp.py<br>and i used the same virtual environment on both files<br>but i had a proble<br>Attachments: mainp.py and the PowerShell terminal log<br>[PowerShell output of three runs pasted here] |
| Output summary | Claude found two separate problems in the log: VS Code ran mainp.py with a different Python interpreter (MSYS2) that did not have groq installed instead of the project's virtual environment, and the keys entered at the prompts were empty or invalid (400 and 401 errors). It rewrote mainp.py so keys are read from a .env file, each provider call is a separate function, a missing key gives a clear message, and the test code runs only when the file is executed directly; it tested these paths with dummy keys. After the team's successful run it confirmed that the Groq answer stayed at Level 1 (questions only, no corrected code). For Prompt 3 it pointed out that every run was answered by Groq, so the Gemini fallback had not been exercised, and explained how to force it with a deliberately wrong GROQ_MODEL value. |
| Team changes | The team selected the virtual-environment interpreter, created the .env file, and ran mainp.py. Result per the team's terminal output: Groq returned a live response at Level 1 on three runs. The result of the forced-fallback test is not recorded here. |



### Entry B4 — FastAPI endpoint


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Wrap the backend in a web API that an interface can call. |
| Prompt (exact message text) | done what is the next step to connect to the interface on base44 ? |
| Output summary | Claude wrote api.py, a FastAPI app with GET /health and POST /debug (shared-secret x-api-key header, input size limits, optional CORS, and a generic 502 error when both providers fail), and extended mainp.py to accept conversation history and a follow-up message. It tested authentication, validation, the Groq path, the Gemini fallback, and the both-fail path with mocked providers (its environment could not call the real APIs). It explained that the endpoint needs a public URL and how a Base44 backend function would call it. |
| Team changes | Retained: api.py and the conversation-history support. The endpoint is not yet connected to the interface. |



### Entry B5 — Interface alternatives


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Find a practical way to build the interface after Base44 and Lovable did not work out. |
| Prompt (exact message text) | ok the files are good<br>but i have a problem<br>the interface ...... i built the interface using base44 but<br>However, I am concerned about the ineffectiveness of Base44 and its lack of autonomy—it’s not quite working as expected. A free subscription to Base44 isn't practical for my needs, even though I’m doing my best to contribute to the project.<br>I tried switching to another platform, Lovable, but I ran out of tokens before I could finish the interface.<br>Do you have any suggestions?<br>I already have VS Code set up and ready for Python development; I just need to install the necessary libraries.<br>What do you think? |
| Output summary | Claude recommended building the interface in Python and delivered a Streamlit prototype (app.py) with a help-level selector, chat history, and a 'stronger hint' button that raises the level only when the user clicks it. It tested the interface logic with a mocked backend; the real providers and the visual look were not tested. |
| Team changes | Not adopted. The team decided to try Google AI Studio instead (B6). |



### Entry B6 — AI Studio assessment and staged prompts


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Decide whether Google AI Studio can build the full interface, and prepare prompts based on the design document. |
| Prompt 1 (exact message text) | ok i got it<br>i will check the environment and libraries<br>but while that<br>i heard about AI studio<br>[Google AI Studio link]<br>can it do the job with the proper navigation and orders ?<br>Attachment: the original interface prompt (B1) |
| Prompt 2 (exact message text) | ok i'm almost ready<br>i will check the environment and libraries<br>but while that<br>i heard about AI studio<br>[Google AI Studio link]<br>can it do the job with the proper navigation and orders ?<br>Attachment: the original interface prompt (B1)<br>but you need to know some things<br>my files names<br>and the first prompt i used<br>i want to send it to have a propper vision and be able to prepare the new prompt<br>Attachments: Project_HCAI.zip and the original interface prompt (B1) |
| Output summary | Claude checked Google's documentation for AI Studio Build mode (a React frontend with a Node server, live preview, code export) and judged it suitable if built in stages, with an architecture instruction that keeps all AI calls behind one service layer and uses labelled demo responses. After reading the zip (design document, both diagrams, backend files) and the original prompt, it wrote AI_Studio_Prompts.md: seven staged prompts (Stage 0 to 6) aligned with the design document, each followed by a checklist. It also noted that the zip contained a .env file, which it did not open, so those keys should be rotated, and that the backend would later need extra request and response fields. |
| Team changes | The team ran the prompts in order (B7). |



### Entry B7 — Interface generation (Google AI Studio, Stages 0 to 6)


| Field | Record |
| --- | --- |
| Tool | Google AI Studio (Build mode) |
| Purpose | Build the Debugging Detective interface in stages: foundation, intake, workspace, investigation paths, review and closure, history, and a quality pass. The prompts were drafted with Claude (B6). |
| Prompt: Stage 0: Foundation (architecture, theme, language, navigation, dashboard) | Build a React + TypeScript web app called "Debugging Detective": an interactive Python debugging mentor for university students who know basic Python but struggle to diagnose errors on their own.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status. |
| Prompt: Stage 1: Case intake | Continue the "Debugging Detective" app (React + TypeScript; keep the existing architecture, theme, i18n and routing). Build ONLY the New Investigation (Case Intake) screen at /new. Do not change other screens except where needed.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>Fields:<br>- Python code snippet: monospace textarea with a code-style look (line numbers or syntax-highlighting placeholder).<br>- Observed error / traceback.<br>- Expected behavior (especially important for logic errors).<br>- Optional: actual output and sample input. Show these prominently when the user ticks "No traceback: the result is wrong".<br>Quick actions (contextual; do not show every button at once): "Use example case" (fills a built-in example: a calculate_averages function using range(len(data) + 1), which raises IndexError), "Paste code", "Add traceback", "Add expected output".<br>INPUT CHECK before continuing. It must explain WHY something is needed and never invent a diagnosis:<br>- Code missing: say exactly what is missing and keep everything already entered.<br>- No traceback and no actual output: treat it as a possible logic error and ask for the input used, the expected output, and the actual output. This is not a system failure.<br>- Code and error obviously inconsistent (for example, the error names a function that does not exist in the code): show the conflict and ask the user to check which version produced it.<br>Buttons: Continue | Add missing details | Cancel. The user may always "Continue anyway", with a notice that the diagnosis may be limited.<br>After Continue: create an Investigation (status "open", level 1 as the starting default that the user can change at any time, path not chosen yet), save it through src/storage, and navigate to /investigation/:id (a placeholder screen is fine).<br>All strings in English and Arabic; RTL correct; code fields remain left-to-right. Validation messages use icon + text (never color alone), are announced to screen readers (aria-live), and are linked to their fields. |
| Prompt: Stage 2: Workspace, path selector, assistance levels | Continue the "Debugging Detective" app. Build the investigation workspace at /investigation/:id: layout and controls only. The content of each path comes in the next step (placeholders are fine).<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>LAYOUT<br>- A "Case summary" panel that is always visible: code, error, expected behavior, selected hypothesis, probes already tried. It includes an "Edit details" action that returns to the form and keeps the investigation. This keeps information in view so the user does not have to remember it.<br>PATH SELECTOR<br>- After intake, show two cards to choose from: "Conversational Diagnosis" (one focused question at a time) and "Hypothesis Board" (plausible causes tied to the evidence, each with a diagnostic probe), each with a short explanation.<br>- A persistent toggle lets the user switch paths at any time during the investigation without losing the case or its history.<br>ASSISTANCE LEVEL PANEL (always visible)<br>- 1 Diagnostic Probes (guiding questions or small debugging experiments)<br>- 2 Conceptual Hint (explains the relevant Python concept without giving the fix)<br>- 3 Pseudocode / Skeleton (structure without full code)<br>- 4 Reveal Solution (direct correction followed by a reflection prompt)<br>Rules:<br>- ONLY a direct user click changes the level. The app never raises or lowers it on its own, for any reason.<br>- Show the current level prominently (number + name + icon) and what each level will and will not give.<br>- Choosing Level 4 requires an explicit confirmation dialog ("This will reveal a full solution. Continue?"). Going back to a lower level is always allowed.<br>- Every path or level change is stored on the Investigation and shown as a visible system note in the history (for example "You switched to Level 2").<br>Accessibility: radio-group semantics, fully keyboard operable, visible focus, labels not conveyed by color alone. Everything translated and RTL-correct. |
| Prompt: Stage 3: Conversational Diagnosis and Hypothesis Board | Continue the "Debugging Detective" app. Implement the two investigation views inside the workspace, using ONLY src/services/api in mock mode.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>MOCK BEHAVIOR<br>- For the built-in example case (calculate_averages with range(len(data) + 1)), return prewritten responses that cover every assistance level and both paths, so the whole UI can be demonstrated.<br>- For any other input, return a clearly labelled generic placeholder (and a "needs_clarification" response when information is missing). Never imitate a real AI diagnosis.<br>- Every mock message carries the visible "Demo response: not generated by AI" badge.<br>A) CONVERSATIONAL DIAGNOSIS<br>- Chat view. Each assistant turn asks ONE focused question or gives ONE step, and respects the current level (1: questions/experiments; 2: concept only; 3: pseudocode only; 4: solution only after the confirmation dialog).<br>- Contextual quick replies: Answer the question | Show a hint | More detail | Switch to Hypothesis Board.<br>- "Show a hint" and "More detail" must NOT change the assistance level. If a hint would need a higher level, show an offer ("A Level 2 hint is available. Switch?") that the user may accept or ignore.<br>B) HYPOTHESIS BOARD<br>- Up to 3 suspect cards. If the evidence is weak, show fewer cards or ask a clarifying question; never pad to 3.<br>- Each card shows: a title, a short explanation, supporting evidence quoted from the user's own code or error, a targeted diagnostic probe, and a permanent label "Hypothesis: not confirmed". Never word a hypothesis as a fact.<br>- Actions: Investigate this | Reject | Add my hypothesis (a user-written card). Selecting a card marks it as the current direction and shows its probe at the current level. Rejected cards stay visible but collapsed and can be restored.<br>Switching between the two paths keeps the case, history, and selected/rejected hypotheses. Every API call has loading and error states (fallback content comes in the next step). Everything translated and RTL-ready; code stays left-to-right. |
| Prompt: Stage 4: Test and review, fallback, handover, closure | Continue the "Debugging Detective" app. Add the Test & Review flow to the investigation workspace.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>1) FEEDBACK PANEL after a probe or hint: "It worked" | "Still failing" | "Different result" | "I need more help".<br>- "Still failing" and "Different result" ask the user to paste the new output, which is stored as new evidence and reopens the diagnosis. Never repeat the same suggestion as if it had succeeded.<br>- "I need more help" must NOT change the level. It offers options the user must click: raise the level, switch path, or hand over to a human.<br>2) FALLBACK MESSAGING<br>- In mock mode only, add a "Simulate service timeout" control. Behavior: retry once automatically, then show: "I can't reach the debugging service right now. Your case details are still here." with the actions Try again | Open official Python documentation | Ask my instructor/TA. All state is preserved, and the UI never pretends a model answered.<br>- Also handle "insufficient evidence": state what is known and unknown, do not guess, and recommend handover.<br>3) HUMAN HANDOVER<br>- A clear referral notice: instructor/TA for course-specific code, official Python documentation for language or library behavior. It must NOT claim that anything was sent.<br>- "Copy handover summary" (code, full error/output, expected behavior, steps already tried, and an uncertainty note) copies only when the user clicks.<br>4) CLOSURE<br>- Finishing is always a user action ("Finish case"). The app never marks a case solved by itself, even after a suggested fix.<br>- Closure summary: reported problem, confirmed cause (or "Unresolved"), evidence, applied fix, verification result, and an optional reflection. Options: Finish case | Try another test | New investigation. Save the status (resolved / unresolved / handed_over).<br>5) Keep the persistent badge that distinguishes demo responses from real AI responses. Everything translated and RTL-correct; status always shown with icon + text. |
| Prompt: Stage 5: My Investigations, persistence, Help & Examples | Continue the "Debugging Detective" app. Build /investigations and /help.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>MY INVESTIGATIONS<br>- List saved investigations: title, status badge (icon + text), path, level, last updated. Search and filter by status. Open/Continue restores exactly where the user left off. Rename, delete (with confirmation), and export one investigation as JSON.<br>- Persistence: src/storage exposes an async repository (list, get, save, delete) backed by localStorage now, with the same method signatures a future REST backend would use (GET/POST/PUT/DELETE /investigations). Use a schemaVersion with safe migration and handling of corrupt data. Autosave on every change. UI components must never touch localStorage directly.<br>HELP & EXAMPLES<br>- The built-in example cases: a syntax error, a runtime error, and a logic error without a traceback (each can be loaded into New Investigation).<br>- A short explanation of the four assistance levels and the two paths.<br>- The limits of the tool: it does not run your code, it can be wrong, and hypotheses are not facts.<br>- The human-handover policy.<br>Everything translated and RTL-correct. |
| Prompt: Stage 6: Quality pass and backend readiness (no new features) | Quality pass on the "Debugging Detective" app. Do NOT add new features.<br>Core design principle: USER CONTROL AND AGENCY. The app never raises the assistance level automatically, never shows corrected code unless the user explicitly chooses Level 4, and the student decides the path, assistance level, hypothesis, next test, and when to finish.<br>This first step builds ONLY the foundation. Do not build the intake form or investigation screens yet; use simple placeholder screens with a title.<br>ARCHITECTURE (keep UI and AI logic strictly separate)<br>- Folders: src/screens, src/components, src/i18n, src/theme, src/storage, src/services/api, src/types, src/config.<br>- Do NOT call the Gemini API or any other AI service from this app. All AI interaction goes through ONE interface in src/services/api with two interchangeable implementations: "mock" (default) and "http". Choose between them with a single constant in src/config (API_MODE = "mock" | "http"). The http implementation can be a stub for now.<br>- Define these types in src/types now. They mirror a planned Python FastAPI backend (POST /debug), so keep the names and fields exactly:<br>  AssistanceLevel = 1 | 2 | 3 | 4   // 1 Diagnostic Probes, 2 Conceptual Hint, 3 Pseudocode/Skeleton, 4 Reveal Solution<br>  Path = "conversation" | "hypothesis_board"<br>  Lang = "en" | "ar"<br>  CaseDetails { code, error, expectedBehavior, actualOutput?, sampleInput? }<br>  Hypothesis { id, title, explanation, evidence: string[], probe, status: "proposed" | "investigating" | "rejected" | "user_added" }<br>  ChatTurn { id, role: "user" | "assistant" | "system", content, level, path, createdAt, isDemo: boolean }<br>  FeedbackEvent { id, type: "worked" | "still_failing" | "different_result" | "need_more_help", note?, newOutput?, createdAt }<br>  ClosureSummary { reportedProblem, confirmedCause (or "unresolved"), evidence, appliedFix, verificationResult, reflection? }<br>  Investigation { id, schemaVersion, title, createdAt, updatedAt, status: "open" | "resolved" | "unresolved" | "handed_over", language, case: CaseDetails, path?: Path, level: AssistanceLevel, turns: ChatTurn[], hypotheses: Hypothesis[], selectedHypothesisId?, feedback: FeedbackEvent[], closure?: ClosureSummary }<br>  DebugRequest { code, error, expected_behavior, level, path, language, history: {role: "user" | "assistant", content}[], message?, selected_hypothesis_id?, rejected_hypothesis_ids?: string[], user_hypothesis? }<br>  DebugResponse { status: "ok" | "needs_clarification" | "insufficient_evidence" | "handover_recommended", provider, is_demo: boolean, level_applied, message, next_question?, missing_info?: string[], hypotheses?: Hypothesis[], suggested_actions?: string[] }<br>- Every response produced by the mock must have is_demo = true, and the UI must show a visible "Demo response: not generated by AI" badge on it (icon + text, not color alone). Never present mock output as a real AI diagnosis.<br>- The future http implementation must call this app's OWN server-side route, which will forward to the FastAPI server using server-side secrets. No API key may ever appear in browser code.<br>THEME<br>- Light and dark modes using CSS variables (design tokens), with smooth transitions. Sun/Moon toggle in the header. Persist in localStorage; default to the system preference. Palettes must meet WCAG AA contrast and be comfortable for reading code. Visible focus rings. Monospace font for code.<br>LANGUAGE<br>- English / العربية switch in the header. All UI text comes from dictionaries in src/i18n (en and ar); no hard-coded strings in components. Arabic switches the whole layout to RTL (dir="rtl", mirrored layout, CSS logical properties). Code and tracebacks always stay left-to-right. Persist the choice. Arabic text: natural Modern Standard Arabic; keep Python terms such as traceback and IndexError in English.<br>NAVIGATION AND SCREENS<br>- Header: app name, navigation (Home, New Investigation, My Investigations, Help & Examples), theme toggle, language switch. Fully responsive; collapses to a menu on mobile.<br>- Hash-based routes: /, /new, /investigations, /help, /investigation/:id.<br>- Home (Dashboard): a welcome banner introducing Debugging Detective and its philosophy (independent debugging through questions and hints, not instant code replacement), plus three quick-action cards: New Investigation, My Investigations, Help & Examples. Other screens are placeholders for now.<br>STYLE: clean card layouts, clear typography, recognizable icons (lucide-react), a professional, academic yet engaging look. Never rely on color alone to convey status.<br>- Accessibility: WCAG AA contrast in both themes; every control operable by keyboard; visible focus; semantic landmarks and headings; aria-live for status changes; status never conveyed by color alone; respect prefers-reduced-motion.<br>- RTL audit: mirrored layout in Arabic, direction-implying icons (arrows, chevrons) flipped, code and numbers left-to-right, no clipped or overlapping text at 360px and on desktop.<br>- i18n audit: find and replace any hard-coded strings and any missing keys in en and ar.<br>- Agency audit: in a short report in chat, list every place where the app changes the path, assistance level, or case status, and confirm that each one is a direct user action. Fix any that are not.<br>- Architecture: confirm no component imports the mock directly; everything goes through src/services/api. Implement the http implementation fully against the DebugRequest / DebugResponse types, calling this app's own server-side route (which forwards to a FastAPI server using server-side secrets DETECTIVE_API_URL and DETECTIVE_API_KEY). Add a 20-second timeout, one retry, and mapping of 401 / 422 / 502 / timeout to the existing fallback UI. Keep API_MODE = "mock".<br>- Add a README: folder structure, the types, and how to switch to http mode. |
| Output summary | Per the team's report, the prompts were run in order and the resulting interface works in the AI Studio preview, on demo responses. After the last stage AI Studio asked for the secrets DETECTIVE_API_URL and DETECTIVE_API_KEY, which are needed only to connect the interface to the FastAPI backend. |
| Team changes | The team deferred setting the two secrets; the interface stays in demo mode until the backend connection is made. No other changes are recorded. |



### Entry B8 — Backend URL question and Milestone 5 review


| Field | Record |
| --- | --- |
| Tool | Claude (Anthropic), claude.ai chat |
| Purpose | Understand the DETECTIVE_API_URL secret, check the Week 5 milestone, and revise this document. |
| Prompt 1 (exact message text) | ok i ran the prompts and every thing is good<br>but after running the last prompt<br>the AI studio asked me for<br>DETECTIVE_API_URL<br>DETECTIVE_API_KEY<br>i know DETECTIVE_API_KEY as i'm the person who put it but what about<br>DETECTIVE_API_URL |
| Prompt 2 (exact message text) | ok i will delay answering this<br>but after running the last prompt<br>the AI studio asked me for<br>DETECTIVE_API_URL<br>DETECTIVE_API_KEY<br>i know DETECTIVE_API_KEY as i'm the person who put it but what about<br>DETECTIVE_API_URL<br>what is our next step ?<br>and i will send or resend the mailestone for you<br>i aim to finish it because there is a new mailestone to work on<br>but after finishing the recent one<br>[Week 5 milestone text pasted here] |
| Prompt 3 (exact message text) | I don’t need any documentation at the moment.<br>but after running the last prompt<br>the AI studio asked me for<br>DETECTIVE_API_URL<br>DETECTIVE_API_KEY<br>i know DETECTIVE_API_KEY as i'm the person who put it but what about<br>DETECTIVE_API_URL<br>I just need to complete the requirements and revisions for Milestone 5 so that I can move on to Milestone 6.<br>I will send you the Word document that was previously prepared, so you can see whether it needs any revisions.<br>Also, before moving on to Milestone 6, will we need to modify any project files, such as `main.py` or the API files?<br>Attachment: this document (previous version) |
| Prompt 4 (exact message text) | Alright, please make the necessary adjustments to the file and complete it in its entirety.<br>but after running the last prompt<br>the AI studio asked me for<br>DETECTIVE_API_URL<br>DETECTIVE_API_KEY<br>i know DETECTIVE_API_KEY as i'm the person who put it but what about<br>DETECTIVE_API_URL<br>You already have the data required for this.<br>As for the prompt log, you already have the prompts; regarding the principles, I have verified that they are in place and being applied.<br>And as for the documentation—including videos and images—that has already been completed. |
| Output summary | Prompt 1: Claude explained that DETECTIVE_API_URL is the public address of the FastAPI server (for example from a tunnel or a hosting service), not localhost, and that the interface can stay in demo mode until then. Prompt 2: it compared the milestone with the design document and listed the gaps (missing prompt-log entries, out-of-date status statements, diagram issues) and a suggested order of work. Prompt 3: it confirmed the Word file was unchanged, listed the needed revisions, and said no code changes are required for Milestone 5 (only that APP_API_KEY must be set and the file name mainp.py kept). Prompt 4: it produced this revised document: both diagrams redrawn, component statuses and check-in text updated, Section 3.4 added, and the prompt log extended. |
| Team changes | The team reviews the revised document before submission. Entries A1 to A3 remain for the team to confirm. |



### Prompt-log completion rule

For every entry, record the exact tool name, exact submitted prompt, date if required by the course, a faithful output summary, and the team's own changes and rationale. If the prompt is reconstructed later, label it 'reconstructed' rather than 'exact historical prompt'. Do not invent tool outputs. Entries B1 to B8 use the exact message text; text in square brackets marks pasted material that is not repeated here.


## Milestone 1 Prompt Log Entries (Concept Exploration)


| Tool | Prompt (exact text) | Output summary | Team changes and rationale |
| --- | --- | --- | --- |
| ChatGPT | You are a Human-AI Interaction and UX design specialist.<br>Design a core conversation flow for a chatbot called "Debugging Detective", an interactive programming mentor for university students who already know basic Python but struggle to debug their own programs.<br>The chatbot must support the Human-AI Interaction principle of User Control and Agency. It should help students understand errors and fix them independently rather than immediately providing corrected code.<br>Propose a question-first, guided-diagnosis approach to debugging.<br>Include:<br>1. The target user's problem.<br>2. A numbered step-by-step conversation flow.<br>3. A short example conversation involving a realistic Python error.<br>4. How the user controls the level of assistance.<br>5. How the chatbot handles insufficient code context or uncertainty.<br>6. Three strengths and three weaknesses of the concept.<br>7. One measurable outcome that could be used to evaluate the design.<br>Keep the scope feasible for a university term project. Focus only on Python. Do not propose training a language model from scratch. | Proposed a question-first guided-debugging flow: student submits code/error; chatbot asks a diagnostic question; student chooses a hint level, attempts a fix, and receives an explanation and test suggestion. | Team selected the concept as the simpler baseline for comparison. Its flow may be too open-ended for students who do not know where to start, motivating comparison with a hypothesis board. |
| Google Gemini | You are a Human-AI Interaction and UX design specialist.<br><br>Design a core conversation flow for a chatbot called "Debugging Detective", an interactive programming mentor for university students who already know basic Python but struggle to debug their own programs.<br><br>The chatbot must support the Human-AI Interaction principle of User Control and Agency. It should help students understand errors and fix them independently rather than immediately providing corrected code.<br><br>Propose a concept that is meaningfully different from a question-first debugging approach.<br><br>Include:<br>1. The target user's problem.<br>2. A numbered step-by-step conversation flow.<br>3. A short example conversation involving a realistic Python error.<br>4. How the user controls the level of assistance.<br>5. How the chatbot handles insufficient code context or uncertainty.<br>6. Three strengths and three weaknesses of the concept.<br>7. One measurable outcome that could be used to evaluate the design.<br><br>Keep the scope feasible for a university term project. Focus only on Python. Do not propose training a language model from scratch. | Proposed the Detective’s Case File / Hypothesis Board: show three plausible causes, let the student select one, suggest a diagnostic probe, interpret evidence, guide the student to a fix, and close with reflection. It also proposed four assistance levels, uncertainty-handling strategies, strengths/weaknesses, and Independent Transfer Rate. | Team chose the hypothesis-board concept and retained progressive assistance. The implementation is narrowed to common Python errors and a text-first prototype; hypotheses must be evidence-based to avoid misleading students. |



## Milestone 2 Prompt Log Entries (Personas, Dataset, & Journey Maps)

During Milestone 2, prompts were executed to synthesize realistic student personas, cross-validate demographic representations against DEI standards, and generate the 40-case synthetic Python debugging benchmark. The generated dataset was subsequently verified using an automated technical validation script.


# Appendix B: Benchmark Synthetic Dataset Catalog & Validation Summary

The project includes a 40-case benchmark dataset (debugging_dataset.json) designed to evaluate the AI mentor across diverse Python difficulties. The dataset was verified with an automated test suite (dataset/validate_dataset.py).


| Problem Category | Case Count | Key Python Error Types Covered | Automated Validation Status |
| --- | --- | --- | --- |
| Syntax Errors | 10 | Missing colons, unmatched parentheses, quote mismatch, invalid assignment syntax | 10 / 10 PASS |
| Runtime Errors | 12 | IndexError, KeyError, ZeroDivisionError, TypeError, AttributeError, FileNotFoundError | 12 / 12 PASS |
| Logical Errors | 12 | Off-by-one loops, incorrect accumulator init, mutable default arguments, wrong comparison operator | 12 / 12 PASS |
| Insufficient Context | 6 | Incomplete tracebacks, truncated snippets, ambiguous variable definitions | 6 / 6 PASS (Metadata Verified) |
| Total Benchmark | 40 | Comprehensive fundamental Python curriculum coverage | 40 / 40 (100% Passed) |



# Appendix C: Phase 1 Final Readiness Checklist


| Deliverable Item | Requirement Description | Verification Status |
| --- | --- | --- |
| Conversation Flow | Multi-stage state machine with user choice branching and recovery | COMPLETE (Validated & Diagrammed) |
| System Architecture | React frontend, FastAPI proxy, Groq/Gemini LLM engine | COMPLETE (Documented & Implemented) |
| HAI Principle Integration | Operational 4-tier ladder for User Control and Agency | COMPLETE (Mapped across UI & Backend) |
| Shneiderman 8 Rules | Systematic evaluation against classical interface design principles | COMPLETE (Compliance Matrix Verified) |
| Dual-Engine Backend API | Live FastAPI proxy with Groq (gpt-oss-120b) and Gemini fallback | COMPLETE (Endpoint tested & working) |
| Benchmark Dataset | 40 synthetically generated and technically validated debugging cases | COMPLETE (Automated tests 100% pass) |

