"""Rebalance captions that end in one leftover word: captions.py <captions.srt> ..."""
import sys
def ts(x): h, m, s = x.replace(",", ".").split(":"); return int(h) * 3600 + int(m) * 60 + float(s)
def fm(t): return f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{t % 60:06.3f}".replace(".", ",")
for p in sys.argv[1:]:
    q = []; n = 0
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        l = b.split("\n"); s, e = map(ts, l[1].split(" --> ")); q.append([s, e, " ".join(l[2:])])
    for a, b in zip(q, q[1:]):
        if len(b[2]) <= 16 and b[0] - a[1] < 0.3 and a[2][-1] not in ".?!":
            w = (a[2] + " " + b[2]).split(); full = len(" ".join(w))
            i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - full / 2) - (6 if w[i - 1][-1] in ",:;" else 0))
            a[2], b[2] = " ".join(w[:i]), " ".join(w[i:]); a[1] = b[0] = a[0] + (b[1] - a[0]) * len(a[2]) / full; n += 1
    open(p, "w", encoding="utf8").write("\n\n".join(f"{i}\n{fm(s)} --> {fm(e)}\n{t}" for i, (s, e, t) in enumerate(q, 1)) + "\n")
    print(p, len(q), "captions,", n, "rebalanced, order ok:", all(x[0] < x[1] <= y[0] + 0.001 for x, y in zip(q, q[1:])), "longest", max(len(x[2]) for x in q))
