window.SP = window.SP || {};

SP.GraphEngine = (function () {
  function buildAdj(graph) {
    const adj = {};
    graph.nodes.forEach((n) => (adj[n.id] = []));
    graph.edges.forEach((e) => {
      adj[e.u].push({ to: e.v, w: e.w });
      if (!graph.directed) adj[e.v].push({ to: e.u, w: e.w });
    });
    // Sort alphabetically to match exact documented trace
    Object.keys(adj).forEach((k) => adj[k].sort((a, b) => a.to.localeCompare(b.to)));
    return adj;
  }

  function reconstructPath(parent, start, target) {
    const path = [];
    let cur = target;
    let guard = 0;
    while (cur && guard < 20) {
      path.push(cur);
      if (cur === start) break;
      cur = parent[cur];
      guard++;
    }
    return path.reverse();
  }

  function pathEdges(path, directed) {
    const set = new Set();
    for (let i = 0; i < path.length - 1; i++) {
      set.add(`${path[i]}->${path[i + 1]}`);
      if (!directed) set.add(`${path[i + 1]}->${path[i]}`);
    }
    return set;
  }

  function fmtInf(val) {
    return val === Infinity ? "∞" : String(val);
  }

  // ==================== 1. DFS TRACE ====================
  function traceDFS() {
    const g = SP.DATA.GRAPH_1;
    const adj = buildAdj(g);
    const ids = g.nodes.map((n) => n.id);
    const marked = Object.fromEntries(ids.map((id) => [id, false]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const idx = Object.fromEntries(ids.map((id) => [id, 0]));
    const stack = [];
    const steps = [];

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        current: extra.current || null,
        activeEdge: extra.activeEdge || null,
        marked: { ...marked },
        parent: { ...parent },
        idx: { ...idx },
        stack: [...stack],
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    snap(2, 2, "Khởi tạo marked[:] = False, parent[:] = -1, idx[:] = 0.");
    marked["A"] = true;
    stack.push("A");
    snap(3, 3, "Đánh dấu A đã thăm và đẩy A vào Stack S.", { current: "A", changedKey: "A" });

    while (stack.length > 0) {
      const u = stack[stack.length - 1];
      snap(5, 5, `Xem đỉnh trên cùng của Stack: u = ${u}.`, { current: u });

      if (u === g.target) {
        const path = reconstructPath(parent, g.start, g.target);
        snap(6, 6, `u == F (đích)! Dừng sớm vòng lặp.`, { current: u });
        snap(13, 13, `TruyVet(A, F): A → B → C → D → E → F (5 cạnh, tổng trọng số = 18 — KHÔNG tối ưu!).`, {
          current: "F",
          finalPath: path,
          tone: "warn"
        });
        break;
      }

      if (idx[u] < adj[u].length) {
        const v = adj[u][idx[u]].to;
        idx[u]++;
        if (!marked[v]) {
          marked[v] = true;
          parent[v] = u;
          stack.push(v);
          snap(10, 10, `[Đi sâu] Từ ${u} sang đỉnh kề chưa thăm ${v}: marked[${v}]=True, parent[${v}]=${u}, push(${v}).`, {
            current: u,
            activeEdge: { u, v, ok: true },
            changedKey: v
          });
        } else {
          snap(9, 9, `Xét đỉnh kề ${v} của ${u} (idx[${u}]=${idx[u]}): ${v} đã thăm → bỏ qua.`, {
            current: u,
            activeEdge: { u, v, ok: false }
          });
        }
      } else {
        stack.pop();
        snap(12, 12, `[Quay lui] Đỉnh ${u} đã hết đỉnh kề → pop ${u} khỏi Stack.`, { current: u });
      }
    }
    return { graph: g, steps, type: "dfs" };
  }

  // ==================== 2. BFS TRACE ====================
  function traceBFS() {
    const g = SP.DATA.GRAPH_1;
    const adj = buildAdj(g);
    const ids = g.nodes.map((n) => n.id);
    const dist = Object.fromEntries(ids.map((id) => [id, Infinity]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const q = [];
    const done = new Set();
    const steps = [];

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        current: extra.current || null,
        activeEdge: extra.activeEdge || null,
        dist: { ...dist },
        parent: { ...parent },
        done: new Set(done),
        queue: [...q],
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    snap(2, 3, "Khởi tạo distTo[:] = ∞, parent[:] = -1, hàng đợi Q rỗng.");
    dist["A"] = 0;
    q.push("A");
    snap(3, 4, "Đặt distTo[A] = 0 (Lớp 0) và đưa A vào hàng đợi Q.", { current: "A", changedKey: "A" });

    let found = false;
    while (q.length > 0 && !found) {
      const u = q.shift();
      snap(5, 6, `[Dequeue] Lấy đỉnh cũ nhất u = ${u} (Lớp ${dist[u]}) ra khỏi hàng đợi.`, { current: u });

      for (const { to: v } of adj[u]) {
        if (dist[v] === Infinity) {
          dist[v] = dist[u] + 1;
          parent[v] = u;
          q.push(v);
          snap(9, 9, `[Mở rộng] Phát hiện ${v} từ ${u}: distTo[${v}] = ${dist[v]}, parent[${v}] = ${u}, enqueue(${v}).`, {
            current: u,
            activeEdge: { u, v, ok: true },
            changedKey: v
          });
          if (v === g.target) {
            found = true;
            const path = reconstructPath(parent, g.start, g.target);
            snap(10, 10, `Phát hiện đích F ngay tại Lớp 2 → Dừng sớm!`, { current: "F", activeEdge: { u, v, ok: true } });
            snap(11, 10, `TruyVet(A, F): A → E → F (2 cạnh — ít cạnh nhất, nhưng tổng trọng số = 13 chưa tối ưu!).`, {
              current: "F",
              finalPath: path,
              tone: "warn"
            });
            break;
          }
        } else {
          snap(7, 8, `Xét đỉnh kề ${v} của ${u}: đã phát hiện (dist=${dist[v]}) → bỏ qua.`, {
            current: u,
            activeEdge: { u, v, ok: false }
          });
        }
      }
      done.add(u);
    }
    return { graph: g, steps, type: "bfs" };
  }

  // ==================== 3. DIJKSTRA TRACE ====================
  function traceDijkstra() {
    const g = SP.DATA.GRAPH_1;
    const adj = buildAdj(g);
    const ids = g.nodes.map((n) => n.id);
    const dist = Object.fromEntries(ids.map((id) => [id, Infinity]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const done = new Set();
    let pq = [];
    const settledOrder = [];
    const steps = [];

    const sortPQ = () => pq.sort((a, b) => a.d - b.d || a.id.localeCompare(b.id));

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        current: extra.current || null,
        activeEdge: extra.activeEdge || null,
        dist: { ...dist },
        parent: { ...parent },
        done: new Set(done),
        pq: pq.map((x) => ({ ...x })),
        stalePop: extra.stalePop || null,
        settledOrder: [...settledOrder],
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    snap(2, 3, "Khởi tạo distTo[:] = ∞, parent[:] = -1, done[:] = False, Min-Heap PQ rỗng.");
    dist["A"] = 0;
    pq.push({ d: 0, id: "A" });
    snap(3, 4, "distTo[A] = 0 và chèn (0, A) vào Min-Heap PQ.", { current: "A", changedKey: "A" });

    while (pq.length > 0) {
      sortPQ();
      const top = pq.shift();
      const u = top.id;
      if (done.has(u)) {
        snap(6, 7, `[Lazy Deletion] Lấy (${top.d}, ${u}) từ PQ nhưng done[${u}] == True → BỎ QUA bản ghi cũ!`, {
          current: u,
          stalePop: top
        });
        continue;
      }

      done.add(u);
      settledOrder.push(`${u}(${top.d})`);
      snap(7, 8, `[Chốt đỉnh #${settledOrder.length}] Lấy (${top.d}, ${u}) nhỏ nhất → Chốt done[${u}] = True.`, {
        current: u,
        changedKey: u
      });

      if (u === g.target) {
        const path = reconstructPath(parent, g.start, g.target);
        snap(8, 9, `u == F (đích đã chốt) → Dừng sớm vòng lặp!`, { current: "F" });
        snap(13, 13, `TruyVet(A, F): A → B → C → D → F (4 cạnh, tổng trọng số = 8 — TỐI ƯU! Đã chốt 6 đỉnh).`, {
          current: "F",
          finalPath: path,
          tone: "ok"
        });
        break;
      }

      for (const { to: v, w } of adj[u]) {
        const cand = dist[u] + w;
        if (cand < dist[v]) {
          const old = fmtInf(dist[v]);
          dist[v] = cand;
          parent[v] = u;
          pq.push({ d: cand, id: v });
          sortPQ();
          snap(12, 13, `[Relax] Cạnh ${u}→${v} (w=${w}): ${dist[u]}+${w}=${cand} < ${old} → cập nhật distTo[${v}]=${cand}, chèn (${cand}, ${v}) vào PQ.`, {
            current: u,
            activeEdge: { u, v, ok: true },
            changedKey: v
          });
        } else {
          snap(10, 11, `Xét cạnh ${u}→${v} (w=${w}): ${dist[u]}+${w}=${cand} ≥ ${fmtInf(dist[v])} → không cải thiện.`, {
            current: u,
            activeEdge: { u, v, ok: false }
          });
        }
      }
    }
    return { graph: g, steps, type: "dijkstra" };
  }

  // ==================== 4. BELLMAN-FORD TRACE ====================
  function traceBellmanFord(mode = "reverse") {
    const baseG = SP.DATA.GRAPH_2;
    const g = {
      ...baseG,
      edges: mode === "negcycle"
        ? [...baseG.edges, { u: "F", v: "D", w: -1 }]
        : [...baseG.edges]
    };
    const edgeList = mode === "reverse" ? [...g.edges].reverse() : [...g.edges];
    const ids = g.nodes.map((n) => n.id);
    const dist = Object.fromEntries(ids.map((id) => [id, Infinity]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const steps = [];
    let relaxCount = 0;

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        round: extra.round || 0,
        maxRounds: ids.length - 1,
        changedFlag: extra.changedFlag ?? false,
        activeEdge: extra.activeEdge || null,
        current: extra.current || null,
        dist: { ...dist },
        parent: { ...parent },
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        relaxCount,
        tone: extra.tone || "normal"
      });
    };

    dist["A"] = 0;
    snap(2, 2, `Khởi tạo distTo[A] = 0, các đỉnh khác = ∞. Chế độ: ${
      mode === "reverse" ? "Thứ tự cạnh NGƯỢC (tình huống xấu nhất 5 vòng)" :
      mode === "forward" ? "Thứ tự cạnh THUẬN (dừng sớm ở vòng 2)" :
      "Có thêm cạnh F→D (-1) tạo chu trình âm D→E→F→D = -1"
    }.`, { current: "A", changedKey: "A" });

    let stoppedEarly = false;
    for (let r = 1; r <= ids.length - 1; r++) {
      let changed = false;
      snap(4, 4, `Bắt đầu Vòng ${r}/${ids.length - 1}: đặt thayDoi = False, quét toàn bộ ${edgeList.length} cạnh.`, {
        round: r, changedFlag: false
      });

      for (const e of edgeList) {
        relaxCount++;
        if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
          const old = fmtInf(dist[e.v]);
          dist[e.v] = dist[e.u] + e.w;
          parent[e.v] = e.u;
          changed = true;
          snap(7, 7, `[Vòng ${r} — Relax] ${e.u}→${e.v} (w=${e.w}): ${dist[e.u]}+(${e.w})=${dist[e.v]} < ${old} → Cập nhật distTo[${e.v}]=${dist[e.v]}, thayDoi=True.`, {
            round: r, changedFlag: true, current: e.u, activeEdge: { u: e.u, v: e.v, ok: true }, changedKey: e.v
          });
        }
      }

      if (!changed) {
        stoppedEarly = true;
        snap(9, 9, `[Dừng sớm tại Vòng ${r}] Không cạnh nào cải thiện thêm (thayDoi == False) → Đã hội tụ!`, {
          round: r, changedFlag: false
        });
        break;
      } else {
        snap(8, 8, `Kết thúc Vòng ${r}: có thay đổi khoảng cách → tiếp tục vòng kế.`, {
          round: r, changedFlag: true
        });
      }
    }

    // Check negative cycle (round V)
    let negEdge = null;
    if (!stoppedEarly) {
      for (const e of edgeList) {
        if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
          negEdge = e;
          break;
        }
      }
    }

    if (negEdge) {
      snap(12, 12, `[PHÁT HIỆN CHU TRÌNH ÂM!] Vòng thứ V vẫn relax được cạnh ${negEdge.u}→${negEdge.v} (w=${negEdge.w}) → Trả về "Có chu trình âm"!`, {
        round: ids.length, activeEdge: { u: negEdge.u, v: negEdge.v, ok: true }, tone: "err"
      });
    } else {
      const path = reconstructPath(parent, g.start, g.target);
      snap(10, 10, `Vòng kiểm tra chu trình âm: Không còn cạnh nào cải thiện → An toàn!`, { round: ids.length });
      snap(13, 13, `TruyVet(A, F): A → B → C → D → E → F (5 cạnh, tổng trọng số = -1 — TỐI ƯU với cạnh âm!).`, {
        round: ids.length, finalPath: path, tone: "ok"
      });
    }

    return { graph: g, steps, type: "bellman", mode };
  }

  // ==================== 5. TOPO + DP TRACE ====================
  function traceTopoDP(phase = "dp") {
    const g = SP.DATA.GRAPH_2;
    const adj = buildAdj(g);
    const ids = g.nodes.map((n) => n.id);
    const steps = [];

    if (phase === "kahn") {
      const indeg = Object.fromEntries(ids.map((id) => [id, 0]));
      g.edges.forEach((e) => indeg[e.v]++);
      const q = ids.filter((id) => indeg[id] === 0);
      const topo = [];
      const done = new Set();

      const snap = (pLine, pyLine, msg, extra = {}) => {
        steps.push({
          pLine, pyLine, msg,
          phase: "kahn",
          current: extra.current || null,
          activeEdge: extra.activeEdge || null,
          indeg: { ...indeg },
          queue: [...q],
          topo: [...topo],
          done: new Set(done),
          changedKey: extra.changedKey || null,
          tone: extra.tone || "normal"
        });
      };

      snap(2, 2, "Tính bậcVào[:] cho mọi đỉnh trên DAG: A=0, B=1, C=2, D=2, E=2, F=2.");
      snap(3, 5, "Đưa đỉnh có bậcVào == 0 (chỉ có A) vào hàng đợi Q.", { current: "A", changedKey: "A" });

      while (q.length > 0) {
        const u = q.shift();
        topo.push(u);
        done.add(u);
        snap(5, 7, `[Dequeue] Lấy ${u} ra khỏi Q và thêm vào danh sách Topo: [${topo.join(", ")}].`, {
          current: u, changedKey: u
        });
        for (const { to: v } of adj[u]) {
          indeg[v]--;
          if (indeg[v] === 0) {
            q.push(v);
            snap(8, 10, `Giảm bậcVào[${v}] xuống 0 → Đưa ${v} vào hàng đợi Q!`, {
              current: u, activeEdge: { u, v, ok: true }, changedKey: v
            });
          } else {
            snap(7, 9, `Giảm bậcVào[${v}] còn ${indeg[v]} (chưa bằng 0).`, {
              current: u, activeEdge: { u, v, ok: false }, changedKey: v
            });
          }
        }
      }
      snap(9, 11, `Hoàn tất Pha 1: đủ 6 đỉnh → Thứ tự Topo hợp lệ = [A, B, C, D, E, F] (Không có chu trình!).`, {
        tone: "ok"
      });
      return { graph: g, steps, type: "topo_kahn" };
    }

    // Phase 2: DP 1 pass along Topo order
    const topo = ["A", "B", "C", "D", "E", "F"];
    const dist = Object.fromEntries(ids.map((id) => [id, Infinity]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const done = new Set();
    let relaxOps = 0;

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        phase: "dp",
        topo,
        topoIdx: extra.topoIdx ?? -1,
        current: extra.current || null,
        activeEdge: extra.activeEdge || null,
        dist: { ...dist },
        parent: { ...parent },
        done: new Set(done),
        relaxOps,
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    dist["A"] = 0;
    snap(3, 3, "Đã có thứ tự Topo = [A, B, C, D, E, F]. Đặt distTo[A] = 0, các đỉnh khác = ∞.", {
      current: "A", changedKey: "A"
    });

    topo.forEach((u, i) => {
      snap(4, 4, `Xét đỉnh thứ ${i + 1}/6 theo Topo: u = ${u} (distTo[${u}] = ${dist[u]} đã là giá trị cuối cùng!).`, {
        topoIdx: i, current: u
      });
      for (const { to: v, w } of adj[u]) {
        relaxOps++;
        const cand = dist[u] + w;
        if (cand < dist[v]) {
          const old = fmtInf(dist[v]);
          dist[v] = cand;
          parent[v] = u;
          snap(8, 8, `[Relax #${relaxOps}] ${u}→${v} (w=${w}): ${dist[u]}+(${w})=${cand} < ${old} → distTo[${v}]=${cand}, parent[${v}]=${u}.`, {
            topoIdx: i, current: u, activeEdge: { u, v, ok: true }, changedKey: v
          });
        } else {
          snap(7, 7, `[Relax #${relaxOps}] ${u}→${v} (w=${w}): ${cand} ≥ ${dist[v]} → giữ nguyên.`, {
            topoIdx: i, current: u, activeEdge: { u, v, ok: false }
          });
        }
      }
      done.add(u);
    });

    const path = reconstructPath(parent, g.start, g.target);
    snap(9, 9, `Hoàn tất chỉ sau ĐÚNG 1 LƯỢT (${relaxOps} phép relax vs tối đa 45 của Bellman-Ford)! Đường đi: A→B→C→D→E→F (tổng = -1).`, {
      topoIdx: 5, finalPath: path, tone: "ok"
    });
    return { graph: g, steps, type: "topo_dp" };
  }

  // ==================== 6. A* TRACE ====================
  function traceAStar() {
    const g = SP.DATA.GRAPH_1;
    const h = g.heuristic;
    const adj = buildAdj(g);
    const ids = g.nodes.map((n) => n.id);
    const dist = Object.fromEntries(ids.map((id) => [id, Infinity]));
    const parent = Object.fromEntries(ids.map((id) => [id, null]));
    const done = new Set();
    let pq = [];
    const settledOrder = [];
    const steps = [];

    const sortPQ = () => pq.sort((a, b) => a.f - b.f || a.id.localeCompare(b.id));

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        current: extra.current || null,
        activeEdge: extra.activeEdge || null,
        dist: { ...dist },
        h,
        parent: { ...parent },
        done: new Set(done),
        pq: pq.map((x) => ({ ...x })),
        stalePop: extra.stalePop || null,
        settledOrder: [...settledOrder],
        changedKey: extra.changedKey || null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    snap(2, 3, "Khởi tạo g (distTo) = ∞, done = False. Heuristic h = {A:7, B:5, C:4, D:2, E:6, F:0} (Admissible & Consistent).");
    dist["A"] = 0;
    pq.push({ f: h["A"], g: 0, id: "A" });
    snap(3, 4, "Đặt g[A]=0, f[A] = 0 + 7 = 7 → Chèn (f=7, A) vào Min-Heap PQ.", { current: "A", changedKey: "A" });

    while (pq.length > 0) {
      sortPQ();
      const top = pq.shift();
      const u = top.id;
      if (done.has(u)) {
        snap(6, 7, `[Lazy Deletion] Pop (f=${top.f}, ${u}) nhưng done[${u}] == True → BỎ QUA bản ghi cũ!`, {
          current: u, stalePop: top
        });
        continue;
      }

      done.add(u);
      settledOrder.push(`${u}(f=${top.f})`);
      snap(7, 8, `[Chốt đỉnh #${settledOrder.length}] Lấy ${u} có f=${top.f} nhỏ nhất (g=${dist[u]}, h=${h[u]}) → Chốt done[${u}]=True.`, {
        current: u, changedKey: u
      });

      if (u === g.target) {
        const path = reconstructPath(parent, g.start, g.target);
        snap(8, 9, `u == F (f=8 < f(E)=12) → Dừng sớm! Đỉnh E KHÔNG BAO GIỜ BỊ CHỐT!`, { current: "F" });
        snap(13, 13, `TruyVet(A, F): A→B→C→D→F (tổng = 8). A* chỉ chốt 5 đỉnh (bỏ qua E), ít hơn Dijkstra (6 đỉnh)!`, {
          current: "F", finalPath: path, tone: "ok"
        });
        break;
      }

      for (const { to: v, w } of adj[u]) {
        const candG = dist[u] + w;
        if (candG < dist[v]) {
          const oldG = fmtInf(dist[v]);
          dist[v] = candG;
          parent[v] = u;
          const newF = candG + h[v];
          pq.push({ f: newF, g: candG, id: v });
          sortPQ();
          snap(12, 13, `[Relax trên g] ${u}→${v} (w=${w}): g mới=${candG} < ${oldG} → f[${v}]=${candG}+${h[v]}=${newF}, chèn (f=${newF}, ${v}).`, {
            current: u, activeEdge: { u, v, ok: true }, changedKey: v
          });
        } else {
          snap(10, 11, `Xét ${u}→${v} (w=${w}): g mới=${candG} ≥ ${fmtInf(dist[v])} → bỏ qua.`, {
            current: u, activeEdge: { u, v, ok: false }
          });
        }
      }
    }
    return { graph: g, steps, type: "astar" };
  }

  // ==================== 7. LEETCODE 1928 TRACE ====================
  function traceLC1928() {
    const g = SP.DATA.LC_1928;
    const adj = buildAdj(g);
    const n = g.fees.length;
    const minTime = Array(n).fill(Infinity);
    minTime[0] = 0;
    let pq = [{ cost: g.fees[0], u: 0, time: 0 }];
    const visitedPop = new Set();
    const steps = [];

    const sortPQ = () => pq.sort((a, b) => a.cost - b.cost || a.time - b.time);

    const snap = (pLine, pyLine, msg, extra = {}) => {
      steps.push({
        pLine, pyLine, msg,
        current: extra.current !== undefined ? String(extra.current) : null,
        activeEdge: extra.activeEdge || null,
        minTime: [...minTime],
        pq: pq.map((x) => ({ ...x })),
        visitedPop: new Set(visitedPop),
        changedKey: extra.changedKey !== undefined ? String(extra.changedKey) : null,
        finalPath: extra.finalPath || null,
        tone: extra.tone || "normal"
      });
    };

    snap(4, 6, "Khởi tạo min_time = [0, ∞, ∞, ∞, ∞, ∞]. Đẩy trạng thái ban đầu (cost=5, u=0, time=0) vào Min-Heap.", {
      current: 0, changedKey: 0
    });

    let popStep = 0;
    while (pq.length > 0) {
      sortPQ();
      const { cost, u, time } = pq.shift();
      popStep++;
      visitedPop.add(String(u));

      snap(6, 8, `[Bước ${popStep}] Pop trạng thái rẻ nhất (${cost}, u=${u}, time=${time}) khỏi Min-Heap.`, {
        current: u
      });

      if (u === n - 1) {
        snap(7, 9, `Đỉnh u = 5 là ĐÍCH (n-1)! Dừng ngay lập tức → Output = ${cost} (Đường 0→1→2→5, time=30 ≤ 30; bỏ qua hoàn toàn nhánh 3–4!).`, {
          current: 5,
          finalPath: ["0", "1", "2", "5"],
          tone: "ok"
        });
        break;
      }

      for (const { to, w } of adj[String(u)]) {
        const v = Number(to);
        const nt = time + w;
        const nc = cost + g.fees[v];
        if (nt <= g.maxTime && nt < minTime[v]) {
          minTime[v] = nt;
          pq.push({ cost: nc, u: v, time: nt });
          sortPQ();
          snap(13, 15, `Từ ${u}→${v} (+${w}p): next_time=${nt} ≤ 30 và < min_time[${v}] → Cập nhật min_time[${v}]=${nt}, push (${nc}, ${v}, ${nt}).`, {
            current: u, activeEdge: { u: String(u), v: String(v), ok: true }, changedKey: v
          });
        } else {
          snap(11, 13, `Từ ${u}→${v}: next_time=${nt} (vượt maxTime hoặc ≥ min_time[${v}]=${fmtInf(minTime[v])}) → Cắt nhánh!`, {
            current: u, activeEdge: { u: String(u), v: String(v), ok: false }
          });
        }
      }
    }
    return { graph: g, steps, type: "lc1928" };
  }

  // ==================== SVG RENDERER ====================
  function renderGraphSVG(traceObj, stepIdx) {
    const g = traceObj.graph;
    const st = traceObj.steps[stepIdx];
    const pEdges = st.finalPath ? pathEdges(st.finalPath, g.directed) : new Set();
    const posMap = Object.fromEntries(g.nodes.map((n) => [n.id, n]));
    const markerId = `arrow-${traceObj.type}-${Math.floor(Math.random() * 10000)}`;
    const R = 25;

    let defs = "";
    if (g.directed) {
      defs = `<defs>
        <marker id="${markerId}-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
        </marker>
        <marker id="${markerId}-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="${markerId}-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
        </marker>
        <marker id="${markerId}-path" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
        </marker>
      </defs>`;
    }

    const edgeElems = g.edges.map((e) => {
      const a = posMap[e.u], b = posMap[e.v];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const x1 = a.x + ux * R, y1 = a.y + uy * R;
      const x2 = b.x - ux * (R + (g.directed ? 5 : 0)), y2 = b.y - uy * (R + (g.directed ? 5 : 0));

      const isFinal = pEdges.has(`${e.u}->${e.v}`);
      const isAct = st.activeEdge && (
        (st.activeEdge.u === e.u && st.activeEdge.v === e.v) ||
        (!g.directed && st.activeEdge.u === e.v && st.activeEdge.v === e.u)
      );
      const isNeg = e.w < 0;

      let stroke = isNeg ? "#ef4444" : "#cbd5e1";
      let width = isNeg ? 2.6 : 2.2;
      let marker = g.directed ? `url(#${markerId}-${isNeg ? "neg" : "norm"})` : "";

      if (isFinal) {
        stroke = "#059669";
        width = 4.4;
        if (g.directed) marker = `url(#${markerId}-path)`;
      } else if (isAct) {
        stroke = st.activeEdge.ok ? "#7c3aed" : "#f59e0b";
        width = 3.8;
        if (g.directed) marker = `url(#${markerId}-act)`;
      }

      // Curve extra negative cycle edge F->D slightly so it doesn't overlap D->F
      const isCurve = e.u === "F" && e.v === "D";
      let pathD, mx, my;
      if (isCurve) {
        const cx = (x1 + x2) / 2 + 18, cy = (y1 + y2) / 2 - 42;
        pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
        mx = cx; my = cy + 6;
      } else {
        pathD = `M ${x1} ${y1} L ${x2} ${y2}`;
        mx = (a.x + b.x) / 2 - uy * 12;
        my = (a.y + b.y) / 2 + ux * 12;
      }

      const labelBg = isNeg ? "#fee2e2" : isFinal ? "#d1fae5" : "#ffffff";
      const labelFg = isNeg ? "#b91c1c" : isFinal ? "#065f46" : "#1e293b";
      return `
        <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${width}" ${marker ? `marker-end="${marker}"` : ""} stroke-linecap="round"/>
        <rect x="${mx - 15}" y="${my - 11}" width="30" height="21" rx="6" fill="${labelBg}" stroke="${isNeg ? "#fca5a5" : "#cbd5e1"}" stroke-width="1.2"/>
        <text x="${mx}" y="${my + 4}" text-anchor="middle" font-size="13" font-weight="900" fill="${labelFg}" font-family="Consolas, monospace">${e.w}</text>
      `;
    }).join("");

    const nodeElems = g.nodes.map((n) => {
      const id = n.id;
      const isCurr = st.current === id;
      const inFinal = st.finalPath && st.finalPath.includes(id);
      let isDone = false, inFrontier = false;

      if (traceObj.type === "dfs") {
        isDone = st.marked[id] && !st.stack.includes(id);
        inFrontier = st.stack.includes(id);
      } else if (traceObj.type === "bfs") {
        isDone = st.done.has(id);
        inFrontier = st.queue.includes(id);
      } else if (traceObj.type === "dijkstra" || traceObj.type === "astar") {
        isDone = st.done.has(id);
        inFrontier = !isDone && st.pq.some((x) => x.id === id);
      } else if (traceObj.type === "bellman") {
        inFrontier = st.dist[id] !== Infinity;
      } else if (traceObj.type === "topo_kahn" || traceObj.type === "topo_dp") {
        isDone = st.done.has(id);
        inFrontier = (st.queue && st.queue.includes(id)) || (st.dist && st.dist[id] !== Infinity);
      } else if (traceObj.type === "lc1928") {
        isDone = st.visitedPop.has(id);
        inFrontier = st.pq.some((x) => String(x.u) === id);
      }

      let fill = "#f1f5f9", stroke = "#94a3b8", sw = 2.2, textCol = "#0f172a";
      if (inFinal) { fill = "#d1fae5"; stroke = "#059669"; sw = 3.5; textCol = "#065f46"; }
      else if (isCurr) { fill = "#fef3c7"; stroke = "#d97706"; sw = 3.5; textCol = "#92400e"; }
      else if (isDone) { fill = "#d1fae5"; stroke = "#10b981"; sw = 2.6; textCol = "#065f46"; }
      else if (inFrontier) { fill = "#dbeafe"; stroke = "#2563eb"; sw = 2.6; textCol = "#1e40af"; }

      // Sub-badge info near node
      let badge = "";
      if (traceObj.type === "astar") {
        const gv = fmtInf(st.dist[id]);
        const hv = st.h[id];
        const fv = st.dist[id] === Infinity ? "∞" : st.dist[id] + hv;
        badge = `<rect x="${n.x - 42}" y="${n.y + 27}" width="84" height="20" rx="6" fill="#ffffff" stroke="#94a3b8"/>
                 <text x="${n.x}" y="${n.y + 41}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a" font-family="Consolas, monospace">g:${gv} h:${hv} f:${fv}</text>`;
      } else if (traceObj.type === "lc1928") {
        const mt = fmtInf(st.minTime[Number(id)]);
        badge = `<rect x="${n.x - 28}" y="${n.y - 46}" width="56" height="18" rx="5" fill="#eff6ff" stroke="#60a5fa"/>
                 <text x="${n.x}" y="${n.y - 33}" text-anchor="middle" font-size="12" font-weight="900" fill="#1d4ed8" font-family="Consolas, monospace">phí:${n.fee}</text>
                 <text x="${n.x}" y="${n.y + 42}" text-anchor="middle" font-size="12" font-weight="800" fill="#334155" font-family="Consolas, monospace">t:${mt}</text>`;
      } else if (traceObj.type === "topo_kahn") {
        const deg = st.indeg[id];
        badge = `<rect x="${n.x - 24}" y="${n.y + 27}" width="48" height="19" rx="5" fill="#ffffff" stroke="#94a3b8"/>
                 <text x="${n.x}" y="${n.y + 40}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a" font-family="Consolas, monospace">in=${deg}</text>`;
      } else if (st.dist) {
        const dv = fmtInf(st.dist[id]);
        const topoBadge = traceObj.type === "topo_dp" ? `#${st.topo.indexOf(id) + 1}|` : "";
        badge = `<rect x="${n.x - 30}" y="${n.y + 27}" width="60" height="19" rx="6" fill="#ffffff" stroke="#94a3b8"/>
                 <text x="${n.x}" y="${n.y + 40}" text-anchor="middle" font-size="12" font-weight="900" fill="${dv === "∞" ? "#94a3b8" : "#0f172a"}" font-family="Consolas, monospace">${topoBadge}d=${dv}</text>`;
      }

      const roleTag = n.role
        ? `<text x="${n.x}" y="${n.y - 30}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1d4ed8">${n.role === "s" ? "START (s)" : "TARGET (t)"}</text>`
        : "";

      return `
        <g>
          ${roleTag}
          <circle cx="${n.x}" cy="${n.y}" r="${R}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${n.x}" y="${n.y + 6}" text-anchor="middle" font-size="17" font-weight="900" fill="${textCol}">${id}</text>
          ${badge}
        </g>
      `;
    }).join("");

    return `<svg viewBox="0 0 540 315" xmlns="http://www.w3.org/2000/svg">${defs}${edgeElems}${nodeElems}</svg>`;
  }

  // ==================== STATE HTML RENDERER ====================
  function renderStateHTML(traceObj, stepIdx) {
    const st = traceObj.steps[stepIdx];
    const ids = traceObj.graph.nodes.map((n) => n.id);

    const makeTable = (rows) => `
      <table class="state-table">
        <thead><tr><th>Đỉnh</th>${ids.map((id) => `<th>${id}</th>`).join("")}</tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <th>${r.label}</th>
              ${ids.map((id) => {
                const cls = st.changedKey === id ? "changed" : (st.done && st.done.has(id) ? "settled" : "");
                return `<td class="${cls}">${r.fn(id)}</td>`;
              }).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    `;

    if (traceObj.type === "dfs") {
      const stackHtml = st.stack.length
        ? st.stack.map((x, i) => `<span class="ds-pill ${i === st.stack.length - 1 ? "top" : ""}">${x}${i === st.stack.length - 1 ? " (top)" : ""}</span>`).join("")
        : `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Stack S:</span><div class="ds-items">${stackHtml}</div></div>
        ${makeTable([
          { label: "marked", fn: (id) => (st.marked[id] ? "T" : "F") },
          { label: "parent", fn: (id) => st.parent[id] || "-" },
          { label: "idx", fn: (id) => st.idx[id] }
        ])}
      `;
    }

    if (traceObj.type === "bfs") {
      const qHtml = st.queue.length
        ? st.queue.map((x, i) => `<span class="ds-pill ${i === 0 ? "top" : ""}">${x}${i === 0 ? " (front)" : ""}</span>`).join("")
        : `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Queue Q:</span><div class="ds-items">${qHtml}</div></div>
        ${makeTable([
          { label: "distTo", fn: (id) => fmtInf(st.dist[id]) },
          { label: "parent", fn: (id) => st.parent[id] || "-" }
        ])}
      `;
    }

    if (traceObj.type === "dijkstra") {
      const pqHtml = [
        st.stalePop ? `<span class="ds-pill stale">(${st.stalePop.d}, ${st.stalePop.id}) cũ!</span>` : "",
        ...st.pq.map((x, i) => `<span class="ds-pill ${st.done.has(x.id) ? "stale" : i === 0 ? "top" : ""}">(${x.d}, ${x.id})</span>`)
      ].filter(Boolean).join("") || `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Min-Heap:</span><div class="ds-items">${pqHtml}</div></div>
        <div class="ds-row"><span class="ds-label">Đã chốt:</span><div class="ds-items">${
          st.settledOrder.length ? st.settledOrder.map((x) => `<span class="ds-pill done">${x}</span>`).join("") : `<span class="ds-empty">Chưa</span>`
        }</div></div>
        ${makeTable([
          { label: "distTo", fn: (id) => fmtInf(st.dist[id]) },
          { label: "parent", fn: (id) => st.parent[id] || "-" },
          { label: "done", fn: (id) => (st.done.has(id) ? "✓" : "·") }
        ])}
      `;
    }

    if (traceObj.type === "bellman") {
      return `
        <div class="ds-row">
          <span class="ds-label">Trạng thái:</span>
          <div class="ds-items">
            <span class="ds-pill top">Vòng: ${st.round} / ${st.maxRounds}</span>
            <span class="ds-pill ${st.changedFlag ? "done" : ""}">thayDoi = ${st.changedFlag ? "True" : "False"}</span>
            <span class="ds-pill">Lượt relax: ${st.relaxCount}</span>
          </div>
        </div>
        ${makeTable([
          { label: "distTo", fn: (id) => fmtInf(st.dist[id]) },
          { label: "parent", fn: (id) => st.parent[id] || "-" }
        ])}
      `;
    }

    if (traceObj.type === "topo_kahn") {
      const qHtml = st.queue.length
        ? st.queue.map((x, i) => `<span class="ds-pill ${i === 0 ? "top" : ""}">${x}</span>`).join("")
        : `<span class="ds-empty">Rỗng</span>`;
      const tHtml = st.topo.length
        ? st.topo.map((x) => `<span class="ds-pill done">${x}</span>`).join("")
        : `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Queue Q:</span><div class="ds-items">${qHtml}</div></div>
        <div class="ds-row"><span class="ds-label">Topo[]:</span><div class="ds-items">${tHtml}</div></div>
        ${makeTable([{ label: "bậcVào", fn: (id) => st.indeg[id] }])}
      `;
    }

    if (traceObj.type === "topo_dp") {
      const tHtml = st.topo.map((x, i) => `<span class="ds-pill ${i === st.topoIdx ? "top" : i < st.topoIdx ? "done" : ""}">${x}</span>`).join("");
      return `
        <div class="ds-row"><span class="ds-label">Thứ tự Topo:</span><div class="ds-items">${tHtml} <span class="ds-pill">Relax: ${st.relaxOps}/9</span></div></div>
        ${makeTable([
          { label: "distTo", fn: (id) => fmtInf(st.dist[id]) },
          { label: "parent", fn: (id) => st.parent[id] || "-" }
        ])}
      `;
    }

    if (traceObj.type === "astar") {
      const pqHtml = [
        st.stalePop ? `<span class="ds-pill stale">(f=${st.stalePop.f}, ${st.stalePop.id}) cũ!</span>` : "",
        ...st.pq.map((x, i) => `<span class="ds-pill ${st.done.has(x.id) ? "stale" : i === 0 ? "top" : ""}">(f=${x.f}, ${x.id})</span>`)
      ].filter(Boolean).join("") || `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Min-Heap f:</span><div class="ds-items">${pqHtml}</div></div>
        ${makeTable([
          { label: "g (dist)", fn: (id) => fmtInf(st.dist[id]) },
          { label: "h(v)", fn: (id) => st.h[id] },
          { label: "f=g+h", fn: (id) => (st.dist[id] === Infinity ? "∞" : st.dist[id] + st.h[id]) },
          { label: "done", fn: (id) => (st.done.has(id) ? "✓" : "·") }
        ])}
      `;
    }

    if (traceObj.type === "lc1928") {
      const pqHtml = st.pq.length
        ? st.pq.map((x, i) => `<span class="ds-pill ${i === 0 ? "top" : ""}">(c=${x.cost}, u=${x.u}, t=${x.time})</span>`).join("")
        : `<span class="ds-empty">Rỗng</span>`;
      return `
        <div class="ds-row"><span class="ds-label">Min-Heap pq:</span><div class="ds-items">${pqHtml}</div></div>
        ${makeTable([
          { label: "passingFee", fn: (id) => SP.DATA.LC_1928.fees[Number(id)] },
          { label: "min_time", fn: (id) => fmtInf(st.minTime[Number(id)]) }
        ])}
      `;
    }

    return "";
  }

  // ==================== MOUNT INTERACTIVE WIDGET ====================
  function mountDemo(container, config) {
    let lang = "pseudo";
    let mode = config.defaultMode || "default";
    let traceObj = config.buildTrace(mode);
    let stepIdx = 0;
    let timer = null;
    let speedMs = 950;

    const codeKey = () => (typeof config.codeKey === "function" ? config.codeKey(mode) : config.codeKey);

    function renderCode() {
      const lines = SP.DATA.CODE[codeKey()][lang];
      const st = traceObj.steps[stepIdx];
      const activeLine = lang === "pseudo" ? st.pLine : st.pyLine;
      const codeEl = container.querySelector(".code-scroll");
      codeEl.innerHTML = lines.map((line, idx) => {
        const ln = idx + 1;
        const safe = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `<div class="code-line ${ln === activeLine ? "active-line" : ""}"><span class="line-no">${ln}</span><span>${safe}</span></div>`;
      }).join("");
      const activeEl = codeEl.querySelector(".active-line");
      if (activeEl) activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function renderAll() {
      const st = traceObj.steps[stepIdx];
      renderCode();
      container.querySelector(".state-panel").innerHTML = renderStateHTML(traceObj, stepIdx);
      container.querySelector(".graph-svg-wrap").innerHTML = renderGraphSVG(traceObj, stepIdx);
      const exp = container.querySelector(".step-explain");
      exp.className = "step-explain" + (st.tone === "ok" ? " result-ok" : st.tone === "warn" ? " result-warn" : st.tone === "err" ? " result-err" : "");
      exp.innerHTML = `<span>${st.msg}</span>`;
      container.querySelector(".step-counter").textContent = `Bước ${stepIdx + 1} / ${traceObj.steps.length}`;
      const playBtn = container.querySelector("[data-act='play']");
      playBtn.textContent = timer ? "⏸ Tạm dừng" : "▶ Chạy";
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      const playBtn = container.querySelector("[data-act='play']");
      if (playBtn) playBtn.textContent = "▶ Chạy";
    }

    function play() {
      if (timer) { stop(); return; }
      if (stepIdx >= traceObj.steps.length - 1) stepIdx = 0;
      timer = setInterval(() => {
        if (stepIdx < traceObj.steps.length - 1) {
          stepIdx++;
          renderAll();
        } else {
          stop();
        }
      }, speedMs);
      renderAll();
    }

    const modeButtons = config.modes
      ? `<div class="btn-group">${config.modes.map((m) =>
          `<button class="demo-btn small ${m.id === mode ? "active-mode" : ""}" data-mode="${m.id}">${m.label}</button>`
        ).join("")}</div>`
      : "";

    container.innerHTML = `
      <div class="grid-2-code">
        <div class="demo-left">
          <div class="code-panel">
            <div class="code-toolbar">
              <div class="code-tabs">
                <button class="tab-btn active" data-lang="pseudo">Mã giả tiếng Việt</button>
                <button class="tab-btn" data-lang="python">Code Python</button>
              </div>
              <span style="font-size:11px;color:#94a3b8;font-weight:600;">Highlight theo bước</span>
            </div>
            <div class="code-scroll"></div>
          </div>
          <div class="state-panel"></div>
        </div>

        <div class="demo-right">
          <div class="graph-box">
            <div class="graph-topbar">
              <div class="legend-strip">
                <span><i class="legend-dot" style="background:#f1f5f9;border:1px solid #94a3b8"></i>Chưa thăm</span>
                <span><i class="legend-dot" style="background:#3b82f6"></i>Frontier</span>
                <span><i class="legend-dot" style="background:#f59e0b"></i>Đang xét</span>
                <span><i class="legend-dot" style="background:#10b981"></i>Đã chốt / Đường đi</span>
              </div>
              ${modeButtons}
            </div>
            <div class="graph-svg-wrap"></div>
          </div>
          <div class="step-explain"></div>
          <div class="demo-controls">
            <div class="btn-group">
              <button class="demo-btn" data-act="reset" title="Đặt lại">⏮ Reset</button>
              <button class="demo-btn" data-act="prev" title="Bước trước">◀ Lùi</button>
              <button class="demo-btn play" data-act="play" title="Chạy / Tạm dừng">▶ Chạy</button>
              <button class="demo-btn" data-act="next" title="Bước tiếp">Tiếp ▶</button>
              <button class="demo-btn" data-act="end" title="Tới kết quả cuối">⏭ Cuối</button>
            </div>
            <div class="btn-group">
              <label class="speed-wrap">Tốc độ
                <input type="range" min="250" max="1600" step="150" value="950" style="width:72px;direction:rtl;" data-act="speed"/>
              </label>
              <span class="step-counter"></span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire events
    container.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lang = btn.dataset.lang;
        container.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
        renderCode();
      });
    });

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stop();
        mode = btn.dataset.mode;
        container.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active-mode", b.dataset.mode === mode));
        traceObj = config.buildTrace(mode);
        stepIdx = 0;
        renderAll();
      });
    });

    container.querySelector("[data-act='reset']").addEventListener("click", () => { stop(); stepIdx = 0; renderAll(); });
    container.querySelector("[data-act='prev']").addEventListener("click", () => { stop(); if (stepIdx > 0) stepIdx--; renderAll(); });
    container.querySelector("[data-act='next']").addEventListener("click", () => { stop(); if (stepIdx < traceObj.steps.length - 1) stepIdx++; renderAll(); });
    container.querySelector("[data-act='end']").addEventListener("click", () => { stop(); stepIdx = traceObj.steps.length - 1; renderAll(); });
    container.querySelector("[data-act='play']").addEventListener("click", play);
    container.querySelector("[data-act='speed']").addEventListener("input", (e) => {
      speedMs = Number(e.target.value);
      if (timer) { stop(); play(); }
    });

    renderAll();
    return { cleanup: stop };
  }

  return {
    traceDFS,
    traceBFS,
    traceDijkstra,
    traceBellmanFord,
    traceTopoDP,
    traceAStar,
    traceLC1928,
    mountDemo
  };
})();
