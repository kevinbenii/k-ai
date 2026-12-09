// What each K·AI tool asks the AI to do, plus a sample answer for visitors without a key

const aiTools = {
    study: {
        name: "Study",
        placeholder: "Paste your notes or a reading, or describe what you're studying for…",
        instructions: "Turn the student's notes into a study guide with these sections: Summary (3 to 6 key points), Key terms (each as 'term: definition'), and Practice questions (each as 'question? Answer: answer').",
        sample: {
            input: "Photosynthesis: plants use light, water and CO2 to make glucose and oxygen. Happens in chloroplasts. Light reactions make ATP and NADPH; Calvin cycle fixes carbon.",
            result: {
                title: "Study guide: Photosynthesis",
                sections: [
                    { heading: "Summary", format: "list", items: ["Plants turn light, water and carbon dioxide into glucose and oxygen.", "It happens in the chloroplasts.", "Light reactions make ATP and NADPH.", "The Calvin cycle uses them to fix carbon into sugar."] },
                    { heading: "Key terms", format: "list", items: ["Chloroplast: the organelle where photosynthesis happens.", "ATP: the cell's energy carrier.", "Calvin cycle: the steps that build sugar from carbon dioxide."] },
                    { heading: "Practice questions", format: "list", items: ["What are the two stages of photosynthesis? Answer: the light reactions and the Calvin cycle.", "What gas do plants release? Answer: oxygen."] }
                ]
            }
        }
    },
    codefixer: {
        name: "Code Fixer",
        placeholder: "Paste the code that isn't working, and the error if you have one…",
        instructions: "Review the code. Sections: Problems found (each bug and why it happens), Fixed code (format code, the corrected code as one item), and Tips (short advice to avoid it next time).",
        sample: {
            input: "def average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([]))",
            result: {
                title: "Review: average()",
                sections: [
                    { heading: "Problems found", format: "list", items: ["An empty list makes len(nums) zero, so the division raises ZeroDivisionError."] },
                    { heading: "Fixed code", format: "code", items: ["def average(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average([]))"] },
                    { heading: "Tips", format: "list", items: ["Check for empty input before dividing.", "Decide whether an empty list should return 0, None, or raise a clear error."] }
                ]
            }
        }
    },
    task: {
        name: "Task",
        placeholder: "Describe what's on your plate this week…",
        instructions: "Turn the user's to-dos into a plan. Sections: Priorities (most important first, with why), Schedule (each item as 'when: what', with a time estimate), and Risks (what could slip and how to prevent it).",
        sample: {
            input: "Finish my history essay due Friday, study for a calc quiz Thursday, work shifts Tuesday and Wednesday night, apply to two internships.",
            result: {
                title: "Plan for this week",
                sections: [
                    { heading: "Priorities", format: "list", items: ["Calc quiz (Thursday): the earliest deadline.", "History essay (Friday): the biggest task.", "Internship applications: no hard deadline, so fit them in early."] },
                    { heading: "Schedule", format: "list", items: ["Monday: outline the essay (1 h) and review calc (1 h).", "Tuesday afternoon: calc practice problems (1.5 h).", "Wednesday afternoon: draft the essay (2 h).", "Thursday evening: finish and edit the essay (2 h).", "Saturday: send both internship applications (2 h)."] },
                    { heading: "Risks", format: "list", items: ["Late shifts leave little energy: do the hard work in the afternoons.", "The essay can slip if Monday's outline is skipped."] }
                ]
            }
        }
    },
    write: {
        name: "Write",
        placeholder: "Paste a draft to improve, or describe what you want to write…",
        instructions: "Help the user write. Sections: Draft (the improved or new text, one paragraph per item), and Notes (what you changed and why).",
        sample: {
            input: "Write a short thank-you note to my manager after my internship ended.",
            result: {
                title: "Thank-you note",
                sections: [
                    { heading: "Draft", format: "list", items: ["Hi Maria,", "Thank you for a great summer. I learned more in ten weeks on your team than in any class, especially from our weekly reviews.", "I'd love to stay in touch, and I hope our paths cross again soon.", "Best,\nKevin"] },
                    { heading: "Notes", format: "list", items: ["Kept it short so it is easy to read.", "Named one specific thing you learned, which makes it feel personal."] }
                ]
            }
        }
    }
};

export default aiTools;
