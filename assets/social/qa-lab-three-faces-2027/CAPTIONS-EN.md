# QA Lab — 15 English posts

## 01 — A place to study QA with purpose.

[PNG](01-conheca-o-qa-lab/en/slide-01.png) · [Plain text](01-conheca-o-qa-lab/en/legenda.txt)

I built QA Lab to bring together resources that help us think more carefully about software quality.

The project includes a blog, tool guides, a reference library and study paths. They share a question: how can this material help someone working on quality?

Start with a problem, find a related tool and consult a reference. There is also a notebook for recording questions, evidence and next steps.

Gustavo Alves and I work on the project together. The article introducing the blog, “The Three Faces of QA: What to Expect in 2027,” is my perspective on human verification, product thinking and quality engineering.

The public site is available in Portuguese and English. You can browse the resources without creating an account.

Explore QA Lab:
https://qa-lab-playground-web.vercel.app/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=01-conheca-o-qa-lab-en

#QA #SoftwareQuality #SoftwareTesting

---

## 02 — The Three Faces of QA: What to Expect in 2027

[PDF](02-meu-artigo-qa-2027/en/carrossel.pdf) · [Plain text](02-meu-artigo-qa-2027/en/legenda.txt)

What happens to QA when implementing software becomes increasingly accessible?

That question led me to write “The Three Faces of QA: What to Expect in 2027.”

My hypothesis is that connecting three dimensions will become increasingly valuable: investigating the product, understanding the business and building technical solutions to quality problems.

The article examines an AI-assisted development lifecycle, the risk of agents inheriting an incorrect assumption and the value of independent verification.

I also make a distinction: a growing need for quality does not mean every company will hire more people with QA in their job title. Responsibilities and skills may change, and different markets may evolve differently.

This is a forecast I want to discuss and observe throughout 2027.

The complete article is on the QA Lab blog, in English and Portuguese, under my name.

Read the article and explore the hypothesis:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=02-meu-artigo-qa-2027-en

#QA #ArtificialIntelligence #QualityEngineering

---

## 03 — Testing, business understanding and engineering

[PDF](03-tres-faces-uma-visao/en/carrossel.pdf) · [Plain text](03-tres-faces-uma-visao/en/legenda.txt)

Each of the three QA faces I propose starts with a question.

The tester: does the product actually work as it should?

Product and business analysis: are we building the right thing?

The QADev: how can we use engineering to improve quality?

These perspectives can meet in one conversation. A question about a bank's transfer limit may require understanding the rule, investigating behavior and building a tool to verify the data.

This does not require every QA professional to master every skill or suggest that specializations will disappear. The balance depends on the product, team and risks.

The value I see is in connecting these perspectives and helping the team make better decisions.

I develop this hypothesis in my QA Lab article.

Explore the three faces:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=03-tres-faces-uma-visao-en

#QA #QADev #SoftwareQuality

---

## 04 — An incorrect assumption can pass through every agent

[PDF](04-premissa-compartilhada/en/carrossel.pdf) · [Plain text](04-premissa-compartilhada/en/legenda.txt)

Imagine this requirement: block transfers when a customer's daily limit is exceeded.

AI interprets “daily limit” as a limit per transaction. It generates acceptance criteria from that interpretation. Another agent implements it. Another writes the tests. The review misses the issue.

Each individual transfer passes validation. The sum of the day's transfers is never checked.

This hypothetical example appears in my article on the three faces of QA. It illustrates a risk: different agents can inherit the same assumption from the initial specification.

Independent verification needs to reach the business rule. We can start with concrete examples: should two individually allowed transfers be blocked when their total exceeds the daily limit?

AI can assist with this work. The team still needs to establish how assumptions will be questioned and what evidence supports the decision.

Read the example and the full discussion:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=04-premissa-compartilhada-en

#QA #ArtificialIntelligence #Requirements

---

## 05 — Who verifies all of this?

[PNG](05-lacuna-de-verificacao/en/slide-01.png) · [Plain text](05-lacuna-de-verificacao/en/legenda.txt)

Generating an application is one step. Building confidence in its behavior takes additional work.

We need to understand the rule, investigate risks, observe behavior and decide whether the evidence is sufficient for release.

In my article on QA in 2027, I use “verification gap” to describe a possibility: software production capacity growing faster than our ability to understand and validate it.

This is a concept I propose for discussion. The illustration in this post is not measured data or a numerical forecast.

The practical question for a team is: what needs to change in verification when we start building faster?

We may need clearer rules, better investigation tools or time to explore unexpected behavior. The answer depends on context.

I develop the idea in the full article:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=05-lacuna-de-verificacao-en

#QA #SoftwareEngineering #ArtificialIntelligence

---

## 06 — What assumption did you last question?

[PNG](06-teste-exploratorio/en/slide-01.png) · [Plain text](06-teste-exploratorio/en/legenda.txt)

When I explore an application, I pay attention to what I learn during the investigation itself.

An action changes the screen's state. That state suggests another scenario. The new scenario reveals a question about the rule. The session follows a path I could not have fully scripted beforehand.

This ability to adapt an investigation is one reason I highlight exploratory testing in my article on the three faces of QA.

AI can suggest variations and help organize scenarios. The tester still needs to assess which questions matter for that product in that context.

Try this in your next session: choose a rule and vary the data, action sequence and timing. Record what each variation taught you.

The result might be a defect, a business question or a decision supported by better evidence.

Read this perspective in the article:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=06-teste-exploratorio-en

#QA #ExploratoryTesting #SoftwareQuality

---

## 07 — Which quality decision did you help the team make?

[PNG](07-decisoes-de-qualidade/en/slide-01.png) · [Plain text](07-decisoes-de-qualidade/en/legenda.txt)

One way to reflect on QA work is to ask: which decision did I help the team make?

Perhaps you clarified a limit before implementation, investigated a failure under specific conditions or showed that more evidence was needed before releasing a change.

Tools contribute to those decisions. The work also depends on identifying meaningful risks, showing what was observed and communicating limitations.

In my article about 2027, I discuss connecting critical thinking, business understanding and technical capability.

To review a recent delivery, record three things: the risk you considered, the evidence you found and the decision that information supported.

That record can help explain your contribution to quality.

The full discussion is on the QA Lab blog:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=07-decisoes-de-qualidade-en

#QA #QualityEngineering #TechCareers

---

## 08 — QADev: building solutions to quality problems

[PDF](08-qadev-na-pratica/en/carrossel.pdf) · [Plain text](08-qadev-na-pratica/en/legenda.txt)

In my article, I use QADev to describe the dimension of QA that applies software development to quality problems.

It might take the form of a test-data validator, an API for preparing environments or an integration that helps investigate production failures.

Test automation belongs in this toolkit. Technical quality work can also improve observability, reduce the effort needed to reproduce a defect or improve the information available to the team.

Look for a recurring difficulty: where does the team lose context, repeat work or struggle to verify a hypothesis?

From there, build a small solution and assess whether it improves investigation or decision-making.

This is one of the three faces I propose for discussing the evolution of QA.

Read the full article:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=08-qadev-na-pratica-en

#QADev #QA #QualityEngineering

---

## 09 — Quality starts with understanding the rule

[PNG](09-entender-a-regra/en/slide-01.png) · [Plain text](09-entender-a-regra/en/legenda.txt)

“The customer must not exceed the limit.”

Before selecting test cases, some questions need to enter the conversation.

Is the limit per operation or cumulative? Over which period? What happens when an operation is canceled? Who confirms the expected behavior?

These questions shape requirements, implementation and testing. A silently assumed answer can spread across every artifact.

That is why I include product and business analysis among the three faces of QA.

QA professionals can contribute examples, discuss ambiguity and connect a rule to the problem the user needs to solve.

In the article, I use a hypothetical banking example to show what happens when different AI agents inherit the same mistaken interpretation.

Read the full discussion:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=09-entender-a-regra-en

#QA #Requirements #BusinessAnalysis

---

## 10 — Start with the problem before the tool

[PNG](10-ferramentas-com-proposito/en/slide-01.png) · [Plain text](10-ferramentas-com-proposito/en/legenda.txt)

“Which tool should I learn next?”

I would start by identifying a task I want to be able to perform.

Investigate a request? Automate a UI flow? Query the data behind a result? Understand an API's behavior under load?

Those questions help establish a starting point for study.

QA Lab brings together 45 tool guides, organized by area. Each guide includes an introduction, study topics, official documentation and selected resources.

You can explore Playwright for web automation, Postman for API investigation or SQL for data checks. These are examples of learning paths; the choice depends on the problem and the team's context.

The goal is to move from a list of names to a work-related question you can investigate.

Explore the tool guides:
https://qa-lab-playground-web.vercel.app/ferramentas?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=10-ferramentas-com-proposito-en

#QA #QATools #TestAutomation

---

## 11 — What supports that quality decision?

[PDF](11-biblioteca-com-evidencias/en/carrossel.pdf) · [Plain text](11-biblioteca-com-evidencias/en/legenda.txt)

A reference can broaden a quality discussion when we understand what it says and the context in which it applies.

The QA Lab library brings together books, papers, standards, guides and recent software quality research.

Curated references include summaries, key ideas, practical applications and caveats. ABNT, APA and BibTeX citations help you record and locate the source.

Search by topic or follow a reading path. There are paths for people entering QA, studying automation, discussing metrics or examining AI in testing.

Try this: choose a decision from your work and find a reference that helps you examine it. Then record what applies to your context and what remains uncertain.

Explore the library:
https://qa-lab-playground-web.vercel.app/biblioteca?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=11-biblioteca-com-evidencias-en

#QA #SoftwareQuality #ContinuousLearning

---

## 12 — Compare tools around a real problem

[PNG](12-comparar-ferramentas/en/slide-01.png) · [Plain text](12-comparar-ferramentas/en/legenda.txt)

Tool comparisons become more useful when a concrete task guides the conversation.

The QA Lab comparison page places two or three tools side by side using information from their guides: area of use, purpose, study topics, documentation and available resources.

It helps organize investigation. The number of links or videos reflects study material in the collection; it is not a tool quality score.

After reviewing the table, choose a small task and try it with the candidates. Record what you could verify, the limitations you encountered and what you would need to learn before adopting a tool.

A comparison may produce a choice or a better question for the team.

Open the comparison page:
https://qa-lab-playground-web.vercel.app/explorar/comparar?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=12-comparar-ferramentas-en

#QA #QATools #SoftwareTesting

---

## 13 — You read it. What will you do with it?

[PNG](13-caderno-de-estudo/en/slide-01.png) · [Plain text](13-caderno-de-estudo/en/legenda.txt)

After reading QA material, I try to answer: what would I do differently in my project because of this idea?

The QA Lab notebook helps organize that move from reading to application.

Open a resource from the collection and record an analysis question, evidence or source, a project application and a next step. You can also return to study paths or create a project assessment worksheet.

Notes are saved in your browser. Markdown export lets you keep a copy or share your reasoning.

To begin, choose a reading and write one specific question. Then record what you would still need to observe to answer it confidently.

The goal is to continue studying through an action you can explain.

Open your notebook:
https://qa-lab-playground-web.vercel.app/explorar/caderno?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=13-caderno-de-estudo-en

#QA #ContinuousLearning #SoftwareQuality

---

## 14 — QA Lab in English and Portuguese

[PNG](14-qa-lab-bilingue/en/slide-01.png) · [Plain text](14-qa-lab-bilingue/en/legenda.txt)

The public QA Lab site is now available in English and Portuguese.

The language selector is in the header, including on mobile. Choose a language and your preference stays with you as you navigate.

The update includes the blog, the complete article, tool guides, the library and pages for exploring resources and recording analyses.

Original publication titles and tool names are preserved. External videos and pages remain in the language identified by their source.

For me, this makes it easier to share the project and the discussion in “The Three Faces of QA: What to Expect in 2027.”

If you study in Portuguese and work with an English-speaking team, you can choose the version that fits your reading.

Explore the site and choose your language:
https://qa-lab-playground-web.vercel.app/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=14-qa-lab-bilingue-en

#QA #SoftwareQuality #SoftwareTesting

---

## 15 — Three faces. One purpose: quality

[PNG](15-convite-para-discutir/en/slide-01.png) · [Plain text](15-convite-para-discutir/en/legenda.txt)

Three faces. One purpose: quality.

That phrase summarizes my hypothesis about QA's future: professionals who connect investigation, business understanding and technical problem-solving may make an important contribution to increasingly AI-assisted processes.

The balance varies. Different products, risks and organizations call for different combinations.

I also want to observe what happens in the 2027 job market. The forecast may be supported, challenged or reveal a more complex transformation than I expect.

The full argument is on the QA Lab blog, including an example of a misunderstood requirement that passes its generated tests.

As you read, consider which dimension appears most in your work today and which one you want to develop. Your experience can help explore the proposal's limits.

Read the article and join the conversation:
https://qa-lab-playground-web.vercel.app/blog/the-three-faces-of-qa-2027/en?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_lab_three_faces_2027&utm_content=15-convite-para-discutir-en

#QA #QADev #QualityEngineering
