// Scores local retrieval on the benchmark: hit@1, hit@3 and mean reciprocal rank (MRR).
import evalset from "@/data/evalset";
import { search, safeLens } from "@/lib/search";

const score = (rows) => {
    const count = rows.length || 1;
    const pct = (x) => Math.round((x / count) * 1000) / 10;
    return {
        questions: rows.length,
        hit1: pct(rows.filter((r) => r.rank === 1).length),
        hit3: pct(rows.filter((r) => r.rank >= 1 && r.rank <= 3).length),
        mrr: Math.round((rows.reduce((sum, r) => sum + (r.rank ? 1 / r.rank : 0), 0) / count) * 1000) / 1000
    };
};

export const evaluate = ({ lens = "student", questions = evalset } = {}) => {
    const started = Date.now();
    const rows = questions.map(({ q, expect, hard, holdout, holdout2 }) => {
        const ids = search(q, { lens: safeLens(lens), limit: 10 }).map((r) => r.tool.id);
        const rank = ids.findIndex((id) => expect.includes(id)) + 1;   // 0 = not found
        return { q, expect, top: ids.slice(0, 3), rank, hard: Boolean(hard), holdout: Boolean(holdout), holdout2: Boolean(holdout2) };
    });
    return {
        rows,
        ...score(rows),
        core: score(rows.filter((r) => !r.hard && !r.holdout && !r.holdout2)),
        hard: score(rows.filter((r) => r.hard)),
        holdout: score(rows.filter((r) => r.holdout)),
        holdout2: score(rows.filter((r) => r.holdout2)),
        ms: Date.now() - started
    };
};
