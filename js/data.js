window.SP = window.SP || {};

SP.DATA = {
  // Đồ thị 1 (vô hướng): s = A, t = F — Dùng cho DFS, BFS, Dijkstra, A*
  GRAPH_1: {
    directed: false,
    start: "A",
    target: "F",
    nodes: [
      { id: "A", x: 65, y: 145, role: "s" },
      { id: "B", x: 195, y: 52 },
      { id: "C", x: 195, y: 185 },
      { id: "D", x: 350, y: 112 },
      { id: "E", x: 265, y: 265 },
      { id: "F", x: 475, y: 170, role: "t" }
    ],
    edges: [
      { u: "A", v: "B", w: 2 },
      { u: "A", v: "C", w: 5 },
      { u: "A", v: "E", w: 6 },
      { u: "B", v: "C", w: 1 },
      { u: "B", v: "D", w: 4 },
      { u: "C", v: "D", w: 2 },
      { u: "D", v: "E", w: 6 },
      { u: "D", v: "F", w: 3 },
      { u: "E", v: "F", w: 7 }
    ],
    // Heuristic Admissible & Consistent đã kiểm chứng trên mọi cạnh
    heuristic: { A: 7, B: 5, C: 4, D: 2, E: 6, F: 0 }
  },

  // Đồ thị 2 (có hướng, có cạnh âm, là DAG): s = A, t = F — Dùng cho Bellman-Ford, Topo+DP
  GRAPH_2: {
    directed: true,
    start: "A",
    target: "F",
    nodes: [
      { id: "A", x: 65, y: 145, role: "s" },
      { id: "B", x: 195, y: 52 },
      { id: "C", x: 195, y: 185 },
      { id: "D", x: 350, y: 112 },
      { id: "E", x: 265, y: 265 },
      { id: "F", x: 475, y: 170, role: "t" }
    ],
    edges: [
      { u: "A", v: "B", w: 2 },
      { u: "A", v: "C", w: 5 },
      { u: "A", v: "E", w: 6 },
      { u: "B", v: "C", w: -1 },
      { u: "B", v: "D", w: 4 },
      { u: "C", v: "D", w: -2 },
      { u: "D", v: "E", w: 3 },
      { u: "D", v: "F", w: 3 },
      { u: "E", v: "F", w: -3 }
    ]
  },

  // LeetCode 1928 — Example 1
  LC_1928: {
    directed: false,
    maxTime: 30,
    fees: [5, 1, 2, 20, 20, 3],
    nodes: [
      { id: "0", x: 65, y: 150, fee: 5, role: "s" },
      { id: "1", x: 195, y: 68, fee: 1 },
      { id: "2", x: 345, y: 68, fee: 2 },
      { id: "3", x: 195, y: 232, fee: 20 },
      { id: "4", x: 345, y: 232, fee: 20 },
      { id: "5", x: 475, y: 150, fee: 3, role: "t" }
    ],
    edges: [
      { u: "0", v: "1", w: 10 },
      { u: "1", v: "2", w: 10 },
      { u: "2", v: "5", w: 10 },
      { u: "0", v: "3", w: 1 },
      { u: "3", v: "4", w: 10 },
      { u: "4", v: "5", w: 15 }
    ]
  },

  CODE: {
    dfs: {
      pseudo: [
        "Thủ tục TimDuongDi_DFS_Stack(start, target):",
        "    Khởi tạo marked[:] = False, parent[:] = -1, idx[:] = 0",
        "    Tạo ngăn xếp S rỗng; marked[start] = True; S.đẩy_vào(start)",
        "    while S chưa rỗng:",
        "        u = S.xem_đỉnh()                    // đỉnh đang đứng",
        "        Nếu u == target thì: Dừng vòng lặp  // dừng sớm",
        "        Nếu idx[u] < số đỉnh kề của u thì:",
        "            v = đỉnh kề thứ idx[u] của u; idx[u] += 1",
        "            Nếu marked[v] == False thì:     // [1] Đi sâu",
        "                marked[v] = True; parent[v] = u; S.đẩy_vào(v)",
        "        Ngược lại:                          // [2] Quay lui",
        "            S.lấy_ra()",
        "    Nếu marked[target]: Trả về TruyVet(start, target)",
        "    Ngược lại: Trả về \"Không có đường đi\""
      ],
      python: [
        "def dfs_stack(adj, start, target):",
        "    marked = {u: False for u in adj}; parent = {}; idx = {u: 0 for u in adj}",
        "    stack = [start]; marked[start] = True",
        "    while stack:",
        "        u = stack[-1]                       # xem đỉnh trên cùng",
        "        if u == target: break               # dừng sớm khi chạm đích",
        "        if idx[u] < len(adj[u]):",
        "            v = adj[u][idx[u]]; idx[u] += 1",
        "            if not marked[v]:               # [1] Đi sâu",
        "                marked[v] = True; parent[v] = u; stack.append(v)",
        "        else:                               # [2] Quay lui",
        "            stack.pop()",
        "    return reconstruct(parent, start, target) if marked[target] else None",
        "    # TruyVet lần ngược parent từ target về start"
      ]
    },

    bfs: {
      pseudo: [
        "Thủ tục TimDuongDi_BFS(start, target):",
        "    Khởi tạo distTo[:] = ∞, parent[:] = -1, hàng đợi Q rỗng",
        "    distTo[start] = 0; Q.enqueue(start)",
        "    while Q chưa rỗng:",
        "        u = Q.dequeue()                     // [1] Lấy đỉnh cũ nhất",
        "        Cho mỗi đỉnh kề v của u:            // [2] Mở rộng theo lớp",
        "            Nếu distTo[v] == ∞ thì:",
        "                distTo[v] = distTo[u] + 1; parent[v] = u",
        "                Q.enqueue(v)",
        "                Nếu v == target thì: Dừng cả hai vòng lặp",
        "    Nếu distTo[target] != ∞: Trả về TruyVet(start, target)",
        "    Ngược lại: Trả về \"Không có đường đi\""
      ],
      python: [
        "from collections import deque",
        "def bfs(adj, start, target):",
        "    dist = {u: float('inf') for u in adj}; parent = {}; dist[start] = 0",
        "    q = deque([start])",
        "    while q:",
        "        u = q.popleft()                     # [1] Dequeue đỉnh cũ nhất",
        "        for v in adj[u]:                    # [2] Mở rộng đỉnh kề",
        "            if dist[v] == float('inf'):",
        "                dist[v] = dist[u] + 1; parent[v] = u; q.append(v)",
        "                if v == target: return reconstruct(parent, start, target)",
        "    return None",
        "    # Lần đầu phát hiện đích đảm bảo ít cạnh nhất"
      ]
    },

    dijkstra: {
      pseudo: [
        "Thủ tục TimDuongDi_Dijkstra(start, target):",
        "    Khởi tạo distTo[:] = ∞, parent[:] = -1, done[:] = False, PQ rỗng",
        "    distTo[start] = 0; PQ.insert(start, 0)",
        "    while PQ chưa rỗng:",
        "        u = PQ.extractMin()                 // lấy đỉnh dist nhỏ nhất",
        "        Nếu done[u] == True: Bỏ qua         // Lazy Deletion (bản ghi cũ)",
        "        done[u] = True                      // [1] Chốt đỉnh u",
        "        Nếu u == target: Dừng vòng lặp      // dừng sớm: đích đã chốt",
        "        Cho mỗi cạnh (u → v, w):            // [2] Cập nhật (Relax)",
        "            Nếu distTo[u] + w < distTo[v]:",
        "                distTo[v] = distTo[u] + w; parent[v] = u",
        "                PQ.insert(v, distTo[v])     // có thể chèn nhiều lần",
        "    Trả về TruyVet(start, target) nếu distTo[target] != ∞"
      ],
      python: [
        "import heapq",
        "def dijkstra(adj, start, target):",
        "    dist = {u: float('inf') for u in adj}; parent = {}; done = set()",
        "    dist[start] = 0; pq = [(0, start)]",
        "    while pq:",
        "        d, u = heapq.heappop(pq)            # lấy đỉnh dist nhỏ nhất",
        "        if u in done: continue              # bỏ qua bản ghi cũ",
        "        done.add(u)                         # [1] Chốt đỉnh u",
        "        if u == target: break               # dừng sớm khi chốt đích",
        "        for v, w in adj[u]:                 # [2] Relax đỉnh kề",
        "            if dist[u] + w < dist[v]:",
        "                dist[v] = dist[u] + w; parent[v] = u",
        "                heapq.heappush(pq, (dist[v], v))"
      ]
    },

    bellman: {
      pseudo: [
        "Thủ tục TimDuongDi_BellmanFord(start, target):",
        "    Khởi tạo distTo[:] = ∞, parent[:] = -1; distTo[start] = 0",
        "    Lặp V - 1 vòng:                         // [2] Lặp tối đa V - 1 vòng",
        "        thayDoi = False",
        "        Cho mỗi cạnh (u → v, w) trong E:    // [1] Relax mọi cạnh",
        "            Nếu distTo[u] ≠ ∞ và distTo[u] + w < distTo[v]:",
        "                distTo[v] = distTo[u] + w; parent[v] = u",
        "                thayDoi = True",
        "        Nếu thayDoi == False: Dừng sớm      // đã hội tụ!",
        "    Cho mỗi cạnh (u → v, w) trong E:        // [3] Kiểm tra chu trình âm",
        "        Nếu distTo[u] ≠ ∞ và distTo[u] + w < distTo[v]:",
        "            Trả về \"Có chu trình âm\"",
        "    Trả về TruyVet(start, target) nếu distTo[target] != ∞"
      ],
      python: [
        "def bellman_ford(nodes, edges, start, target):",
        "    dist = {u: float('inf') for u in nodes}; parent = {}; dist[start] = 0",
        "    for _ in range(len(nodes) - 1):         # lặp tối đa V - 1 vòng",
        "        changed = False",
        "        for u, v, w in edges:               # duyệt mọi cạnh trong E",
        "            if dist[u] != float('inf') and dist[u] + w < dist[v]:",
        "                dist[v] = dist[u] + w; parent[v] = u",
        "                changed = True",
        "        if not changed: break               # dừng sớm nếu ổn định",
        "    for u, v, w in edges:                   # vòng thứ V kiểm tra âm",
        "        if dist[u] != float('inf') and dist[u] + w < dist[v]:",
        "            return 'NEGATIVE_CYCLE'",
        "    return reconstruct(parent, start, target)"
      ]
    },

    topo_kahn: {
      pseudo: [
        "Thủ tục Topo_Kahn(G):",
        "    Tính bậcVào[:] cho mọi đỉnh; Q = rỗng; topo = rỗng",
        "    Với mỗi v có bậcVào[v] == 0: Q.enqueue(v)",
        "    while Q chưa rỗng:",
        "        u = Q.dequeue(); topo.thêm(u)       // [1] Đưa vào thứ tự Topo",
        "        Cho mỗi đỉnh kề v của u:            // [2] Giảm bậc vào",
        "            bậcVào[v] -= 1",
        "            Nếu bậcVào[v] == 0: Q.enqueue(v)",
        "    Nếu |topo| == V: trả về topo (ngược lại: Có chu trình!)"
      ],
      python: [
        "def topo_kahn(nodes, adj):",
        "    indeg = {u: 0 for u in nodes}",
        "    for u in nodes:",
        "        for v, _ in adj[u]: indeg[v] += 1",
        "    q = deque([u for u in nodes if indeg[u] == 0]); topo = []",
        "    while q:",
        "        u = q.popleft(); topo.append(u)",
        "        for v, _ in adj[u]:",
        "            indeg[v] -= 1",
        "            if indeg[v] == 0: q.append(v)",
        "    return topo if len(topo) == len(nodes) else None"
      ]
    },

    topo_dp: {
      pseudo: [
        "Thủ tục DuongDiNganNhat_DAG(G, start, target):",
        "    Khởi tạo distTo[:] = ∞, parent[:] = -1; distTo[start] = 0",
        "    topo = Topo_Kahn(G)  // [A, B, C, D, E, F]",
        "    Với mỗi đỉnh u trong topo:              // [1] Duyệt đúng 1 lượt",
        "        Nếu distTo[u] == ∞: Bỏ qua",
        "        Cho mỗi cạnh (u → v, w):            // [2] Relax cạnh ra từ u",
        "            Nếu distTo[u] + w < distTo[v]:",
        "                distTo[v] = distTo[u] + w; parent[v] = u",
        "    Trả về TruyVet(start, target) nếu distTo[target] != ∞"
      ],
      python: [
        "def dag_shortest_path(nodes, adj, start, target):",
        "    dist = {u: float('inf') for u in nodes}; parent = {}; dist[start] = 0",
        "    topo = topo_kahn(nodes, adj)            # [A, B, C, D, E, F]",
        "    for u in topo:                          # duyệt theo thứ tự Topo",
        "        if dist[u] == float('inf'): continue",
        "        for v, w in adj[u]:                 # relax mỗi cạnh đúng 1 lần",
        "            if dist[u] + w < dist[v]:",
        "                dist[v] = dist[u] + w; parent[v] = u",
        "    return reconstruct(parent, start, target)"
      ]
    },

    astar: {
      pseudo: [
        "Thủ tục TimDuongDi_AStar(start, target, h):",
        "    Khởi tạo distTo[:] = ∞ (chính là g), parent[:] = -1, done[:] = False",
        "    distTo[start] = 0; PQ.insert(start, 0 + h(start)) // khóa f = g + h",
        "    while PQ chưa rỗng:",
        "        u = PQ.extractMin()                 // lấy đỉnh có f nhỏ nhất",
        "        Nếu done[u] == True: Bỏ qua         // Lazy Deletion",
        "        done[u] = True                      // [1] Chốt đỉnh u",
        "        Nếu u == target: Dừng vòng lặp      // Đích đã chốt → tối ưu!",
        "        Cho mỗi cạnh (u → v, w):            // [2] Relax trên g",
        "            Nếu distTo[u] + w < distTo[v]:",
        "                distTo[v] = distTo[u] + w; parent[v] = u",
        "                PQ.insert(v, distTo[v] + h(v)) // chèn khóa f mới",
        "    Trả về TruyVet(start, target) nếu distTo[target] != ∞"
      ],
      python: [
        "import heapq",
        "def a_star(adj, start, target, h):",
        "    g = {u: float('inf') for u in adj}; parent = {}; done = set()",
        "    g[start] = 0; pq = [(h[start], start)]  # khóa f = g + h",
        "    while pq:",
        "        f, u = heapq.heappop(pq)            # lấy đỉnh f nhỏ nhất",
        "        if u in done: continue              # bỏ qua bản ghi cũ",
        "        done.add(u)                         # [1] Chốt đỉnh u",
        "        if u == target: break               # dừng sớm tại đích",
        "        for v, w in adj[u]:                 # [2] Chỉ so sánh g!",
        "            if g[u] + w < g[v]:",
        "                g[v] = g[u] + w; parent[v] = u",
        "                heapq.heappush(pq, (g[v] + h[v], v))"
      ]
    },

    lc1928: {
      pseudo: [
        "Thủ tục MinCost(maxTime, edges, passingFees):",
        "    Xây danh sách kề adj[0..n-1] từ edges",
        "    Khởi tạo min_time[:] = ∞; min_time[0] = 0",
        "    pq = [(passingFees[0], 0, 0)]           // (cost, u, time)",
        "    while pq chưa rỗng:",
        "        (cost, u, time) = pq.lấy_ra()       // cost nhỏ nhất",
        "        Nếu u == n - 1: Trả về cost         // [Dừng sớm] tối ưu!",
        "        Với mỗi (v, travel_time) trong adj[u]:",
        "            next_time = time + travel_time",
        "            next_cost = cost + passingFees[v]",
        "            Nếu next_time <= maxTime và next_time < min_time[v]:",
        "                min_time[v] = next_time     // cắt nhánh & cập nhật",
        "                pq.đẩy_vào((next_cost, v, next_time))",
        "    Trả về -1"
      ],
      python: [
        "import heapq",
        "def minCost(maxTime, edges, passingFees):",
        "    n = len(passingFees); adj = [[] for _ in range(n)]",
        "    for u, v, t in edges: adj[u].append((v, t)); adj[v].append((u, t))",
        "    min_time = [float('inf')] * n; min_time[0] = 0",
        "    pq = [(passingFees[0], 0, 0)]           # (cost, u, time)",
        "    while pq:",
        "        cost, u, time = heapq.heappop(pq)   # pop cost nhỏ nhất",
        "        if u == n - 1: return cost          # dừng sớm khi tới đích",
        "        for v, travel_time in adj[u]:",
        "            next_time = time + travel_time",
        "            next_cost = cost + passingFees[v]",
        "            if next_time <= maxTime and next_time < min_time[v]:",
        "                min_time[v] = next_time",
        "                heapq.heappush(pq, (next_cost, v, next_time))",
        "    return -1"
      ]
    }
  }
};
