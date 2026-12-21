# AI Productivity Workflows

Three AI workflows for research, document analysis and meeting follow-up.

**Can you trace a quote in an AI answer back to your notes?** This early prototype gives each source line a reference, builds a prompt for the task and checks the quotations in a pasted answer against the original lines. You can try the whole process with fictional examples.

## Try it in a minute

1. Open [workflows.html](./workflows.html) on GitHub, click **Download raw file** and open the downloaded file in a browser.
2. Choose **Check quotes** and click **Try sample answer**. The example deliberately includes mistakes.
3. Change a quotation or its reference to see the results update.

For your own work, choose **Clear**, paste notes with one point per line, then select **Copy prompt**. Paste it into your preferred AI assistant. Bring the answer back to **Check quotes**. The tool builds prompts and checks quotations locally. Your chosen AI assistant generates the answers.

## A worked example

A library wants to know whether longer opening hours brought in more students. Here are two lines from its fictional pilot report.

> [A2] Evening visits rose from 120 to 156 per week.
>
> [A3] The count includes repeat visits by the same student.

| Quotation in an answer | What the checker finds |
| --- | --- |
| `[A2] "120 to 156 per week"` | The words appear on the cited line. |
| `[A2] "repeat visits"` | The words appear on A3 instead. |
| `[A2] "156 individual students"` | The words are missing from the source. |

The report counts **visits**. One person could account for several visits, so the figures alone cannot tell us how many different students used the library. Even a perfectly copied quote can support a misleading conclusion. Always read it in context.

## Choose a workflow

| Workflow | Start with | Ask the assistant for |
| --- | --- | --- |
| Research brief | A question and some evidence | A short answer, supporting quotations and gaps in the evidence |
| Compare drafts | An earlier text and a revision | Changes in cost, deadlines or duties, with evidence from each draft |
| Meeting actions | Notes from a discussion | Decisions, owners, due dates and open questions, keeping proposals separate |

## Try the research prompt directly

Copy this text into an AI assistant if you just want to try the method.

```text
Did more individual students use the library?
Give a one-sentence answer using only the notes below.
Support it with a reference and an exact quotation, e.g. [A2] "quoted words".
Explain one thing the data cannot tell us.

[A1] The library stayed open until 10 pm during the pilot.
[A2] Evening visits rose from 120 to 156 per week.
[A3] The count includes repeat visits by the same student.
```

## How the check works

Each non-empty source line gets a label such as A1 or B2. The checker looks for a reference immediately followed by a double-quoted passage, such as `[B2] "72 hours"`. It treats straight and curly quotation marks alike and ignores repeated whitespace. Case and punctuation matter. A quote must fit on one source line.

The checker only compares text. It cannot verify an interpretation, detect every missing citation or establish whether a source is reliable. It checks the current text, so changing line order can change the result.

The file makes no network requests. Drafts stay in memory while you switch workflows and disappear when you reload the page. Copying a prompt includes the source text. Remove confidential details before sharing it with an external service.

## Run the checks

The browser tool has no dependencies. Contributors with Node.js 20 or later can run the example and quotation tests from the repository folder.

```sh
node --test workflows.test.cjs
```

## Contributing

To suggest a workflow, include a short fictional input, the output you would expect and a mistake the workflow should catch. Please keep examples free of personal or confidential information.
