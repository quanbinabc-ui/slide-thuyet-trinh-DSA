window.SP = window.SP || {};

SP.MazeEngine = (function () {
  const ROWS = 13;
  const COLS = 21;

  // Cell types: 0 = road (w=1), 1 = wall, 2 = mud/heavy (w=5)
  function createEmpty() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  }

  function buildMaze(preset) {
    const grid = createEmpty();
    let start = { r: 6, c: 2 };
    let goal = { r: 6, c: 18 };
    let directedDAG = false;

    if (preset === "u_trap") {
      // Big U-wall facing Start -> traps greedy/flooding, A* navigates cleanly
      for (let r = 2; r <= 10; r++) grid[r][11] = 1;
      for (let c = 6; c <= 11; c++) { grid[2][c] = 1; grid[10][c] = 1; }
      for (let r = 0; r <= 4; r++) grid[r][15] = 1;
      for (let r = 8; r <= 12; r++) grid[r][15] = 1;
      grid[5][6] = 1; grid[7][6] = 1;
    } else if (preset === "corridor") {
      start = { r: 1, c: 1 };
      goal = { r: 11, c: 19 };
      // Vertical walls with alternating openings & dead-end pockets
      const walls = [
        [3, [0,1,2,3,4,5,6,7,8,9,10]],
        [6, [2,3,4,5,6,7,8,9,10,11,12]],
        [9, [0,1,2,3,4,5,6,7,8,9]],
        [12, [3,4,5,6,7,8,9,10,11,12]],
        [15, [0,1,2,3,4,5,6,7,8,9,10]],
        [18, [2,3,4,5,6,7,8,9]]
      ];
      walls.forEach(([c, rows]) => rows.forEach((r) => { grid[r][c] = 1; }));
      // Open extra shortcuts so BFS/Dijkstra/A* beat DFS dramatically
      grid[5][3] = 0; grid[7][6] = 0; grid[4][9] = 0; grid[8][12] = 0; grid[6][15] = 0;
      grid[2][12] = 1; grid[10][16] = 1; grid[10][17] = 1;
    } else if (preset === "weighted") {
      start = { r: 6, c: 1 };
      goal = { r: 6, c: 19 };
      // Thick mud swamp (weight = 5) right in the direct middle!
      for (let r = 3; r <= 9; r++) {
        for (let c = 6; c <= 14; c++) {
          grid[r][c] = 2;
        }
      }
      // Small walls guiding around edges
      grid[1][10] = 1; grid[2][10] = 1;
      grid[11][10] = 1;
    } else if (preset === "dag") {
      // Directed Acyclic Grid: ONLY moves Right (0,+1) or Down (+1,0)!
      directedDAG = true;
      start = { r: 1, c: 1 };
      goal = { r: 11, c: 19 };
      // Obstacles & heavy zones (weight 5) along top-right so BFS/DFS hit mud while Dijkstra/Bellman/Topo/A* dodge it!
      for (let r = 2; r <= 7; r++) grid[r][6] = 1;
      for (let r = 5; r <= 10; r++) grid[r][13] = 1;
      for (let r = 1; r <= 4; r++) {
        for (let c = 8; c <= 14; c++) grid[r][c] = 2;
      }
      for (let r = 7; r <= 11; r++) {
        for (let c = 15; c <= 18; c++) grid[r][c] = 2;
      }
      grid[1][1] = 0; grid[11][19] = 0;
    }

    return { grid, start, goal, directedDAG, preset };
  }

  function cellWeight(grid, r, c) {
    return grid[r][c] === 2 ? 5 : 1;
  }

  function neighbors(maze, r, c) {
    const dirs = maze.directedDAG
      ? [[0, 1], [1, 0]] // Right, Down only -> guaranteed DAG!
      : [[-1, 0], [0, 1], [1, 0], [0, -1]]; // Up, Right, Down, Left
    const res = [];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && maze.grid[nr][nc] !== 1) {
        res.push({ r: nr, c: nc, w: cellWeight(maze.grid, nr, nc) });
      }
    }
    return res;
  }

  function key(r, c) { return `${r},${c}`; }

  function buildPath(parent, start, goal) {
    const sk = key(start.r, start.c);
    const gk = key(goal.r, goal.c);
    if (!parent.has(gk) && sk !== gk) return [];
    const path = [];
    let cur = gk;
    let guard = 0;
    while (cur && guard < ROWS * COLS + 5) {
      const [r, c] = cur.split(",").map(Number);
      path.push({ r, c });
      if (cur === sk) break;
      cur = parent.get(cur);
      guard++;
    }
    return path.reverse();
  }

  function calcCost(grid, path) {
    if (path.length <= 1) return 0;
    let total = 0;
    for (let i = 1; i < path.length; i++) {
      total += cellWeight(grid, path[i].r, path[i].c);
    }
    return total;
  }

  // Run an algorithm and record ordered visited cells + final path + compute time
  function runAlgo(maze, algoId) {
    const t0 = performance.now();
    const { grid, start, goal } = maze;
    const sk = key(start.r, start.c);
    const gk = key(goal.r, goal.c);
    const visitedOrder = [];
    const parent = new Map();

    if (algoId === "dfs") {
      const seen = new Set([sk]);
      const stack = [{ r: start.r, c: start.c }];
      while (stack.length) {
        const u = stack.pop();
        const uk = key(u.r, u.c);
        visitedOrder.push(u);
        if (uk === gk) break;
        const nbs = neighbors(maze, u.r, u.c);
        for (let i = nbs.length - 1; i >= 0; i--) {
          const nb = nbs[i];
          const vk = key(nb.r, nb.c);
          if (!seen.has(vk)) {
            seen.add(vk);
            parent.set(vk, uk);
            stack.push({ r: nb.r, c: nb.c });
          }
        }
      }
    } else if (algoId === "bfs") {
      const seen = new Set([sk]);
      const q = [{ r: start.r, c: start.c }];
      let head = 0;
      let found = false;
      while (head < q.length && !found) {
        const u = q[head++];
        const uk = key(u.r, u.c);
        visitedOrder.push(u);
        for (const nb of neighbors(maze, u.r, u.c)) {
          const vk = key(nb.r, nb.c);
          if (!seen.has(vk)) {
            seen.add(vk);
            parent.set(vk, uk);
            q.push({ r: nb.r, c: nb.c });
            if (vk === gk) {
              visitedOrder.push({ r: nb.r, c: nb.c });
              found = true;
              break;
            }
          }
        }
      }
    } else if (algoId === "dijkstra" || algoId === "astar") {
      const dist = new Map([[sk, 0]]);
      const done = new Set();
      const h = (r, c) => (algoId === "astar" ? Math.abs(r - goal.r) + Math.abs(c - goal.c) : 0);
      const pq = [{ f: h(start.r, start.c), d: 0, r: start.r, c: start.c }];
      while (pq.length) {
        pq.sort((a, b) => a.f - b.f || a.d - b.d);
        const u = pq.shift();
        const uk = key(u.r, u.c);
        if (done.has(uk)) continue;
        done.add(uk);
        visitedOrder.push({ r: u.r, c: u.c });
        if (uk === gk) break;
        for (const nb of neighbors(maze, u.r, u.c)) {
          const vk = key(nb.r, nb.c);
          const nd = u.d + nb.w;
          if (nd < (dist.get(vk) ?? Infinity)) {
            dist.set(vk, nd);
            parent.set(vk, uk);
            pq.push({ f: nd + h(nb.r, nb.c), d: nd, r: nb.r, c: nb.c });
          }
        }
      }
    } else if (algoId === "bellman") {
      // Collect reachable edges to run real Bellman-Ford cleanly
      const nodes = [];
      const edges = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c] === 1) continue;
          nodes.push({ r, c, k: key(r, c) });
          for (const nb of neighbors(maze, r, c)) {
            edges.push({ uk: key(r, c), vk: key(nb.r, nb.c), vr: nb.r, vc: nb.c, w: nb.w });
          }
        }
      }
      const dist = new Map([[sk, 0]]);
      visitedOrder.push({ r: start.r, c: start.c });
      const seenVis = new Set([sk]);
      for (let round = 0; round < nodes.length - 1; round++) {
        let changed = false;
        for (const e of edges) {
          const du = dist.get(e.uk);
          if (du !== undefined && du + e.w < (dist.get(e.vk) ?? Infinity)) {
            dist.set(e.vk, du + e.w);
            parent.set(e.vk, e.uk);
            changed = true;
            if (!seenVis.has(e.vk)) {
              seenVis.add(e.vk);
              visitedOrder.push({ r: e.vr, c: e.vc });
            }
          }
        }
        if (!changed) break;
      }
    } else if (algoId === "topo") {
      if (!maze.directedDAG) {
        return { na: true };
      }
      // Topological order on Right/Down grid = diagonal order (r + c)
      const dist = new Map([[sk, 0]]);
      for (let sum = 0; sum <= ROWS + COLS - 2; sum++) {
        for (let r = 0; r < ROWS; r++) {
          const c = sum - r;
          if (c < 0 || c >= COLS || grid[r][c] === 1) continue;
          const uk = key(r, c);
          const du = dist.get(uk);
          if (du === undefined) continue;
          visitedOrder.push({ r, c });
          for (const nb of neighbors(maze, r, c)) {
            const vk = key(nb.r, nb.c);
            if (du + nb.w < (dist.get(vk) ?? Infinity)) {
              dist.set(vk, du + nb.w);
              parent.set(vk, uk);
            }
          }
        }
      }
    }

    const t1 = performance.now();
    const path = buildPath(parent, start, goal);
    const cost = calcCost(grid, path);
    return {
      na: false,
      visitedOrder,
      path,
      steps: Math.max(0, path.length - 1),
      cost,
      ms: (t1 - t0).toFixed(2)
    };
  }

  function drawMazeCanvas(canvas, maze, result, progressCount, showPath) {
    const ctx = canvas.getContext("2d");
    const cw = canvas.width / COLS;
    const ch = canvas.height / ROWS;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Base grid
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = maze.grid[r][c];
        if (cell === 1) ctx.fillStyle = "#334155";
        else if (cell === 2) ctx.fillStyle = "#78350f"; // Mud (w=5)
        else ctx.fillStyle = "#0f172a";
        ctx.fillRect(c * cw, r * ch, cw - 0.6, ch - 0.6);
      }
    }

    // Visited cells up to progressCount
    if (!result.na) {
      const limit = Math.min(progressCount, result.visitedOrder.length);
      for (let i = 0; i < limit; i++) {
        const { r, c } = result.visitedOrder[i];
        const isMud = maze.grid[r][c] === 2;
        ctx.fillStyle = isMud ? "#92400e" : "#2563eb";
        ctx.fillRect(c * cw + 0.5, r * ch + 0.5, cw - 1.5, ch - 1.5);
      }
      // Final path
      if (showPath && result.path.length) {
        ctx.fillStyle = "#facc15";
        for (const { r, c } of result.path) {
          ctx.fillRect(c * cw + 1, r * ch + 1, cw - 2.4, ch - 2.4);
        }
      }
    }

    // Start & Goal markers
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(maze.start.c * cw, maze.start.r * ch, cw - 0.5, ch - 0.5);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(maze.goal.c * cw, maze.goal.r * ch, cw - 0.5, ch - 0.5);
  }

  function mountArena(container) {
    const ALGOS = [
      { id: "dfs", name: "1. DFS (Stack)" },
      { id: "bfs", name: "2. BFS (Queue)" },
      { id: "dijkstra", name: "3. Dijkstra (Heap)" },
      { id: "bellman", name: "4. Bellman-Ford" },
      { id: "topo", name: "5. Topo + DP (DAG)" },
      { id: "astar", name: "6. A* (Manhattan)" }
    ];

    let preset = "u_trap";
    let maze = buildMaze(preset);
    let results = {};
    let frame = 0;
    let rafId = null;
    let running = false;
    let speed = 3; // cells per tick

    function computeAll() {
      results = {};
      ALGOS.forEach((a) => { results[a.id] = runAlgo(maze, a.id); });
      // Find optimal cost among valid algorithms
      const optCost = Math.min(...ALGOS.filter((a) => !results[a.id].na && results[a.id].cost > 0).map((a) => results[a.id].cost));
      ALGOS.forEach((a) => {
        if (!results[a.id].na) results[a.id].isOptimal = results[a.id].cost === optCost;
      });
    }

    function stop() {
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      const btn = container.querySelector("[data-act='race']");
      if (btn) btn.textContent = "▶ Chạy đua tất cả";
    }

    function renderPanels() {
      const gridWrap = container.querySelector(".maze-grid-panels");
      gridWrap.innerHTML = ALGOS.map((a) => {
        const res = results[a.id];
        if (res.na) {
          return `
            <div class="maze-card" data-algo="${a.id}">
              <div class="maze-card-head">
                <span>${a.name}</span>
                <span class="maze-card-stat" style="color:#fbbf24;">Chỉ chạy trên DAG</span>
              </div>
              <div class="maze-na-card">
                <strong>⚠ Không áp dụng cho mê cung vô hướng</strong>
                <span>Mê cung 4 chiều có chu trình (đi qua lại giữa 2 ô kề) nên không có thứ tự Topo. Hãy chọn <b>Mê cung 4 (DAG 1 chiều)</b> để xem đủ cả 6 thuật toán!</span>
              </div>
            </div>
          `;
        }
        return `
          <div class="maze-card" data-algo="${a.id}">
            <div class="maze-card-head">
              <span>${a.name}</span>
              <span class="maze-card-stat" data-stat="${a.id}">0 ô</span>
            </div>
            <div class="maze-canvas-wrap">
              <canvas width="252" height="156" data-canvas="${a.id}"></canvas>
            </div>
          </div>
        `;
      }).join("");
      drawFrame();
      updateTable();
    }

    function drawFrame() {
      let allDone = true;
      ALGOS.forEach((a) => {
        const res = results[a.id];
        if (res.na) return;
        const canvas = container.querySelector(`canvas[data-canvas="${a.id}"]`);
        const statEl = container.querySelector(`[data-stat="${a.id}"]`);
        if (!canvas) return;
        const done = frame >= res.visitedOrder.length;
        if (!done) allDone = false;
        drawMazeCanvas(canvas, maze, res, frame, done);
        const curVis = Math.min(frame, res.visitedOrder.length);
        statEl.textContent = done
          ? `Duyệt: ${res.visitedOrder.length} | CP: ${res.cost}`
          : `Duyệt: ${curVis} ô...`;
      });
      return allDone;
    }

    function updateTable() {
      const tbody = container.querySelector(".maze-summary-body");
      tbody.innerHTML = ALGOS.map((a) => {
        const r = results[a.id];
        if (r.na) {
          return `<tr><td><b>${a.name}</b></td><td colspan="4" style="color:#64748b;font-style:italic;">Không áp dụng (đồ thị có chu trình)</td><td><span class="badge-mid">Cần DAG</span></td></tr>`;
        }
        const done = frame >= r.visitedOrder.length;
        return `
          <tr class="${done && r.isOptimal ? "row-highlight" : ""}">
            <td><b>${a.name}</b></td>
            <td>${Math.min(frame, r.visitedOrder.length)} / ${r.visitedOrder.length}</td>
            <td>${done ? r.steps + " bước" : "..."}</td>
            <td>${done ? r.cost : "..."}</td>
            <td>${done ? r.ms + " ms" : "..."}</td>
            <td>${!done ? "⏳" : r.isOptimal ? `<span class="badge-yes">✓ Tối ưu</span>` : `<span class="badge-no">✗ Không tối ưu</span>`}</td>
          </tr>
        `;
      }).join("");
    }

    function tick() {
      if (!running) return;
      frame += speed;
      const done = drawFrame();
      updateTable();
      if (done) {
        stop();
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function startRace() {
      if (running) { stop(); return; }
      const maxLen = Math.max(...ALGOS.filter((a) => !results[a.id].na).map((a) => results[a.id].visitedOrder.length));
      if (frame >= maxLen) frame = 0;
      running = true;
      container.querySelector("[data-act='race']").textContent = "⏸ Tạm dừng";
      rafId = requestAnimationFrame(tick);
    }

    container.innerHTML = `
      <div class="maze-toolbar">
        <div class="btn-group">
          <button class="demo-btn small active-mode" data-preset="u_trap">1. Tường chữ U (Mở)</button>
          <button class="demo-btn small" data-preset="corridor">2. Hành lang nhiều ngõ cụt</button>
          <button class="demo-btn small" data-preset="weighted">3. Địa hình có Bùn (w=5)</button>
          <button class="demo-btn small" data-preset="dag">4. Lưới DAG 1 chiều (Đủ 6 TT!)</button>
        </div>
        <div class="btn-group">
          <button class="demo-btn play" data-act="race">▶ Chạy đua tất cả</button>
          <button class="demo-btn" data-act="instant">⏭ Kết quả ngay</button>
          <button class="demo-btn" data-act="reset">↺ Reset</button>
          <label class="speed-wrap">Tốc độ <input type="range" min="1" max="10" value="3" style="width:65px" data-act="speed"/></label>
        </div>
      </div>

      <div class="maze-grid-panels"></div>

      <table class="data-table dense">
        <thead>
          <tr><th>Thuật toán</th><th>Số ô đã duyệt</th><th>Độ dài</th><th>Tổng chi phí</th><th>Thời gian JS</th><th>Kết quả</th></tr>
        </thead>
        <tbody class="maze-summary-body"></tbody>
      </table>
    `;

    container.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stop();
        preset = btn.dataset.preset;
        container.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active-mode", b.dataset.preset === preset));
        maze = buildMaze(preset);
        frame = 0;
        computeAll();
        renderPanels();
      });
    });

    container.querySelector("[data-act='race']").addEventListener("click", startRace);
    container.querySelector("[data-act='reset']").addEventListener("click", () => { stop(); frame = 0; drawFrame(); updateTable(); });
    container.querySelector("[data-act='instant']").addEventListener("click", () => {
      stop();
      frame = 99999;
      drawFrame();
      updateTable();
    });
    container.querySelector("[data-act='speed']").addEventListener("input", (e) => {
      speed = Number(e.target.value);
    });

    computeAll();
    renderPanels();
    return { cleanup: stop };
  }

  return { mountArena };
})();
