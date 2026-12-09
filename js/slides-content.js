window.SP = window.SP || {};

SP.SLIDES = [
  // ==================== SLIDE 1: COVER & OUTLINE ====================
  {
    section: "Mở đầu",
    title: "Bìa & Outline bài trình bày",
    tag: "Mở đầu",
    notes: `<p>Chào thầy/cô và các bạn. Hôm nay nhóm trình bày chuyên đề <strong>Thuật toán Tìm đường đi ngắn nhất (Shortest Path Algorithms)</strong> trong khoảng 15–30 phút gồm 3 phần: Mở đầu, 6 thuật toán trọng tâm kèm demo trực quan & mê cung so sánh, và Bài toán ứng dụng thực tế.</p>`,
    render: () => `
      <div class="cover-wrap">
        <div class="cover-hero">
          <div>
            <span class="slide-badge">Cấu trúc dữ liệu & Giải thuật</span>
            <h1 class="cover-title">Thuật toán<br/><span>Tìm đường đi ngắn nhất</span></h1>
            <p class="cover-desc">Hệ thống hóa từ đồ thị không trọng số đến trọng số âm, DAG, tìm kiếm có định hướng A*, trực quan hóa mê cung và bài toán tối ưu có ràng buộc.</p>
          </div>
          <div class="svg-figure" style="background:rgba(255,255,255,0.9);height:100%;max-height:280px;">
            <svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg">
              <line x1="36" y1="92" x2="105" y2="38" stroke="#059669" stroke-width="4.5"/>
              <line x1="36" y1="92" x2="112" y2="145" stroke="#cbd5e1" stroke-width="2.5"/>
              <line x1="105" y1="38" x2="180" y2="62" stroke="#059669" stroke-width="4.5"/>
              <line x1="105" y1="38" x2="112" y2="145" stroke="#cbd5e1" stroke-width="2.5"/>
              <line x1="112" y1="145" x2="180" y2="62" stroke="#cbd5e1" stroke-width="2.5"/>
              <line x1="112" y1="145" x2="242" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>
              <line x1="180" y1="62" x2="242" y2="100" stroke="#059669" stroke-width="4.5"/>
              <circle cx="36" cy="92" r="19" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="36" y="98" text-anchor="middle" font-size="14" font-weight="900" fill="#1e40af">s</text>
              <circle cx="105" cy="38" r="16" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="105" y="43" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">B</text>
              <circle cx="112" cy="145" r="16" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="112" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">C</text>
              <circle cx="180" cy="62" r="16" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="180" y="67" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">D</text>
              <circle cx="242" cy="100" r="19" fill="#d1fae5" stroke="#059669" stroke-width="3"/><text x="242" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">t</text>
              <text x="140" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Đường đi ngắn nhất s → B → D → t</text>
            </svg>
          </div>
        </div>

        <div class="outline-grid">
          <div class="outline-card" data-jump="1">
            <div class="outline-num">Phần 01</div>
            <h4>Mở đầu & Khung chung</h4>
            <p>Định nghĩa, 4 dạng bài toán, 4 tiêu chí phân loại đồ thị & bảng kí hiệu chung.</p>
          </div>
          <div class="outline-card" data-jump="4">
            <div class="outline-num">Phần 02 — Trọng tâm</div>
            <h4>6 Thuật toán & Trực quan hóa Mê cung</h4>
            <div class="algo-chips">
              <span class="algo-chip" data-jump="4">1. DFS</span>
              <span class="algo-chip" data-jump="7">2. BFS</span>
              <span class="algo-chip" data-jump="10">3. Dijkstra</span>
              <span class="algo-chip" data-jump="13">4. Bellman-Ford</span>
              <span class="algo-chip" data-jump="16">5. Topo + DP</span>
              <span class="algo-chip" data-jump="19">6. A*</span>
              <span class="algo-chip" data-jump="22" style="background:#dbeafe;color:#1d4ed8;border-color:#93c5fd;">🏁 Demo Mê cung</span>
            </div>
          </div>
          <div class="outline-card" data-jump="23">
            <div class="outline-num">Phần 03</div>
            <h4>Bài toán Ứng dụng</h4>
            <p>LeetCode 1928 (Dijkstra có ràng buộc thời gian) & 2 bài toán đề thi mở rộng.</p>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 2: ĐỊNH NGHĨA & 4 DẠNG BÀI TOÁN ====================
  {
    section: "Mở đầu",
    title: "Bài toán đường đi ngắn nhất & 4 Dạng cơ bản",
    tag: "Mở đầu",
    notes: `<p><strong>Lời dẫn (chữ xanh dương):</strong> Tùy bài toán ứng dụng cụ thể, ta chia thành 4 dạng cơ bản (chỉ show hình và đọc tên dạng + ví dụ):</p>
    <p>1. <strong>Một nguồn – một đích:</strong> VD tìm tuyến đường ngắn nhất từ Nhà tới Giảng đường Kiều Mai.<br/>
    2. <strong>Một nguồn – mọi đích (SSSP):</strong> VD xác định thời gian giao hàng từ một kho tổng đến tất cả các đại lý.<br/>
    3. <strong>Mọi nguồn – một đích (Single-sink):</strong> Đảo chiều cạnh quy về SSSP — VD mọi xe cấp cứu về cùng Bệnh viện Bạch Mai.<br/>
    4. <strong>Mọi cặp đỉnh (APSP):</strong> VD bảng ma trận khoảng cách / thời gian bay giữa mọi thành phố.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">Mở đầu</span>
            <h2 class="slide-title">Bài toán Đường đi ngắn nhất & 4 Dạng cơ bản</h2>
          </div>
          <span class="slide-subtitle">Shortest Path Problem</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner">
            <strong>Định nghĩa:</strong> Tìm đường đi nối hai đỉnh trong đồ thị sao cho <strong>tổng trọng số</strong> (khoảng cách, thời gian, chi phí, ...) của các cạnh trên đường đi là <strong>nhỏ nhất</strong>.
          </div>
          <div class="grid-2x2">
            <div class="card highlight-blue" style="flex-direction:row;align-items:center;justify-content:space-between;gap:14px;">
              <div style="flex:1;">
                <h3>1. Một nguồn – Một đích</h3>
                <p style="color:#1d4ed8;font-weight:800;margin:4px 0;">Source – Sink (s → t)</p>
                <p style="color:#334155;">Tìm đường đi ngắn nhất từ 1 đỉnh nguồn <code>s</code> đến 1 đỉnh đích <code>t</code> cố định.</p>
              </div>
              <svg viewBox="0 0 150 96" style="width:170px;height:110px;flex-shrink:0;">
                <line x1="25" y1="48" x2="75" y2="22" stroke="#2563eb" stroke-width="3.5"/><line x1="75" y1="22" x2="125" y2="48" stroke="#2563eb" stroke-width="3.5"/>
                <line x1="25" y1="48" x2="75" y2="74" stroke="#cbd5e1" stroke-width="2.5"/><line x1="75" y1="74" x2="125" y2="48" stroke="#cbd5e1" stroke-width="2.5"/>
                <circle cx="25" cy="48" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="25" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#1e40af">s</text>
                <circle cx="75" cy="22" r="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
                <circle cx="75" cy="74" r="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
                <circle cx="125" cy="48" r="14" fill="#d1fae5" stroke="#059669" stroke-width="3"/><text x="125" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">t</text>
              </svg>
            </div>

            <div class="card highlight-green" style="flex-direction:row;align-items:center;justify-content:space-between;gap:14px;">
              <div style="flex:1;">
                <h3>2. Một nguồn – Mọi đích</h3>
                <p style="color:#047857;font-weight:800;margin:4px 0;">Single-Source (SSSP)</p>
                <p style="color:#334155;">Tìm đường đi ngắn nhất từ <code>s</code> đến tất cả các đỉnh còn lại trong đồ thị.</p>
              </div>
              <svg viewBox="0 0 150 96" style="width:170px;height:110px;flex-shrink:0;">
                <line x1="28" y1="48" x2="118" y2="18" stroke="#059669" stroke-width="3"/>
                <line x1="28" y1="48" x2="122" y2="48" stroke="#059669" stroke-width="3"/>
                <line x1="28" y1="48" x2="118" y2="78" stroke="#059669" stroke-width="3"/>
                <circle cx="28" cy="48" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="28" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#1e40af">s</text>
                <circle cx="118" cy="18" r="11" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
                <circle cx="122" cy="48" r="11" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
                <circle cx="118" cy="78" r="11" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
              </svg>
            </div>

            <div class="card highlight-amber" style="flex-direction:row;align-items:center;justify-content:space-between;gap:14px;">
              <div style="flex:1;">
                <h3>3. Mọi nguồn – Một đích</h3>
                <p style="color:#b45309;font-weight:800;margin:4px 0;">Single-Sink (Đảo cạnh → SSSP)</p>
                <p style="color:#334155;">Tìm đường đi ngắn nhất từ mọi đỉnh cùng hội tụ về một đỉnh đích <code>t</code>.</p>
              </div>
              <svg viewBox="0 0 150 96" style="width:170px;height:110px;flex-shrink:0;">
                <line x1="30" y1="18" x2="120" y2="48" stroke="#d97706" stroke-width="3"/>
                <line x1="28" y1="48" x2="120" y2="48" stroke="#d97706" stroke-width="3"/>
                <line x1="30" y1="78" x2="120" y2="48" stroke="#d97706" stroke-width="3"/>
                <circle cx="30" cy="18" r="11" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
                <circle cx="28" cy="48" r="11" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
                <circle cx="30" cy="78" r="11" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
                <circle cx="120" cy="48" r="14" fill="#d1fae5" stroke="#059669" stroke-width="3"/><text x="120" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">t</text>
              </svg>
            </div>

            <div class="card highlight-purple" style="flex-direction:row;align-items:center;justify-content:space-between;gap:14px;">
              <div style="flex:1;">
                <h3>4. Mọi cặp đỉnh</h3>
                <p style="color:#6d28d9;font-weight:800;margin:4px 0;">All-Pairs (APSP)</p>
                <p style="color:#334155;">Tính ma trận khoảng cách ngắn nhất giữa tất cả các cặp đỉnh <code>(u, v)</code>.</p>
              </div>
              <svg viewBox="0 0 150 96" style="width:170px;height:110px;flex-shrink:0;">
                <line x1="35" y1="22" x2="115" y2="22" stroke="#7c3aed" stroke-width="2.6"/>
                <line x1="35" y1="74" x2="115" y2="74" stroke="#7c3aed" stroke-width="2.6"/>
                <line x1="35" y1="22" x2="35" y2="74" stroke="#7c3aed" stroke-width="2.6"/>
                <line x1="115" y1="22" x2="115" y2="74" stroke="#7c3aed" stroke-width="2.6"/>
                <line x1="35" y1="22" x2="115" y2="74" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3"/>
                <line x1="115" y1="22" x2="35" y2="74" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3"/>
                <circle cx="35" cy="22" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
                <circle cx="115" cy="22" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
                <circle cx="35" cy="74" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
                <circle cx="115" cy="74" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 3: PHÂN LOẠI ĐỒ THỊ & BẢN ĐỒ THUẬT TOÁN ====================
  {
    section: "Mở đầu",
    title: "Phân loại đồ thị & Các thuật toán phổ biến",
    tag: "Mở đầu",
    notes: `<p><strong>Lời dẫn (chữ xanh dương):</strong> Việc chọn thuật toán tối ưu phụ thuộc trực tiếp vào đặc tính cấu trúc của đồ thị.</p>
    <p><strong>Thứ tự nhóm thuật toán:</strong> Không trọng số (DFS/BFS) → trọng số không âm (Dijkstra/A*) → trọng số âm (Bellman-Ford/SPFA) → cấu trúc DAG (Topo+DP) và mọi cặp đỉnh (Floyd-Warshall, Johnson).</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">Mở đầu</span>
            <h2 class="slide-title">Tiêu chí phân loại đồ thị & Bản đồ thuật toán</h2>
          </div>
          <span class="slide-subtitle">4 câu hỏi xác định thuật toán phù hợp nhất</span>
        </div>
        <div class="slide-body">
          <div class="grid-4" style="flex:1.25;">
            <div class="card" style="justify-content:space-between;">
              <h3>1. Hướng cạnh</h3>
              <svg viewBox="0 0 160 80" style="width:100%;height:92px;"><line x1="26" y1="24" x2="134" y2="24" stroke="#475569" stroke-width="2.8"/><circle cx="26" cy="24" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><circle cx="134" cy="24" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="80" y="15" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Vô hướng</text>
              <line x1="26" y1="60" x2="120" y2="60" stroke="#059669" stroke-width="2.8"/><polygon points="124,60 114,55 114,65" fill="#059669"/><circle cx="26" cy="60" r="10" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/><circle cx="134" cy="60" r="10" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/><text x="80" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Có hướng</text></svg>
              <ul>
                <li><b>Vô hướng:</b> đi 2 chiều <code>(u, v)</code>.</li>
                <li><b>Có hướng:</b> 1 chiều <code>u → v</code> (đường 1 chiều).</li>
              </ul>
            </div>

            <div class="card" style="justify-content:space-between;">
              <h3>2. Trọng số</h3>
              <svg viewBox="0 0 160 80" style="width:100%;height:92px;"><line x1="22" y1="42" x2="80" y2="20" stroke="#2563eb" stroke-width="3"/><line x1="80" y1="20" x2="138" y2="42" stroke="#dc2626" stroke-width="3.2"/><text x="48" y="22" font-size="13" font-weight="900" fill="#1d4ed8">+5</text><text x="112" y="22" font-size="13" font-weight="900" fill="#dc2626">-2</text><circle cx="22" cy="42" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/><circle cx="80" cy="20" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/><circle cx="138" cy="42" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/><text x="80" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Bằng nhau / ≥ 0 / Euclid / Âm</text></svg>
              <ul>
                <li>Không trọng số (bằng nhau)</li>
                <li>Không âm / Euclid (bản đồ)</li>
                <li>Trọng số tùy ý (có cạnh âm)</li>
              </ul>
            </div>

            <div class="card" style="justify-content:space-between;">
              <h3>3. Chu trình</h3>
              <svg viewBox="0 0 160 80" style="width:100%;height:92px;"><polygon points="80,10 38,66 122,66" fill="#fef2f2" stroke="#dc2626" stroke-width="2.8"/><circle cx="80" cy="10" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><circle cx="38" cy="66" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><circle cx="122" cy="66" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><text x="80" y="50" text-anchor="middle" font-size="12" font-weight="900" fill="#b91c1c">Tổng &lt; 0</text></svg>
              <ul>
                <li>Không chu trình (<b>DAG</b>)</li>
                <li>Có chu trình dương</li>
                <li><b>Chu trình âm</b> (vô nghĩa!)</li>
              </ul>
            </div>

            <div class="card" style="justify-content:space-between;">
              <h3>4. Mật độ cạnh</h3>
              <svg viewBox="0 0 160 80" style="width:100%;height:92px;"><line x1="26" y1="22" x2="62" y2="40" stroke="#475569" stroke-width="2.2"/><line x1="26" y1="56" x2="62" y2="40" stroke="#475569" stroke-width="2.2"/><circle cx="26" cy="22" r="6.5" fill="#2563eb"/><circle cx="26" cy="56" r="6.5" fill="#2563eb"/><circle cx="62" cy="40" r="6.5" fill="#2563eb"/><text x="44" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Thưa E≈V</text>
              <line x1="96" y1="18" x2="142" y2="18" stroke="#7c3aed" stroke-width="1.8"/><line x1="96" y1="56" x2="142" y2="56" stroke="#7c3aed" stroke-width="1.8"/><line x1="96" y1="18" x2="96" y2="56" stroke="#7c3aed" stroke-width="1.8"/><line x1="142" y1="18" x2="142" y2="56" stroke="#7c3aed" stroke-width="1.8"/><line x1="96" y1="18" x2="142" y2="56" stroke="#7c3aed" stroke-width="1.8"/><line x1="142" y1="18" x2="96" y2="56" stroke="#7c3aed" stroke-width="1.8"/><circle cx="96" cy="18" r="6.5" fill="#7c3aed"/><circle cx="142" cy="18" r="6.5" fill="#7c3aed"/><circle cx="96" cy="56" r="6.5" fill="#7c3aed"/><circle cx="142" cy="56" r="6.5" fill="#7c3aed"/><text x="119" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">Dày E≈V²</text></svg>
              <ul>
                <li><b>Đồ thị thưa:</b> <code>E ≈ V</code>.</li>
                <li><b>Đồ thị dày:</b> <code>E ≈ V²</code>.</li>
              </ul>
            </div>
          </div>

          <div class="card highlight-blue" style="flex:0.62;justify-content:center;">
            <h3>Bản đồ các thuật toán tìm đường đi ngắn nhất phổ biến</h3>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;">
              <div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;">
                <div style="font-weight:900;font-size:clamp(14.5px,1.2vw,18px);color:#1d4ed8;">DFS, BFS</div>
                <div style="font-size:clamp(12.5px,1vw,15px);color:#334155;margin-top:3px;">Không trọng số</div>
              </div>
              <div style="background:#ecfdf5;border:1.5px solid #6ee7b7;border-radius:10px;padding:10px 12px;">
                <div style="font-weight:900;font-size:clamp(14.5px,1.2vw,18px);color:#047857;">Dijkstra, A*</div>
                <div style="font-size:clamp(12.5px,1vw,15px);color:#334155;margin-top:3px;">Trọng số không âm</div>
              </div>
              <div style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:10px;padding:10px 12px;">
                <div style="font-weight:900;font-size:clamp(14.5px,1.2vw,18px);color:#b91c1c;">Bellman-Ford, SPFA</div>
                <div style="font-size:clamp(12.5px,1vw,15px);color:#334155;margin-top:3px;">Cho phép cạnh âm</div>
              </div>
              <div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:10px 12px;">
                <div style="font-weight:900;font-size:clamp(14.5px,1.2vw,18px);color:#b45309;">Topo + DP</div>
                <div style="font-size:clamp(12.5px,1vw,15px);color:#334155;margin-top:3px;">Đồ thị DAG (có âm)</div>
              </div>
              <div style="background:#f5f3ff;border:1.5px solid #c4b5fd;border-radius:10px;padding:10px 12px;">
                <div style="font-weight:900;font-size:clamp(14.5px,1.2vw,18px);color:#6d28d9;">Floyd, Johnson</div>
                <div style="font-size:clamp(12.5px,1vw,15px);color:#334155;margin-top:3px;">Mọi cặp đỉnh (APSP)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 4: BÀI TOÁN CHUNG, KÍ HIỆU, QUY ƯỚC & TRUYVET ====================
  {
    section: "Khung chung",
    title: "Bài toán chung, Bảng kí hiệu & Quy ước",
    tag: "Khung chung",
    notes: `<p>Thống nhất kí hiệu và quy ước đánh giá độ phức tạp trước khi vào 6 thuật toán: đồ thị lưu bằng <strong>danh sách kề</strong> tốn O(V+E) không tính vào bộ nhớ phụ (auxiliary space).</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge gray">Khung chung</span>
            <h2 class="slide-title">Bài toán chung, Kí hiệu, Quy ước & Điểm chung</h2>
          </div>
          <span class="slide-subtitle">Thống nhất xuyên suốt cả 6 thuật toán</span>
        </div>
        <div class="slide-body">
          <div class="grid-2" style="flex:1;">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card highlight-blue" style="flex:0.9;">
                <h3>Quy ước độ phức tạp (Quan trọng)</h3>
                <ul>
                  <li><b>Biểu diễn đồ thị:</b> Danh sách kề tốn <code>O(V+E)</code> — <b>không tính vào bộ nhớ phụ</b>.</li>
                  <li><b>Chi phí cơ bản:</b> Duyệt đỉnh <code>O(V)</code>, duyệt danh sách kề <code>O(E)</code>, khởi tạo mảng <code>O(V)</code>; Stack/Queue <code>O(1)</code>, Binary Heap <code>O(log V)</code>.</li>
                  <li><b>Bộ nhớ phụ:</b> Các mảng (<code>distTo, parent, done...</code>) + Stack/Queue/Heap.</li>
                </ul>
              </div>
              <div class="card highlight-green" style="flex:1;">
                <h3>Điểm chung của cả 6 thuật toán</h3>
                <p><b>Input:</b> <code>(G, start, target)</code> → <b>Output:</b> đường đi hoặc <code>"Không có đường đi"</code>.</p>
                <p>Đều lặp: <b>chọn 1 đỉnh xử lý → xét đỉnh kề</b>. Chỉ khác nhau ở:</p>
                <ol>
                  <li><b>Thứ tự xử lý đỉnh</b> (mới nhất, cũ nhất, gần nhất, Topo, <code>f=g+h</code>).</li>
                  <li><b>Cấu trúc dữ liệu</b> (Stack, Queue, Min-Heap PQ, Danh sách cạnh/Topo).</li>
                </ol>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card" style="flex:1;">
                <h3>Bảng kí hiệu chuẩn</h3>
                <table class="data-table" style="flex:1;">
                  <thead><tr><th>Kí hiệu</th><th>Ý nghĩa</th><th>Kí hiệu</th><th>Ý nghĩa</th></tr></thead>
                  <tbody>
                    <tr><td><code>G</code></td><td>Đồ thị (Graph)</td><td><code>s / t</code></td><td>Start / Target</td></tr>
                    <tr><td><code>V</code></td><td>Tổng số đỉnh</td><td><code>u</code></td><td>Đỉnh đang xử lý</td></tr>
                    <tr><td><code>E</code></td><td>Tổng số cạnh</td><td><code>v</code></td><td>Đỉnh kề của <code>u</code></td></tr>
                    <tr><td><code>w</code></td><td colspan="3">Trọng số cạnh <code>u → v</code></td></tr>
                  </tbody>
                </table>
              </div>
              <div class="card" style="flex:0.95;">
                <h3>Thủ tục chung: Truy vết đường đi</h3>
                <div class="static-code" style="flex:1;">Thủ tục TruyVet(start, target):
    path = danh sách rỗng;  v = target
    while v ≠ -1:
        Thêm v vào đầu path
        v = parent[v]      // lần ngược đỉnh cha
    Trả về path            // start → ... → target</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 5: DFS LÝ THUYẾT ====================
  {
    section: "1. DFS",
    title: "DFS — Nguyên lý & Thao tác",
    tag: "Thuật toán 1",
    notes: `<p>Nhấn mạnh bản dùng <strong>Stack tường minh</strong> có mảng <code>idx[u]</code> giúp nhớ đã duyệt tới đỉnh kề thứ mấy của <code>u</code> khi quay lui — vừa tránh tràn call stack đệ quy vừa đảm bảo mỗi cạnh chỉ xét 1 lần.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">1. DFS</span>
            <h2 class="slide-title">DFS — Depth-First Search (Tìm kiếm theo chiều sâu)</h2>
          </div>
          <span class="slide-subtitle">Nguyên lý & Cấu trúc dữ liệu</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner">
            <div class="pr-tag">Nguyên lý cốt lõi</div><br/>
            Đi sâu nhất có thể theo một nhánh bằng cách liên tục chọn một đỉnh kề chưa thăm; khi không thể đi tiếp thì <strong>quay lui (backtrack)</strong> để thử nhánh khác.
          </div>
          <div class="grid-2 principle-sub">
            <div class="card highlight-blue">
              <h3>2 Thao tác cốt lõi</h3>
              <ol style="gap:10px;">
                <li><b>Đi sâu (Explore):</b> Từ đỉnh đang đứng <code>u</code>, chọn đỉnh kề <code>v</code> chưa thăm → đánh dấu <code>marked[v] = True</code>, ghi <code>parent[v] = u</code> rồi đẩy <code>v</code> lên đỉnh <b>Stack</b>.</li>
                <li><b>Quay lui (Backtrack):</b> Khi <code>u</code> hết đỉnh kề chưa thăm → lấy <code>u</code> ra khỏi <b>Stack</b> (<code>pop</code>) để lùi về đỉnh bên dưới và thử lối khác.</li>
              </ol>
              <div class="info-banner bottom-pin">
                <b>Cấu trúc dữ liệu:</b> <b>Stack (LIFO)</b> — đỉnh nằm trên cùng luôn là đỉnh ta đang đứng.
              </div>
            </div>
            <div class="card">
              <h3>Vai trò 3 mảng hỗ trợ</h3>
              <ul style="gap:8px;">
                <li><code>marked[v]</code>: Đánh dấu đỉnh đã thăm — tránh lặp vô hạn khi có chu trình.</li>
                <li><code>parent[v]</code>: Lưu đỉnh liền trước để gọi <code>TruyVet(start, target)</code>.</li>
                <li><code>idx[u]</code>: Nhớ đã xét tới đỉnh kề thứ mấy của <code>u</code> → quay lui không quét lại từ đầu!</li>
              </ul>
              <div class="svg-figure bottom-pin" style="height:125px;">
                <svg viewBox="0 0 340 105">
                  <line x1="38" y1="52" x2="122" y2="28" stroke="#2563eb" stroke-width="3.5"/>
                  <line x1="122" y1="28" x2="215" y2="28" stroke="#2563eb" stroke-width="3.5"/>
                  <line x1="215" y1="28" x2="295" y2="28" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="6 4"/>
                  <path d="M 215 44 Q 168 82 130 42" fill="none" stroke="#d97706" stroke-width="3" stroke-dasharray="5 3"/>
                  <circle cx="38" cy="52" r="16" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="38" y="57" text-anchor="middle" font-size="13" font-weight="900">A</text>
                  <circle cx="122" cy="28" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8"/><text x="122" y="33" text-anchor="middle" font-size="13" font-weight="900">B</text>
                  <circle cx="215" cy="28" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2.8"/><text x="215" y="33" text-anchor="middle" font-size="13" font-weight="900">C</text>
                  <text x="302" y="33" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">Ngõ cụt</text>
                  <text x="172" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">Hết đỉnh kề → Quay lui (Pop)</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 6: DFS INTERACTIVE DEMO ====================
  {
    section: "1. DFS",
    title: "DFS — Demo trực quan & Code (Đồ thị 1)",
    tag: "Demo Tương tác",
    notes: `<p>Bấm <strong>Chạy</strong> hoặc <strong>Tiếp</strong> để trace từng bước trên Đồ thị 1. Nhấn mạnh DFS đi thẳng một mạch <code>A → B → C → D → E → F</code> (5 cạnh, tổng trọng số 18) vì danh sách kề duyệt theo alphabet — chạm đích là dừng ngay nên <strong>không tối ưu</strong>.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">1. DFS — Demo</span>
            <h2 class="slide-title">Minh họa từng bước DFS trên Đồ thị 1 (s = A, t = F)</h2>
          </div>
          <span class="slide-subtitle">A→B→C→D→E→F (5 cạnh | Tổng = 18)</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "dfs",
      buildTrace: () => SP.GraphEngine.traceDFS()
    })
  },

  // ==================== SLIDE 7: DFS ĐÁNH GIÁ (3-TIER LAYOUT) ====================
  {
    section: "1. DFS",
    title: "DFS — Độ phức tạp & Ưu/Nhược điểm",
    tag: "Thuật toán 1",
    notes: `<p><strong>[Lời dẫn chuyển tiếp sang BFS — chữ xanh dương]:</strong> “Hạn chế cốt lõi của DFS là thứ tự mở rộng không gắn với độ dài đường đi: nó đi sâu hết một nhánh rồi mới quay lui, nên đường đầu tiên chạm đích chỉ là một đường đi hợp lệ, không phải đường ngắn nhất. Muốn đảm bảo ít cạnh nhất, ta phải mở rộng các đỉnh theo thứ tự tăng dần của số cạnh tính từ nguồn. Điều đó đạt được bằng cách thay ngăn xếp LIFO bằng hàng đợi FIFO để duyệt theo từng lớp. Đó là nguyên lý của BFS.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">1. DFS</span>
            <h2 class="slide-title">Độ phức tạp & Đánh giá DFS</h2>
          </div>
          <span class="slide-subtitle">Danh sách kề · Stack tường minh O(1) · Có dừng sớm</span>
        </div>
        <div class="eval-body">
          <div class="time-spotlight">
            <h3>⏱ Độ phức tạp thời gian</h3>
            <table class="data-table complexity-tbl">
              <thead><tr><th style="width:16%;">Trường hợp</th><th style="width:22%;">Thời gian</th><th>Tình huống tạo ra</th></tr></thead>
              <tbody>
                <tr><td><b>Tốt nhất</b></td><td><span class="cx-pill best">Θ(V)</span></td><td>Đích nằm ngay trên nhánh đầu tiên: chỉ đi 1 nhánh rồi dừng → <b>khởi tạo mảng chiếm phần chính</b>.</td></tr>
                <tr><td><b>Trung bình</b></td><td><span class="cx-pill avg">Phụ thuộc dữ liệu</span></td><td>Tùy vị trí đỉnh đích và thứ tự sắp xếp danh sách kề.</td></tr>
                <tr><td><b>Xấu nhất</b></td><td><span class="cx-pill worst">Θ(V + E)</span></td><td>Đích ở nhánh cuối / không tới được: mỗi đỉnh vào stack 1 lần (<code>O(V)</code>), nhờ <code>idx[]</code> mỗi cạnh xét đúng 1 lần (<code>O(E)</code>).</td></tr>
              </tbody>
            </table>
          </div>

          <div class="space-strip">
            <div class="space-strip-left">
              <span class="space-strip-label">💾 Độ phức tạp không gian</span>
              <span class="space-strip-kpi">O(V)</span>
            </div>
            <div class="space-strip-right">
              <p>• <b>3 mảng</b> <code>marked, parent, idx</code>: mỗi mảng tối đa <code>V</code> phần tử → <b><code>O(V)</code></b>.</p>
              <p>• <b>Ngăn xếp <code>Stack S</code>:</b> mỗi đỉnh vào tối đa 1 lần (nhờ <code>marked</code>) → <b><code>O(V)</code></b>. <i>(Không tính đồ thị đầu vào)</i></p>
            </div>
          </div>

          <div class="grid-2-proscons">
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm</h3>
              <ul>
                <li>Cài đặt đơn giản (bản Stack tường minh tránh tràn call stack); chạy mọi loại đồ thị.</li>
                <li>Phù hợp kiểm tra liên thông, phát hiện chu trình, Topo sort, Backtracking.</li>
              </ul>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm</h3>
              <ul>
                <li><b>Không đảm bảo tối ưu</b> (bỏ qua trọng số &amp; số cạnh); phụ thuộc mạnh thứ tự danh sách kề.</li>
                <li>Rủi ro tràn ngăn xếp nếu cài đệ quy trên đồ thị sâu <code>O(V)</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 8: BFS LÝ THUYẾT ====================
  {
    section: "2. BFS",
    title: "BFS — Nguyên lý & Thao tác",
    tag: "Thuật toán 2",
    notes: `<p>Nhấn mạnh <code>distTo</code> đảm nhiệm 2 vai trò: vừa ghi khoảng cách số cạnh vừa đánh dấu đã phát hiện (<code>≠ ∞</code>). Đặc biệt nhắc kỹ lưu ý phải đánh dấu ngay khi <code>enqueue</code>.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">2. BFS</span>
            <h2 class="slide-title">BFS — Breadth-First Search (Tìm kiếm theo chiều rộng)</h2>
          </div>
          <span class="slide-subtitle">Nguyên lý loang theo từng lớp</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner">
            <div class="pr-tag">Nguyên lý cốt lõi</div><br/>
            Loang ra theo từng lớp: bắt đầu từ đỉnh nguồn, lần lượt khám phá tất cả các đỉnh ở khoảng cách gần (<strong>1 cạnh</strong>) trước rồi mới đến các đỉnh xa hơn (<strong>2 cạnh, 3 cạnh, ...</strong>).
          </div>
          <div class="grid-2 principle-sub">
            <div class="card highlight-blue">
              <h3>2 Thao tác cốt lõi (Queue — FIFO)</h3>
              <ol style="gap:10px;">
                <li><b>Lấy đỉnh cũ nhất (<code>Dequeue</code>):</b> Nhờ FIFO, đỉnh <code>u</code> lấy ra luôn gần <code>start</code> nhất trong các đỉnh đang chờ.</li>
                <li><b>Mở rộng (Loang):</b> Với mỗi đỉnh kề <code>v</code> có <code>distTo[v] == ∞</code>: ghi <code>distTo[v] = distTo[u] + 1</code>, <code>parent[v] = u</code>, <code>Q.enqueue(v)</code>; nếu <code>v == target</code> → <b>dừng sớm!</b></li>
              </ol>
              <div class="info-banner bottom-pin"><b>Mẹo thiết kế:</b> Mảng <code>distTo</code> vừa lưu số cạnh vừa đóng vai trò đánh dấu đã phát hiện (<code>≠ ∞</code>).</div>
            </div>
            <div class="card">
              <h3>Minh họa duyệt theo từng lớp khoảng cách</h3>
              <div class="svg-figure" style="flex:1;max-height:160px;">
                <svg viewBox="0 0 340 132">
                  <ellipse cx="52" cy="60" rx="30" ry="44" fill="#dbeafe" opacity="0.55" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <ellipse cx="155" cy="60" rx="44" ry="54" fill="#d1fae5" opacity="0.48" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <ellipse cx="268" cy="60" rx="48" ry="54" fill="#fef3c7" opacity="0.5" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <line x1="52" y1="60" x2="155" y2="26" stroke="#64748b" stroke-width="2.5"/>
                  <line x1="52" y1="60" x2="155" y2="60" stroke="#64748b" stroke-width="2.5"/>
                  <line x1="52" y1="60" x2="155" y2="94" stroke="#64748b" stroke-width="2.5"/>
                  <line x1="155" y1="26" x2="268" y2="38" stroke="#64748b" stroke-width="2.5"/>
                  <line x1="155" y1="94" x2="268" y2="82" stroke="#059669" stroke-width="3.8"/>
                  <circle cx="52" cy="60" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8"/><text x="52" y="65" text-anchor="middle" font-size="13" font-weight="900">A</text>
                  <circle cx="155" cy="26" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="155" y="31" text-anchor="middle" font-size="12" font-weight="900">B</text>
                  <circle cx="155" cy="60" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="155" y="65" text-anchor="middle" font-size="12" font-weight="900">C</text>
                  <circle cx="155" cy="94" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="155" y="99" text-anchor="middle" font-size="12" font-weight="900">E</text>
                  <circle cx="268" cy="38" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/><text x="268" y="43" text-anchor="middle" font-size="12" font-weight="900">D</text>
                  <circle cx="268" cy="82" r="15" fill="#d1fae5" stroke="#059669" stroke-width="3"/><text x="268" y="87" text-anchor="middle" font-size="13" font-weight="900">F</text>
                  <text x="52" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">Lớp 0</text>
                  <text x="155" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">Lớp 1 (1 cạnh)</text>
                  <text x="268" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">Lớp 2 (2 cạnh)</text>
                </svg>
              </div>
              <div class="warn-banner bottom-pin">
                <b>⚠️ Lưu ý bắt buộc:</b> Đánh dấu <code>distTo[v]</code> <b>ngay khi đưa vào hàng đợi</b> để tránh 1 đỉnh bị đẩy trùng nhiều lần!
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 9: BFS INTERACTIVE DEMO ====================
  {
    section: "2. BFS",
    title: "BFS — Demo trực quan & Code (Đồ thị 1)",
    tag: "Demo Tương tác",
    notes: `<p>Trên cùng Đồ thị 1, BFS loang lớp 1 (B, C, E) rồi ở E phát hiện ngay F ở lớp 2 → trả về <code>A → E → F</code> (chỉ 2 cạnh — tối ưu số cạnh, nhưng tổng trọng số = 13 &gt; 8!).</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">2. BFS — Demo</span>
            <h2 class="slide-title">Minh họa từng bước BFS trên Đồ thị 1 (s = A, t = F)</h2>
          </div>
          <span class="slide-subtitle">A→E→F (2 cạnh ✓ | Tổng trọng số = 13 ✗)</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "bfs",
      buildTrace: () => SP.GraphEngine.traceBFS()
    })
  },

  // ==================== SLIDE 10: BFS ĐÁNH GIÁ (3-TIER LAYOUT) ====================
  {
    section: "2. BFS",
    title: "BFS — Độ phức tạp & Ưu/Nhược điểm",
    tag: "Thuật toán 2",
    notes: `<p><strong>[Lời dẫn chuyển tiếp sang Dijkstra — chữ xanh dương]:</strong> “BFS chỉ đúng khi mọi cạnh có cùng chi phí, vì khi đó số cạnh tỉ lệ thuận với tổng chi phí. Khi trọng số khác nhau, tính chất này mất đi, nên đường ít cạnh nhất chưa chắc là đường có tổng trọng số nhỏ nhất. Vì vậy cần đổi tiêu chí chọn đỉnh: ưu tiên đỉnh có tổng trọng số tích lũy nhỏ nhất, tức thay hàng đợi FIFO bằng hàng đợi ưu tiên. Cách chốt đỉnh tham lam theo tiêu chí đó chính là thuật toán Dijkstra.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge">2. BFS</span>
            <h2 class="slide-title">Độ phức tạp & Đánh giá BFS</h2>
          </div>
          <span class="slide-subtitle">Danh sách kề · Hàng đợi O(1) · Có dừng sớm</span>
        </div>
        <div class="eval-body">
          <div class="time-spotlight">
            <h3>⏱ Độ phức tạp thời gian</h3>
            <table class="data-table complexity-tbl">
              <thead><tr><th style="width:16%;">Trường hợp</th><th style="width:22%;">Thời gian</th><th>Tình huống tạo ra</th></tr></thead>
              <tbody>
                <tr><td><b>Tốt nhất</b></td><td><span class="cx-pill best">Θ(V)</span></td><td>Đích là đỉnh kề trực tiếp của <code>start</code>: chỉ mở rộng <code>start</code> rồi dừng → <b>khởi tạo mảng chiếm phần chính</b>.</td></tr>
                <tr><td><b>Trung bình</b></td><td><span class="cx-pill avg">Phụ thuộc dữ liệu</span></td><td>Đích càng xa <code>start</code> (nhiều cạnh) thì phải duyệt càng nhiều lớp.</td></tr>
                <tr><td><b>Xấu nhất</b></td><td><span class="cx-pill worst">Θ(V + E)</span></td><td>Đích ở lớp xa nhất / không tới được: mỗi đỉnh vào <code>Q</code> 1 lần (<code>O(V)</code>), mở rộng xét mỗi cạnh 1 lần (<code>O(E)</code>).</td></tr>
              </tbody>
            </table>
          </div>

          <div class="space-strip">
            <div class="space-strip-left">
              <span class="space-strip-label">💾 Độ phức tạp không gian</span>
              <span class="space-strip-kpi">O(V)</span>
            </div>
            <div class="space-strip-right">
              <p>• <b>Mảng <code>distTo, parent</code>:</b> mỗi mảng <code>V</code> phần tử → <b><code>O(V)</code></b>.</p>
              <p>• <b>Hàng đợi <code>Q</code>:</b> mỗi đỉnh vào tối đa 1 lần → <b><code>O(V)</code></b>. <i>(Trên cây tìm kiếm: lớp biên tốn <code>O(b^d)</code>)</i></p>
            </div>
          </div>

          <div class="grid-2-proscons">
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm</h3>
              <ul>
                <li><b>Tối ưu số bước:</b> đảm bảo đường đi <b>ít cạnh nhất</b> khi đồ thị không trọng số (hoặc trọng số bằng nhau).</li>
                <li>Không đệ quy → tránh hoàn toàn nguy cơ tràn call stack.</li>
              </ul>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm</h3>
              <ul>
                <li><b>Không tối ưu tổng chi phí khi trọng số biến thiên</b> (<code>w_i ≠ w_j</code>).</li>
                <li><b>Nhu cầu bộ nhớ lớp biên (frontier) lớn:</b> tăng theo hàm mũ <code>O(b^d)</code> trên cây tìm kiếm sâu.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 11: DIJKSTRA LÝ THUYẾT & CHỨNG MINH ====================
  {
    section: "3. Dijkstra",
    title: "Dijkstra — Nguyên lý & Chứng minh chốt đỉnh",
    tag: "Thuật toán 3",
    notes: `<p><strong>Giải thích hình chứng minh (chữ xanh dương):</strong> Vì sao chắc chắn chốt đỉnh <code>u</code> (dist = 5 nhỏ nhất trong các đỉnh chưa chốt)? Mọi đường khác đi tới <code>u</code> đều phải đi qua một đỉnh chưa chốt nào đó như <code>X</code> (dist = 7 ≥ 5). Vì mọi cạnh đều có trọng số ≥ 0, đường vòng <code>S→A→X→u ≥ 7 &gt; 5</code>, không bao giờ ngắn hơn đường đang có!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">3. Dijkstra</span>
            <h2 class="slide-title">Dijkstra — Chiến lược Tham lam (Greedy)</h2>
          </div>
          <span class="slide-subtitle">Ưu tiên tổng trọng số tích lũy nhỏ nhất</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner">
            <div class="pr-tag" style="background:#047857;">Nguyên lý cốt lõi (Greedy)</div><br/>
            Ở mỗi bước, <strong>chốt đỉnh chưa chốt có khoảng cách tới nguồn nhỏ nhất</strong>, rồi dùng đỉnh vừa chốt để cải thiện (<strong>relax</strong>) đường tới các đỉnh kề của nó.
          </div>
          <div class="grid-2 principle-sub">
            <div class="card highlight-green">
              <h3>2 Thao tác cốt lõi (Min-Heap PQ)</h3>
              <ol style="gap:10px;">
                <li><b>Chọn và chốt:</b> Lấy đỉnh <code>u</code> có <code>distTo[u]</code> nhỏ nhất khỏi <code>PQ</code> và đặt <code>done[u] = True</code> (bỏ qua bản ghi cũ — <i>Lazy Deletion</i>).</li>
                <li><b>Cập nhật (Relax):</b> Với mỗi cạnh <code>u → v</code> (trọng số <code>w</code>): nếu <code>distTo[u] + w &lt; distTo[v]</code> → cập nhật <code>distTo[v]</code>, <code>parent[v] = u</code>, chèn <code>(distTo[v], v)</code> vào <code>PQ</code>.</li>
              </ol>
              <div class="warn-banner bottom-pin">
                <b>⚠️ Điều kiện bắt buộc:</b> Mọi trọng số <b>không âm (<code>w ≥ 0</code>)</b> — đi thêm cạnh không bao giờ làm giảm chi phí!
              </div>
            </div>

            <div class="card">
              <h3>Chứng minh: Vì sao chốt <code>u</code> luôn chắc chắn đúng?</h3>
              <div class="svg-figure" style="flex:1;border:none;padding:0;">
                <svg viewBox="0 0 380 212" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="6" width="148" height="130" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <text x="80" y="26" text-anchor="middle" font-size="12.5" font-weight="900" fill="#047857">Đã chốt (cố định)</text>
                  <rect x="176" y="6" width="198" height="130" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <text x="275" y="26" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b45309">Chưa chốt (mọi dist ≥ 5)</text>

                  <line x1="42" y1="80" x2="118" y2="80" stroke="#059669" stroke-width="3"/>
                  <text x="80" y="71" text-anchor="middle" font-size="13" font-weight="900" fill="#047857">2</text>
                  <line x1="118" y1="80" x2="220" y2="56" stroke="#d97706" stroke-width="3"/>
                  <text x="166" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#b45309">3</text>
                  <line x1="118" y1="80" x2="220" y2="112" stroke="#64748b" stroke-width="2.4"/>
                  <text x="166" y="107" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">5</text>
                  <line x1="220" y1="112" x2="220" y2="73" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
                  <polygon points="220,71 215,80 225,80" fill="#dc2626"/>
                  <text x="247" y="93" font-size="12" font-weight="900" fill="#dc2626">w ≥ 0</text>

                  <circle cx="42" cy="80" r="17" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="42" y="85" text-anchor="middle" font-size="14" font-weight="900">S</text>
                  <text x="42" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">d = 0</text>
                  <circle cx="118" cy="80" r="17" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="118" y="85" text-anchor="middle" font-size="14" font-weight="900">A</text>
                  <text x="118" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">d = 2</text>

                  <circle cx="220" cy="56" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="3.2"/><text x="220" y="61" text-anchor="middle" font-size="14" font-weight="900">u</text>
                  <text x="305" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b45309">d = 5 (min)</text>
                  <circle cx="220" cy="112" r="17" fill="#f1f5f9" stroke="#64748b" stroke-width="2.4"/><text x="220" y="117" text-anchor="middle" font-size="14" font-weight="900">X</text>
                  <text x="305" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#475569">d = 7</text>

                  <rect x="6" y="146" width="368" height="27" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
                  <text x="190" y="164" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">Đường đang có tới u: S → A → u = 2 + 3 = 5</text>
                  <rect x="6" y="179" width="368" height="27" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
                  <text x="190" y="197" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">Đường vòng S → A → X → u = 7 + (≥ 0) ≥ 7 &gt; 5</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 12: DIJKSTRA INTERACTIVE DEMO ====================
  {
    section: "3. Dijkstra",
    title: "Dijkstra — Demo trực quan & Code (Đồ thị 1)",
    tag: "Demo Tương tác",
    notes: `<p>Chú ý chỉ cho lớp thấy 2 thời điểm <strong>Lazy Deletion</strong> bỏ qua bản ghi cũ gạch ngang <code>(5, C)</code> và <code>(6, D)</code> trong Min-Heap, và thấy Dijkstra phải chốt cả đỉnh <code>E(6)</code> trước khi chốt được <code>F(8)</code> (tổng 6 đỉnh chốt).</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">3. Dijkstra — Demo</span>
            <h2 class="slide-title">Minh họa từng bước Dijkstra trên Đồ thị 1 (s = A, t = F)</h2>
          </div>
          <span class="slide-subtitle">A→B→C→D→F (Tổng = 8 ✓ | Chốt 6 đỉnh)</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "dijkstra",
      buildTrace: () => SP.GraphEngine.traceDijkstra()
    })
  },

  // ==================== SLIDE 13: DIJKSTRA ĐÁNH GIÁ (3-TIER LAYOUT) ====================
  {
    section: "3. Dijkstra",
    title: "Dijkstra — Độ phức tạp & Ưu/Nhược điểm",
    tag: "Thuật toán 3",
    notes: `<p><strong>Chứng minh nhanh (chữ xanh dương):</strong><br/>
    • <em>Tốt nhất Θ(V):</em> khởi tạo 3 mảng distTo, parent, done luôn tốn Θ(V), các thao tác heap chỉ O(log V).<br/>
    • <em>Xấu nhất O((V+E) log V):</em> mỗi cạnh relax tối đa 1 lần nên tối đa E+1 lần insert & extractMin; mỗi thao tác tốn O(log E), mà E ≤ V² ⇒ O(log E) = O(log V) ⇒ tổng O(V + E + E log V) = O((V+E) log V).</p>
    <p><strong>[Lời dẫn chuyển tiếp sang Bellman-Ford]:</strong> “Tính đúng đắn của Dijkstra dựa trên giả định đi thêm cạnh không làm giảm chi phí. Với cạnh âm, giả định này bị phá vỡ, nên việc chốt đỉnh sớm có thể bỏ lỡ đường tốt hơn. Muốn xử lý trọng số âm, ta phải bỏ chiến lược chốt đỉnh và nới lỏng toàn bộ cạnh lặp lại — đó là Bellman-Ford.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">3. Dijkstra</span>
            <h2 class="slide-title">Độ phức tạp & Đánh giá Dijkstra</h2>
          </div>
          <span class="slide-subtitle">Danh sách kề · Binary Min-Heap O(log V) · Có dừng sớm</span>
        </div>
        <div class="eval-body">
          <div class="time-spotlight">
            <h3>⏱ Độ phức tạp thời gian</h3>
            <table class="data-table complexity-tbl">
              <thead><tr><th style="width:15%;">Trường hợp</th><th style="width:27%;">Thời gian</th><th>Tình huống tạo ra</th></tr></thead>
              <tbody>
                <tr><td><b>Tốt nhất</b></td><td><span class="cx-pill best">Θ(V)</span></td><td><code>start</code> chỉ có đích là đỉnh kề: chốt <code>start</code>, lấy đích ra và dừng → <b>khởi tạo mảng chiếm phần chính</b>.</td></tr>
                <tr><td><b>Trung bình</b></td><td><span class="cx-pill avg">≤ O((V + E) log V)</span></td><td>Phụ thuộc vị trí đích và số lần relax thành công.</td></tr>
                <tr><td><b>Xấu nhất</b></td><td><span class="cx-pill worst">O((V + E) log V)</span></td><td>Đích chốt cuối / không tới được; tối đa <code>E+1</code> lần thao tác Heap × <code>O(log E) = O(log V)</code> (do <code>E ≤ V²</code>).</td></tr>
              </tbody>
            </table>
          </div>

          <div class="space-strip">
            <div class="space-strip-left">
              <span class="space-strip-label">💾 Độ phức tạp không gian</span>
              <span class="space-strip-kpi">O(V + E)</span>
            </div>
            <div class="space-strip-right">
              <p>• <b>3 mảng</b> <code>distTo, parent, done</code>: <b><code>O(V)</code></b>.</p>
              <p>• <b>Min-Heap <code>PQ</code> (Lazy Deletion):</b> chứa tối đa <code>E + 1</code> bản ghi (kể cả bản ghi cũ) → <b><code>O(E)</code></b>. <i>(Dùng <code>decrease-key</code> giảm về <code>O(V)</code>)</i></p>
            </div>
          </div>

          <div class="grid-2-proscons">
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm</h3>
              <ul>
                <li><b>Đảm bảo tối ưu</b> với mọi trọng số không âm; nhanh trên đồ thị thưa nhờ Min-Heap <code>O(log V)</code>.</li>
                <li>Ứng dụng thực tế rất cao: GPS, bản đồ, định tuyến mạng (OSPF).</li>
              </ul>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm</h3>
              <ul>
                <li><b>Sai khi có cạnh âm</b> (chốt đỉnh sớm); <b>tìm kiếm đẳng hướng</b> (lan đều mọi hướng).</li>
                <li>Đồ thị đặc (<code>E≈V²</code>): Heap tốn <code>O(V² log V)</code> chậm hơn cài mảng <code>O(V²)</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 14: BELLMAN-FORD LÝ THUYẾT ====================
  {
    section: "4. Bellman-Ford",
    title: "Bellman-Ford — Nguyên lý & 3 Thao tác",
    tag: "Thuật toán 4",
    notes: `<p>Nhấn mạnh sự đối lập với Dijkstra: Bellman-Ford <strong>không có mảng done[] và không có Priority Queue</strong> vì không bao giờ chốt đỉnh sớm; thay vào đó lưu Danh sách cạnh E và relax lặp lại.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge red">4. Bellman-Ford</span>
            <h2 class="slide-title">Bellman-Ford — Xử lý cạnh âm & Phát hiện chu trình âm</h2>
          </div>
          <span class="slide-subtitle">Bỏ chiến lược chốt đỉnh → Lặp relax toàn bộ cạnh</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner" style="border-left-color:#dc2626;border-color:#fca5a5;background:linear-gradient(135deg,#fef2f2 0%,#fffbeb 100%);">
            <div class="pr-tag" style="background:#dc2626;">Nguyên lý cốt lõi</div><br/>
            Lặp tối đa <strong><code>V − 1</code> vòng</strong>, mỗi vòng cập nhật (<strong>relax</strong>) mọi cạnh <code>u → v</code>: nếu <code>distTo[u] ≠ ∞</code> và <code>distTo[u] + w &lt; distTo[v]</code> thì cập nhật đường tới <code>v</code>.
          </div>
          <div class="grid-3 principle-sub">
            <div class="card highlight-blue">
              <h3><span class="step-num-badge">1</span> Relax mọi cạnh (1 vòng)</h3>
              <ul>
                <li>Duyệt toàn bộ <b>danh sách cạnh <code>E</code></b> theo thứ tự bất kỳ.</li>
                <li>Chỉ xét cạnh có <code>distTo[u] ≠ ∞</code>.</li>
                <li>Nếu đi qua <code>u</code> ngắn hơn → cập nhật <code>distTo[v]</code>, <code>parent[v] = u</code>, đặt <code>thayDoi = True</code>.</li>
              </ul>
            </div>
            <div class="card highlight-amber">
              <h3><span class="step-num-badge amber">2</span> Lặp tối đa <code>V − 1</code> vòng</h3>
              <ul>
                <li>Đường đi đơn ngắn nhất có tối đa <code>V − 1</code> cạnh → sau <code>V − 1</code> vòng mọi khoảng cách đều hội tụ.</li>
                <li><b>Dừng sớm:</b> một vòng có <code>thayDoi == False</code> → dừng ngay!</li>
              </ul>
            </div>
            <div class="card highlight-red">
              <h3><span class="step-num-badge red">3</span> Phát hiện chu trình âm</h3>
              <ul>
                <li>Chạy thêm <b>vòng thứ <code>V</code></b> duyệt lại danh sách cạnh <code>E</code>.</li>
                <li>Còn cạnh relax được ⇒ tồn tại <b>chu trình âm đi tới được từ <code>start</code></b>!</li>
              </ul>
            </div>
          </div>
          <div class="info-banner">
            <b>Điểm khác Dijkstra:</b> Không có <code>done[]</code>, không có <code>PQ</code> — chỉ dùng mảng <code>distTo</code>, <code>parent</code> và <b>Danh sách cạnh E</b>.
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 15: BELLMAN-FORD INTERACTIVE DEMO ====================
  {
    section: "4. Bellman-Ford",
    title: "Bellman-Ford — Demo trực quan & Code (Đồ thị 2)",
    tag: "Demo Tương tác",
    notes: `<p>Chuyển qua lại 3 nút kịch bản trên Đồ thị 2: (1) Thứ tự cạnh ngược thấy chạy đủ 5 vòng (tình huống xấu nhất); (2) Thứ tự cạnh thuận dừng sớm ở vòng 2; (3) Thêm cạnh <code>F→D (-1)</code> để demo trực tiếp Thao tác 3 phát hiện chu trình âm!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge red">4. Bellman-Ford — Demo</span>
            <h2 class="slide-title">Minh họa Bellman-Ford trên Đồ thị 2 (có cạnh âm, s=A, t=F)</h2>
          </div>
          <span class="slide-subtitle">A→B→C→D→E→F (Tổng = -1 ✓)</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "bellman",
      defaultMode: "reverse",
      modes: [
        { id: "reverse", label: "Cạnh ngược (5 vòng)" },
        { id: "forward", label: "Cạnh thuận (Dừng sớm)" },
        { id: "negcycle", label: "+ F→D(-1) Chu trình âm!" }
      ],
      buildTrace: (mode) => SP.GraphEngine.traceBellmanFord(mode)
    })
  },

  // ==================== SLIDE 16: BELLMAN-FORD ĐÁNH GIÁ (3-TIER LAYOUT) ====================
  {
    section: "4. Bellman-Ford",
    title: "Bellman-Ford — Độ phức tạp & Ưu/Nhược điểm",
    tag: "Thuật toán 4",
    notes: `<p><strong>Chứng minh O(VE) (chữ xanh dương):</strong> Vòng ngoài chạy tối đa V − 1 lần, mỗi lần duyệt E cạnh với chi phí O(1) ⇒ O(V + (V-1)E) = O(VE). Nếu không cài dừng sớm, luôn chạy đủ V − 1 vòng.</p>
    <p><strong>[Lời dẫn chuyển tiếp sang Topo + DP]:</strong> “Bellman-Ford khắc phục được cạnh âm nhưng phải đánh đổi độ phức tạp O(VE) do xét lại toàn bộ cạnh nhiều lần. Nếu đồ thị có cấu trúc đặc biệt là DAG (có hướng không chu trình), ta tận dụng thứ tự phụ thuộc để mỗi cạnh chỉ xử lý đúng một lần — đó là Topological Sort + Dynamic Programming.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge red">4. Bellman-Ford</span>
            <h2 class="slide-title">Độ phức tạp & Đánh giá Bellman-Ford</h2>
          </div>
          <span class="slide-subtitle">Có dừng sớm khi 1 vòng không đổi · Không có chu trình âm</span>
        </div>
        <div class="eval-body">
          <div class="time-spotlight">
            <h3>⏱ Độ phức tạp thời gian</h3>
            <table class="data-table complexity-tbl">
              <thead><tr><th style="width:16%;">Trường hợp</th><th style="width:23%;">Thời gian</th><th>Tình huống tạo ra</th></tr></thead>
              <tbody>
                <tr><td><b>Tốt nhất</b></td><td><span class="cx-pill best">Θ(V + E)</span></td><td>Khoảng cách ổn định sau <b>1–2 vòng</b> nên dừng sớm (khởi tạo <code>Θ(V)</code> + quét <code>E</code> cạnh 1–2 lượt).</td></tr>
                <tr><td><b>Trung bình</b></td><td><span class="cx-pill avg">Phụ thuộc dữ liệu</span></td><td>Tùy số vòng cần để hội tụ (thường nhỏ hơn <code>V − 1</code>).</td></tr>
                <tr><td><b>Xấu nhất</b></td><td><span class="cx-pill worst">O(V · E)</span></td><td>Cần đủ <b><code>V − 1</code> vòng</b> (VD: quét cạnh chuỗi theo thứ tự ngược), mỗi vòng quét <code>E</code> cạnh ⇒ <code>O(V + (V−1)E) = O(VE)</code>.</td></tr>
              </tbody>
            </table>
          </div>

          <div class="space-strip">
            <div class="space-strip-left">
              <span class="space-strip-label">💾 Độ phức tạp không gian</span>
              <span class="space-strip-kpi">O(V)</span>
            </div>
            <div class="space-strip-right">
              <p>• <b>Mảng <code>distTo</code> và <code>parent</code>:</b> mỗi mảng đúng <code>V</code> phần tử → <b><code>O(V)</code></b>.</p>
              <p>• <b>Không cần Heap / Queue</b> nên gọn hơn Dijkstra Lazy Deletion (<code>O(V+E)</code>). <i>(Danh sách cạnh <code>E</code> là input)</i></p>
            </div>
          </div>

          <div class="grid-2-proscons">
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm</h3>
              <ul>
                <li><b>Xử lý được trọng số âm:</b> không chốt đỉnh sớm nên không cần <code>w ≥ 0</code>.</li>
                <li><b>Phát hiện chu trình âm</b> đi tới được từ <code>start</code> nhờ vòng thứ <code>V</code>.</li>
              </ul>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm</h3>
              <ul>
                <li><b>Độ phức tạp cao <code>O(VE)</code></b>; lặp lại nhiều phép kiểm tra thừa trên các cạnh đã ổn định.</li>
                <li>Không tìm được đường đi ngắn nhất cho các đỉnh chịu ảnh hưởng bởi chu trình âm.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 17: TOPO + DP LÝ THUYẾT ====================
  {
    section: "5. Topo + DP",
    title: "Topological Sort + DP — Nguyên lý & 2 Cách tìm Topo",
    tag: "Thuật toán 5",
    notes: `<p>Giải thích vì sao chỉ cần 1 lượt relax: trong thứ tự Topo, mọi đỉnh có cạnh trỏ vào <code>u</code> đều đứng trước <code>u</code>, nên khi tới lượt <code>u</code> thì mọi đường vào <code>u</code> đã xét xong và <code>distTo[u]</code> đã là giá trị cuối cùng!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge amber">5. Topo + DP</span>
            <h2 class="slide-title">Topological Sort + Quy hoạch động (Đồ thị DAG)</h2>
          </div>
          <span class="slide-subtitle">Đường đi ngắn nhất tuyến tính Θ(V+E) kể cả có cạnh âm</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner" style="border-left-color:#d97706;border-color:#fcd34d;background:linear-gradient(135deg,#fffbeb 0%,#eff6ff 100%);">
            <div class="pr-tag" style="background:#b45309;">Nguyên lý cốt lõi (DAG)</div><br/>
            Xử lý các đỉnh theo <strong>thứ tự Topo</strong> (mọi cạnh <code>u → v</code> thì <code>u</code> đứng trước <code>v</code>) ⇒ khi tới <code>u</code>, mọi đường vào <code>u</code> đã xử lý xong nên <strong>mỗi cạnh chỉ relax đúng 1 lần!</strong>
          </div>
          <div class="grid-2 principle-sub">
            <div class="card highlight-blue">
              <h3><span class="step-num-badge">1</span> Cách 1: <code>Topo_DFS</code> (Postorder đảo ngược)</h3>
              <p>Chạy DFS từ mọi đỉnh chưa thăm; khi quay lui khỏi <code>u</code> (hết đỉnh kề), ghi <code>u</code> vào <code>postorder</code> → cuối cùng <b>đảo ngược</b>.</p>
              <table class="data-table dense bottom-pin">
                <thead><tr><th>So sánh</th><th>DFS tìm đường</th><th>Topo_DFS</th></tr></thead>
                <tbody>
                  <tr><td><b>Bắt đầu / Dừng</b></td><td>1 đỉnh <code>s</code> / dừng tại <code>t</code></td><td>Mọi đỉnh / chạy hết đồ thị</td></tr>
                  <tr><td><b>Ghi nhận</b></td><td><code>parent</code> → <code>TruyVet</code></td><td><code>postorder</code> → đảo ngược</td></tr>
                </tbody>
              </table>
            </div>
            <div class="card highlight-amber">
              <h3><span class="step-num-badge amber">2</span> Cách 2: <code>Topo_Kahn</code> (BFS + Bậc vào)</h3>
              <p>Đưa đỉnh <code>bậcVào == 0</code> vào Queue; mỗi lần lấy <code>u</code>, giảm bậc vào đỉnh kề <code>v</code>; khi về 0 thì <code>enqueue(v)</code>.</p>
              <table class="data-table dense bottom-pin">
                <thead><tr><th>So sánh</th><th>BFS tìm đường</th><th>Topo_Kahn</th></tr></thead>
                <tbody>
                  <tr><td><b>Vào Queue khi</b></td><td>Chưa phát hiện</td><td><code>bậcVào[v] == 0</code></td></tr>
                  <tr><td><b>Phát hiện chu trình</b></td><td>Không</td><td><b>Có!</b> (nếu <code>|topo| &lt; V</code>)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="info-banner">
            <b>⚠️ Điều kiện:</b> Đồ thị phải là <b>DAG</b>. <b>Cho phép trọng số âm</b> vì tính đúng đắn đến từ thứ tự Topo và DAG không thể có chu trình âm.
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 18: TOPO + DP INTERACTIVE DEMO ====================
  {
    section: "5. Topo + DP",
    title: "Topo + DP — Demo trực quan & Code (Đồ thị 2 DAG)",
    tag: "Demo Tương tác",
    notes: `<p>Có thể bấm nút <strong>Pha 1: Topo_Kahn</strong> để xem quá trình tạo <code>[A, B, C, D, E, F]</code>, sau đó chuyển sang <strong>Pha 2: DP 1 lượt</strong> để thấy cả đồ thị được giải quyết chỉ trong <strong>9 phép relax</strong> (so với tối đa 45 phép của Bellman-Ford)!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge amber">5. Topo + DP — Demo</span>
            <h2 class="slide-title">Minh họa Topo + DP trên Đồ thị 2 (DAG có cạnh âm)</h2>
          </div>
          <span class="slide-subtitle">Topo: [A,B,C,D,E,F] | Đúng 9 phép relax → Tổng = -1 ✓</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: (mode) => (mode === "kahn" ? "topo_kahn" : "topo_dp"),
      defaultMode: "dp",
      modes: [
        { id: "kahn", label: "Pha 1: Topo_Kahn" },
        { id: "dp", label: "Pha 2: DP 1 lượt (9 relax)" }
      ],
      buildTrace: (mode) => SP.GraphEngine.traceTopoDP(mode)
    })
  },

  // ==================== SLIDE 19: TOPO + DP ĐÁNH GIÁ (3-TIER LAYOUT) ====================
  {
    section: "5. Topo + DP",
    title: "Topo + DP — Độ phức tạp & Ưu/Nhược điểm",
    tag: "Thuật toán 5",
    notes: `<p><strong>[Lời dẫn chuyển tiếp sang A* — chữ xanh dương]:</strong> “Topological Sort kết hợp quy hoạch động đạt thời gian tuyến tính, nhưng chỉ khi đồ thị là DAG. Đồ thị thực tế như bản đồ hay mạng thường có chu trình, nên không có thứ tự topo. Hơn nữa, các thuật toán vừa xét đều không có thông tin về đích. Với đồ thị tổng quát có trọng số không âm và một đích cụ thể, ta có thể khai thác tri thức về đích qua hàm ước lượng h(n) và ưu tiên theo f(n) = g(n) + h(n). Đây là ý tưởng của A*.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge amber">5. Topo + DP</span>
            <h2 class="slide-title">Độ phức tạp & Đánh giá Topological Sort + DP</h2>
          </div>
          <span class="slide-subtitle">Danh sách kề · Đồ thị là DAG</span>
        </div>
        <div class="eval-body">
          <div class="time-spotlight">
            <h3>⏱ Độ phức tạp thời gian theo từng bước</h3>
            <table class="data-table complexity-tbl">
              <thead><tr><th style="width:26%;">Bước thực hiện</th><th style="width:20%;">Thời gian</th><th>Giải thích</th></tr></thead>
              <tbody>
                <tr><td><b>1. Khởi tạo mảng</b></td><td><span class="cx-pill blue">Θ(V)</span></td><td>Gán giá trị ban đầu cho <code>distTo</code>, <code>parent</code> (<code>V</code> phần tử).</td></tr>
                <tr><td><b>2. Tính thứ tự Topo</b></td><td><span class="cx-pill blue">Θ(V + E)</span></td><td>Cả <code>Topo_DFS</code> và <code>Topo_Kahn</code> đều duyệt mỗi đỉnh &amp; cạnh đúng 1 lần.</td></tr>
                <tr><td><b>3. Duyệt Topo &amp; Relax</b></td><td><span class="cx-pill blue">Θ(V + E)</span></td><td>Mỗi đỉnh xử lý 1 lần, mỗi cạnh đi ra relax <b>đúng 1 lần</b>.</td></tr>
                <tr class="row-highlight"><td><b>TỔNG CỘNG</b></td><td><span class="cx-pill best">Θ(V + E)</span></td><td><b>Tuyến tính cho MỌI trường hợp (Tốt nhất / Trung bình / Xấu nhất)!</b></td></tr>
              </tbody>
            </table>
          </div>

          <div class="space-strip">
            <div class="space-strip-left">
              <span class="space-strip-label">💾 Độ phức tạp không gian</span>
              <span class="space-strip-kpi">O(V)</span>
            </div>
            <div class="space-strip-right">
              <p>• <b>Tìm đường:</b> <code>distTo, parent, topo</code> → <b><code>O(V)</code></b>.</p>
              <p>• <b>Sắp xếp Topo:</b> <code>marked/postorder/stack</code> (DFS) hoặc <code>bậcVào/Q/kết_quả</code> (Kahn) → <b><code>O(V)</code></b>.</p>
            </div>
          </div>

          <div class="grid-2-proscons">
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm</h3>
              <ul>
                <li><b>Hiệu suất tuyến tính <code>Θ(V + E)</code>:</b> nhanh nhất cho đồ thị có trọng số.</li>
                <li><b>Xử lý được trọng số âm:</b> DAG không chứa chu trình nên không có chu trình âm.</li>
              </ul>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm</h3>
              <ul>
                <li><b>Chỉ áp dụng cho DAG:</b> đồ thị có chu trình (bản đồ, mạng lưới) không dùng được.</li>
                <li><b>Phụ thuộc chặt thứ tự xử lý:</b> cập nhật sai thứ tự Topo sẽ tính sai kết quả.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 20: A* LÝ THUYẾT & CHỨNG MINH ====================
  {
    section: "6. A*",
    title: "A* — Nguyên lý, Heuristic & Chứng minh chốt đỉnh",
    tag: "Thuật toán 6",
    notes: `<p><strong>Giải thích chứng minh (chữ xanh dương):</strong> Nếu hàm heuristic <code>h</code> là nhất quán (consistent), thì dọc theo mọi đường đi, <code>g</code> tăng lên nhưng <code>h</code> không thể giảm nhiều hơn phần <code>g</code> tăng thêm ⇒ tổng <code>f = g + h</code> luôn giữ nguyên hoặc tăng! Do đó đường vòng qua <code>X</code> (f=11) đi tiếp tới <code>u</code> luôn có <code>f mới ≥ 11 &gt; f đang có = 8</code>.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge purple">6. A*</span>
            <h2 class="slide-title">Thuật toán A* — “Dijkstra có thêm la bàn”</h2>
          </div>
          <span class="slide-subtitle">Tìm kiếm có định hướng về phía đích</span>
        </div>
        <div class="slide-body">
          <div class="principle-banner" style="border-left-color:#7c3aed;border-color:#c4b5fd;background:linear-gradient(135deg,#f5f3ff 0%,#eff6ff 100%);">
            <div class="pr-tag" style="background:#6d28d9;">Nguyên lý cốt lõi</div><br/>
            Chốt đỉnh chưa chốt có <strong><code>f(u) = g(u) + h(u)</code> nhỏ nhất</strong> để mũi tìm kiếm hướng thẳng về phía đích (<code>g</code>: thực tế đã đi · <code>h</code>: ước lượng còn lại).
          </div>
          <div class="grid-2 principle-sub">
            <div class="card highlight-purple">
              <h3>2 Điều kiện vàng của hàm Heuristic <code>h(v)</code></h3>
              <ul style="gap:10px;">
                <li><b>Admissible (Chấp nhận được):</b> <code>h(v) ≤ h*(v)</code> — không bao giờ ước lượng vượt chi phí thực còn lại.</li>
                <li><b>Consistent (Nhất quán):</b> <code>h(u) ≤ w(u, v) + h(v)</code> với mọi cạnh <code>u → v</code> — đảm bảo <code>f</code> không giảm dọc đường đi nên mỗi đỉnh chỉ chốt 1 lần!</li>
              </ul>
              <div class="info-banner bottom-pin">
                <b>⚠️ Khi Relax:</b> Giống Dijkstra — <b>chỉ so sánh trên <code>g</code> (<code>distTo</code>)</b>, rồi chèn <code>PQ</code> với khóa <code>f = g + h</code>. Điều kiện: <code>w ≥ 0</code>.
              </div>
            </div>

            <div class="card">
              <h3>Chứng minh chốt đỉnh khi <code>h</code> nhất quán</h3>
              <div class="svg-figure" style="flex:1;border:none;padding:0;">
                <svg viewBox="0 0 380 212" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="6" width="138" height="130" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <text x="75" y="26" text-anchor="middle" font-size="12.5" font-weight="900" fill="#047857">Đã chốt (g cố định)</text>
                  <rect x="164" y="6" width="210" height="130" rx="12" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.8" stroke-dasharray="5 3"/>
                  <text x="269" y="26" text-anchor="middle" font-size="12.5" font-weight="900" fill="#6d28d9">Chưa chốt (mọi f ≥ 8)</text>

                  <line x1="38" y1="80" x2="112" y2="80" stroke="#059669" stroke-width="3"/>
                  <text x="75" y="71" text-anchor="middle" font-size="13" font-weight="900">2</text>
                  <line x1="112" y1="80" x2="205" y2="56" stroke="#7c3aed" stroke-width="3"/>
                  <text x="156" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#6d28d9">3</text>
                  <line x1="112" y1="80" x2="205" y2="112" stroke="#64748b" stroke-width="2.4"/>
                  <text x="156" y="107" text-anchor="middle" font-size="13" font-weight="800">5</text>
                  <line x1="205" y1="112" x2="205" y2="73" stroke="#475569" stroke-width="2.4" stroke-dasharray="5 3"/>
                  <polygon points="205,71 200,80 210,80" fill="#475569"/>
                  <text x="225" y="92" font-size="11.5" font-weight="800" fill="#475569">w=1</text>

                  <circle cx="38" cy="80" r="16" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="38" y="85" text-anchor="middle" font-size="13" font-weight="900">S</text>
                  <text x="38" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">g=0</text>
                  <circle cx="112" cy="80" r="16" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/><text x="112" y="85" text-anchor="middle" font-size="13" font-weight="900">A</text>
                  <text x="112" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">g=2</text>

                  <circle cx="205" cy="56" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="3.2"/><text x="205" y="61" text-anchor="middle" font-size="13" font-weight="900">u</text>
                  <text x="300" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">g=5, h=3</text>
                  <text x="300" y="67" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b45309">f = 8 (min)</text>
                  <circle cx="205" cy="112" r="16" fill="#f1f5f9" stroke="#64748b" stroke-width="2.4"/><text x="205" y="117" text-anchor="middle" font-size="13" font-weight="900">X</text>
                  <text x="300" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">g=7, h=4</text>
                  <text x="300" y="124" text-anchor="middle" font-size="12.5" font-weight="900" fill="#475569">f = 11</text>

                  <rect x="6" y="146" width="368" height="27" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
                  <text x="190" y="164" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">Đang có tới u: S → A → u, g = 5, f = 8</text>
                  <rect x="6" y="179" width="368" height="27" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
                  <text x="190" y="197" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">Đường vòng qua X: f không giảm ⇒ f mới ≥ 11 &gt; 8!</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 21: A* INTERACTIVE DEMO ====================
  {
    section: "6. A*",
    title: "A* — Demo trực quan & Code (Đồ thị 1)",
    tag: "Demo Tương tác",
    notes: `<p>Nhấn mạnh sự khác biệt ăn tiền ngay trên cùng Đồ thị 1: Dijkstra phải chốt cả đỉnh <code>E (dist=6)</code> trước <code>F (dist=8)</code>, còn A* với <code>h(E)=6 ⇒ f(E)=12 &gt; f(F)=8</code> nên <strong>chốt F ngay và BỎ QUA hoàn toàn E</strong> (5 đỉnh vs 6 đỉnh)!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge purple">6. A* — Demo</span>
            <h2 class="slide-title">Minh họa A* trên Đồ thị 1 (h = {A:7, B:5, C:4, D:2, E:6, F:0})</h2>
          </div>
          <span class="slide-subtitle">Dijkstra chốt 6 đỉnh | A* chỉ chốt 5 đỉnh (Bỏ qua E!) → Tổng = 8 ✓</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "astar",
      buildTrace: () => SP.GraphEngine.traceAStar()
    })
  },

  // ==================== SLIDE 22: A* ĐÁNH GIÁ & BẢNG TỔNG KẾT 6 THUẬT TOÁN ====================
  {
    section: "6. A* & Tổng kết",
    title: "Đánh giá A* & Bảng Tổng kết 6 Thuật toán",
    tag: "Tổng kết",
    notes: `<p><strong>Chứng minh độ phức tạp A* (chữ xanh dương):</strong> Cấu trúc giống hệt Dijkstra, chỉ đổi khóa heap sang f=g+h và thêm gọi h(v) tốn O(1) ⇒ Tốt nhất Θ(V), Xấu nhất O((V+E) log V) khi h=0 (thoái hóa thành Dijkstra), Không gian O(V+E).</p>
    <p><strong>[Lời dẫn sang phần Trực quan hóa Mê cung]:</strong> “Mỗi hướng cải tiến đều là một sự đánh đổi giữa thời gian, bộ nhớ và độ chính xác. Như vậy mỗi thuật toán chỉ phù hợp với một lớp bài toán nhất định. Để thấy rõ điều đó, phần tiếp theo sẽ trực quan hóa các thuật toán trên cùng một mê cung.”</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge purple">6. A* & Tổng kết</span>
            <h2 class="slide-title">Độ phức tạp A* & Bảng So sánh tổng thể 6 Thuật toán</h2>
          </div>
          <span class="slide-subtitle">Đánh đổi giữa Thời gian – Bộ nhớ – Điều kiện áp dụng</span>
        </div>
        <div class="slide-body">
          <div class="grid-3" style="flex:0.52;">
            <div class="card proscons-card highlight-blue" style="border-top:3px solid #1d4ed8;border-left:1.5px solid #e2e8f0;">
              <h3>⏱ Độ phức tạp A* (<code>h</code> nhất quán, O(1))</h3>
              <p><b>Thời gian:</b> Tốt nhất <code>Θ(V)</code> · Xấu nhất <b><code>O((V+E) log V)</code></b> (khi <code>h=0</code>).<br/><b>Không gian phụ:</b> <b><code>O(V + E)</code></b>.</p>
            </div>
            <div class="card proscons-card highlight-green">
              <h3>✓ Ưu điểm A*</h3>
              <p>Định hướng thẳng về đích, giảm mạnh số đỉnh mở rộng; đảm bảo tối ưu toàn cục khi <code>h</code> thỏa <i>Admissible &amp; Consistent</i>.</p>
            </div>
            <div class="card proscons-card highlight-red">
              <h3>✗ Nhược điểm A*</h3>
              <p>Phụ thuộc chất lượng <code>h(n)</code> (ước lượng quá cao sẽ mất tối ưu); chi phí bộ nhớ tăng nhanh trên không gian tìm kiếm lớn.</p>
            </div>
          </div>

          <table class="data-table master-tbl" style="flex:1.65;height:100%;">
            <thead>
              <tr>
                <th style="width:12%;">Tiêu chí</th><th>1. DFS</th><th>2. BFS</th><th>3. Dijkstra</th><th>4. Bellman-Ford</th><th>5. Topo + DP</th><th>6. A*</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><b>Ý tưởng</b></td><td>Đi sâu hết nhánh rồi quay lui</td><td>Loang theo từng lớp</td><td>Tham lam: chọn đỉnh gần nhất</td><td>Lặp relax toàn bộ cạnh</td><td>DP 1 lượt theo thứ tự Topo</td><td>Dijkstra + la bàn heuristic <code>h</code></td></tr>
              <tr><td><b>CTDL</b></td><td>Stack / Đệ quy</td><td>Queue (FIFO)</td><td>Min-Heap PQ</td><td>Danh sách cạnh</td><td>Danh sách Topo</td><td>Min-Heap PQ (<code>f=g+h</code>)</td></tr>
              <tr><td><b>Điều kiện</b></td><td>Mọi đồ thị</td><td>Không trọng số</td><td>Trọng số <code>≥ 0</code></td><td>Cho phép cạnh âm</td><td><b>DAG</b> (có âm)</td><td><code>w ≥ 0</code>, <code>h</code> Admissible &amp; Consistent</td></tr>
              <tr class="row-highlight"><td><b>Thời gian xấu nhất</b></td><td><code>Θ(V + E)</code></td><td><code>Θ(V + E)</code></td><td><code>O((V+E) log V)</code></td><td><code>O(V · E)</code></td><td><code>Θ(V + E)</code></td><td><code>O((V+E) log V)</code></td></tr>
              <tr><td><b>Bộ nhớ phụ</b></td><td><code>O(V)</code></td><td><code>O(V)</code></td><td><code>O(V + E)</code></td><td><code>O(V)</code></td><td><code>O(V)</code></td><td><code>O(V + E)</code></td></tr>
              <tr><td><b>Ưu điểm</b></td><td>Đơn giản, đa năng</td><td>Ít cạnh nhất</td><td>Tối ưu với <code>w ≥ 0</code></td><td>Cạnh âm &amp; phát hiện chu trình âm</td><td>Tuyến tính + cạnh âm</td><td>Mở rộng ít đỉnh nhất</td></tr>
              <tr><td><b>Hạn chế</b></td><td>Không tối ưu</td><td>Sai khi <code>w</code> khác nhau</td><td>Sai khi có cạnh âm</td><td>Chậm trên đồ thị lớn</td><td>Chỉ chạy trên DAG</td><td>Phụ thuộc chất lượng <code>h</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 23: ARENA MÊ CUNG ĐA THUẬT TOÁN ====================
  {
    section: "Trực quan hóa",
    title: "Trực quan hóa Mê cung — Đua tốc độ các thuật toán",
    tag: "Live Arena",
    notes: `<p>Bấm <strong>Chạy đua tất cả</strong> trên lần lượt 4 loại mê cung:<br/>
    1. <strong>Tường chữ U:</strong> thấy A* định hướng vượt trội Dijkstra/BFS.<br/>
    2. <strong>Hành lang ngõ cụt:</strong> thấy DFS đi lòng vòng cực dài.<br/>
    3. <strong>Địa hình Bùn (w=5):</strong> thấy BFS băng thẳng qua bùn nên <strong>KHÔNG TỐI ƯU</strong> chi phí (54 vs 26), còn Dijkstra & A* vòng tránh bùn!<br/>
    4. <strong>Lưới DAG 1 chiều (Phải/Xuống):</strong> chạy đồng thời đủ <strong>cả 6 thuật toán gồm Topo + DP</strong>!</p>`,
    render: () => `
      <div class="slide-frame" style="padding:14px 20px 10px;gap:8px;">
        <div class="slide-header" style="padding-bottom:6px;">
          <div class="slide-title-wrap">
            <span class="slide-badge green">🏁 Live Arena</span>
            <h2 class="slide-title">Trực quan hóa đồng thời các thuật toán trên Mê cung</h2>
          </div>
          <div class="legend-strip">
            <span><i class="legend-dot" style="background:#22c55e"></i>Start</span>
            <span><i class="legend-dot" style="background:#ef4444"></i>Goal</span>
            <span><i class="legend-dot" style="background:#334155"></i>Tường</span>
            <span><i class="legend-dot" style="background:#78350f"></i>Bùn (w=5)</span>
            <span><i class="legend-dot" style="background:#2563eb"></i>Đã duyệt</span>
            <span><i class="legend-dot" style="background:#facc15"></i>Đường đi</span>
          </div>
        </div>
        <div class="slide-body" id="maze-mount" style="gap:7px;"></div>
      </div>
    `,
    onMount: (root) => SP.MazeEngine.mountArena(root.querySelector("#maze-mount"))
  },

  // ==================== SLIDE 24: LEETCODE 1928 — PHÂN TÍCH ====================
  {
    section: "Ứng dụng: LC 1928",
    title: "LeetCode 1928 — Phân tích & 3 Nâng cấp Dijkstra",
    tag: "Ứng dụng chính",
    notes: `<p>Bài toán thực tế giống Google Maps: tìm đường <strong>rẻ nhất</strong> sao cho <strong>thời gian ≤ maxTime</strong>. Nhấn mạnh 3 nâng cấp của Dijkstra và đặc biệt lưu ý: <em>không được bỏ trạng thái khi pop chỉ vì time &gt; min_time[u]</em> vì trạng thái pop trước có cost nhỏ hơn!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">Ứng dụng chính</span>
            <h2 class="slide-title">LeetCode 1928: Minimum Cost to Reach Destination in Time</h2>
          </div>
          <span class="slide-subtitle">Đường đi chi phí nhỏ nhất dưới ràng buộc thời gian</span>
        </div>
        <div class="slide-body">
          <div class="grid-2-uneven" style="flex:0.95;">
            <div class="card highlight-blue" style="justify-content:center;">
              <h3>Tóm tắt đề bài</h3>
              <ul>
                <li><code>n</code> thành phố (<code>0..n-1</code>), tuyến đường 2 chiều <code>edges[i] = [u, v, time]</code>.</li>
                <li>Qua thành phố <code>i</code> trả phí <code>passingFees[i]</code> (gồm cả điểm đầu &amp; cuối).</li>
                <li><b>Yêu cầu:</b> Tìm <b>tổng chi phí nhỏ nhất</b> đi <code>0 → n-1</code> sao cho tổng thời gian <b><code>≤ maxTime</code></b> (không có trả <code>-1</code>).</li>
              </ul>
            </div>
            <div class="card" style="justify-content:center;">
              <h3>Chọn thuật toán tối ưu</h3>
              <table class="data-table">
                <tbody>
                  <tr><td><b>BFS</b></td><td><span class="badge-no">✗</span> Không xử lý trọng số phí &amp; thời gian biến thiên.</td></tr>
                  <tr><td><b>Bellman-Ford</b></td><td><span class="badge-no">✗</span> Chậm <code>O(VE)</code>, thừa cạnh âm, khó gộp 2 tiêu chí.</td></tr>
                  <tr class="row-highlight"><td><b>Dijkstra*</b></td><td><span class="badge-yes">✓</span> Phí dương → ưu tiên <code>cost</code> min, cắt nhánh &amp; dừng sớm!</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid-3 principle-sub" style="flex:1.15;">
            <div class="card highlight-green">
              <h3><span class="step-num-badge green">1</span> Mở rộng trạng thái</h3>
              <p>Mỗi phần tử trong Min-Heap lưu bộ ba:</p>
              <div style="text-align:center;margin:4px 0;"><span class="cx-pill best">(cost, u, time)</span></div>
              <p class="bottom-pin">Ưu tiên <code>cost</code> nhỏ nhất → đích hợp lệ đầu tiên pop ra chắc chắn tối ưu!</p>
            </div>
            <div class="card highlight-amber">
              <h3><span class="step-num-badge amber">2</span> Mảng <code>min_time[u]</code></h3>
              <p>Lưu <b>thời gian nhỏ nhất</b> trong số các trạng thái tại <code>u</code> đã đưa vào Min-Heap.</p>
              <p>Khởi tạo <code>min_time[:] = ∞</code>, riêng <code>min_time[0] = 0</code>.</p>
            </div>
            <div class="card highlight-purple">
              <h3><span class="step-num-badge purple">3</span> Cắt nhánh (Pruning)</h3>
              <p>Do <code>cost</code> pop tăng dần và <code>passingFees[v]</code> cố định, trạng thái mới tại <code>v</code> có chi phí ≥ trước:</p>
              <ul>
                <li>Loại nếu <code>next_time &gt; maxTime</code>.</li>
                <li>Loại nếu <code>next_time ≥ min_time[v]</code>.</li>
              </ul>
            </div>
          </div>
          <div class="warn-banner">
            <b>⚠️ Lưu ý quan trọng:</b> Không được bỏ trạng thái đã nằm trong Heap lúc <code>pop</code> chỉ vì <code>time &gt; min_time[u]</code> — trạng thái đó có chi phí <b>rẻ hơn</b> trạng thái đưa vào sau nó!
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 25: LEETCODE 1928 — TRACE TƯƠNG TÁC ====================
  {
    section: "Ứng dụng: LC 1928",
    title: "LeetCode 1928 — Trace tương tác & Code Python",
    tag: "Demo Tương tác",
    notes: `<p>Chạy từng bước 4 lần Pop trên Example 1 (<code>maxTime=30, passingFees=[5,1,2,20,20,3]</code>). Nhấn mạnh ở Bước 4, trạng thái <code>(11, 5, 30)</code> được pop ra và <strong>dừng ngay lập tức</strong>, không cần xét nhánh đắt tiền qua đỉnh 3 và 4!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">LC 1928 — Demo</span>
            <h2 class="slide-title">Trace Example 1 (maxTime = 30) & Cài đặt Python</h2>
          </div>
          <span class="slide-subtitle">O((V+E)·maxTime·log(V·maxTime)) | Output = 11</span>
        </div>
        <div class="slide-body" id="demo-mount"></div>
      </div>
    `,
    onMount: (root) => SP.GraphEngine.mountDemo(root.querySelector("#demo-mount"), {
      codeKey: "lc1928",
      buildTrace: () => SP.GraphEngine.traceLC1928()
    })
  },

  // ==================== SLIDE 26 (PHỤ LỤC 1): BÀI 7.1 QUÂN MÃ ====================
  {
    section: "Phụ lục: Bài 7.1",
    title: "Phụ lục 1 — Quân mã trên bàn cờ N×N (BFS mở rộng)",
    tag: "Phụ lục",
    notes: `<p><strong>Bài 7.1 (Câu 7 — Đề thi cuối kỳ CTDL&GT HK1 2025–2026):</strong> Slide phụ lục cho chế độ 25–30 phút. Giải thích hình <code>S→A(+3)→T</code> vs <code>S→B(+9)→T</code>: nếu BFS dừng sớm ngay khi phát hiện T qua A sẽ bỏ mất nhánh qua B được nhiều điểm hơn!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge gray">Phụ lục 7.1</span>
            <h2 class="slide-title">Bài toán Quân mã bàn cờ N×N (Tối ưu Bước & Điểm ăn quân)</h2>
          </div>
          <span class="slide-subtitle">Đề thi HK1 2025–2026 | BFS cơ bản & BFS mở rộng</span>
        </div>
        <div class="slide-body">
          <div class="grid-2" style="flex:0.85;">
            <div class="card highlight-blue" style="justify-content:center;">
              <h3>Mô hình hóa đồ thị</h3>
              <p>Đỉnh = ô <code>(x, y)</code> trên bàn cờ <code>N×N</code> (<code>|V| = N²</code>). Mỗi ô nối tối đa 8 nước đi chữ L (<code>|E| = O(N²)</code>, trọng số = <code>1</code>). Sinh trực tiếp đỉnh kề qua mảng <code>dx, dy</code>.</p>
            </div>
            <div class="card" style="flex-direction:row;align-items:center;gap:14px;">
              <div style="flex:1;">
                <h3>Vấn đề ý c (2 tiêu chí)</h3>
                <p>Cùng 2 bước nhưng nhánh <b>B (+9đ)</b> tốt hơn <b>A (+3đ)</b> → không được dừng khi mới <code>enqueue</code> đích!</p>
              </div>
              <svg viewBox="0 0 195 96" style="width:190px;height:96px;flex-shrink:0;">
                <line x1="26" y1="48" x2="96" y2="20" stroke="#94a3b8" stroke-width="2.6"/><line x1="96" y1="20" x2="168" y2="48" stroke="#94a3b8" stroke-width="2.6"/>
                <line x1="26" y1="48" x2="96" y2="76" stroke="#059669" stroke-width="3.6"/><line x1="96" y1="76" x2="168" y2="48" stroke="#059669" stroke-width="3.6"/>
                <circle cx="26" cy="48" r="14" fill="#475569"/><text x="26" y="53" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">S</text>
                <circle cx="96" cy="20" r="14" fill="#64748b"/><text x="96" y="25" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">A</text>
                <text x="136" y="18" font-size="12" font-weight="800" fill="#475569">+3đ</text>
                <circle cx="96" cy="76" r="14" fill="#059669"/><text x="96" y="81" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">B</text>
                <text x="138" y="88" font-size="12.5" font-weight="900" fill="#047857">+9đ ✓</text>
                <circle cx="168" cy="48" r="14" fill="#475569"/><text x="168" y="53" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">T</text>
              </svg>
            </div>
          </div>

          <div class="grid-2 principle-sub" style="flex:1.25;">
            <div class="card">
              <h3>So sánh BFS thường (ý b) vs BFS mở rộng (ý c)</h3>
              <table class="data-table">
                <thead><tr><th>Tiêu chí</th><th>BFS thường</th><th>BFS mở rộng (MaxScore)</th></tr></thead>
                <tbody>
                  <tr><td><b>Trạng thái đỉnh</b></td><td><code>distTo, parent</code></td><td><code>distTo, scoreTo, parent</code></td></tr>
                  <tr><td><b>Ô hợp lệ</b></td><td>Trong bàn cờ</td><td>Trong bàn cờ &amp; <code>B[v] ≠ -1</code></td></tr>
                  <tr><td><b>Điều kiện dừng</b></td><td>Lúc <b>phát hiện</b> đích</td><td>Lúc <b><code>dequeue target</code></b></td></tr>
                </tbody>
              </table>
              <p class="bottom-pin"><b>3 trường hợp <code>u→v</code>:</b> (1) <code>distTo[v]==∞</code> → gán &amp; enqueue; (2) cùng bước &amp; điểm cao hơn → cập nhật, <b>không enqueue lại</b>; (3) dài hơn → bỏ.</p>
            </div>

            <div class="card highlight-green">
              <h3>2 Điểm cốt lõi & Độ phức tạp</h3>
              <ul style="gap:10px;">
                <li><b>Không cần enqueue lại <code>v</code>:</b> BFS duyệt hết toàn bộ lớp <code>k−1</code> trước khi lấy <code>v</code> (lớp <code>k</code>) ra khỏi <code>Q</code> → lúc xử lý <code>v</code>, <code>scoreTo[v]</code> chắc chắn đã tối ưu!</li>
                <li><b>Không cần lưu quân đã ăn:</b> Đường ngắn nhất không lặp lại ô nên mỗi quân trắng chỉ ăn tối đa 1 lần.</li>
              </ul>
              <div class="cx-note bottom-pin" style="border-left-color:#059669;background:#ecfdf5;">
                <b>Độ phức tạp không đổi:</b> Thời gian &amp; Bộ nhớ đều giữ nguyên <span class="cx-pill best">O(N²)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 27 (PHỤ LỤC 2): BÀI 7.2 TRỰC THĂNG ĐA NGUỒN ====================
  {
    section: "Phụ lục: Bài 7.2",
    title: "Phụ lục 2 — Điều động trực thăng từ M đảo lớn",
    tag: "Phụ lục",
    notes: `<p><strong>Bài 7.2 (Câu 7 & 8a — Đề thi cuối kỳ HK1 2024–2025):</strong> Multi-source Dijkstra không phải thuật toán mới mà là sự mở rộng cách khởi tạo nhiều nguồn dựa trên chứng minh đỉnh nguồn ảo <code>S*</code>. Ứng dụng thực tế: tìm bệnh viện / trạm cứu hỏa gần nhất trên bản đồ.</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge gray">Phụ lục 7.2</span>
            <h2 class="slide-title">Bài toán Điều động trực thăng — Multi-Source Dijkstra</h2>
          </div>
          <span class="slide-subtitle">Đề thi HK1 2024–2025 | Ý tưởng Đỉnh nguồn ảo S*</span>
        </div>
        <div class="slide-body">
          <div class="grid-2" style="flex:0.88;">
            <div class="card highlight-blue" style="justify-content:center;">
              <h3>Bài toán & Lựa chọn thuật toán</h3>
              <ul>
                <li><b>Câu 7 (1 đảo trung tâm, chặng bằng nhau):</b> Dùng <b>BFS đa đích</b> (chạy đến khi <code>Q</code> rỗng).</li>
                <li><b>Câu 8a (M đảo nguồn, thời gian chặng khác nhau):</b> Tìm <code>distTo[v] = min d(s, v)</code> với mọi <code>s ∈ S</code> → <b>Multi-source Dijkstra</b>!</li>
              </ul>
            </div>
            <div class="card" style="justify-content:space-between;">
              <h3>Cơ sở chứng minh: Đỉnh nguồn ảo <code>S*</code></h3>
              <div class="svg-figure" style="flex:1;border:none;padding:0;">
                <svg viewBox="0 0 320 105" style="width:100%;height:110px;">
                  <line x1="40" y1="52" x2="132" y2="18" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3"/>
                  <line x1="40" y1="52" x2="132" y2="52" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3"/>
                  <line x1="40" y1="52" x2="132" y2="86" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3"/>
                  <line x1="132" y1="18" x2="255" y2="36" stroke="#64748b" stroke-width="2.2"/>
                  <line x1="132" y1="52" x2="255" y2="36" stroke="#059669" stroke-width="3"/>
                  <line x1="132" y1="86" x2="255" y2="74" stroke="#059669" stroke-width="3"/>
                  <text x="82" y="26" font-size="11.5" font-weight="900" fill="#1d4ed8">w=0</text>
                  <text x="84" y="48" font-size="11.5" font-weight="900" fill="#1d4ed8">w=0</text>
                  <text x="82" y="84" font-size="11.5" font-weight="900" fill="#1d4ed8">w=0</text>
                  <circle cx="40" cy="52" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="3 2"/><text x="40" y="57" text-anchor="middle" font-size="13" font-weight="900" fill="#1e40af">S*</text>
                  <circle cx="132" cy="18" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="132" y="23" text-anchor="middle" font-size="11.5" font-weight="900">s1</text>
                  <circle cx="132" cy="52" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="132" y="57" text-anchor="middle" font-size="11.5" font-weight="900">s2</text>
                  <circle cx="132" cy="86" r="13" fill="#d1fae5" stroke="#059669" stroke-width="2.4"/><text x="132" y="91" text-anchor="middle" font-size="11.5" font-weight="900">sM</text>
                  <circle cx="255" cy="36" r="13" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/><text x="255" y="41" text-anchor="middle" font-size="11.5" font-weight="800">v1</text>
                  <circle cx="255" cy="74" r="13" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/><text x="255" y="79" text-anchor="middle" font-size="11.5" font-weight="800">v2</text>
                </svg>
              </div>
            </div>
          </div>

          <div class="grid-2 principle-sub" style="flex:1.22;">
            <div class="card" style="border-top:4px solid #1d4ed8;">
              <h3>⏱ So sánh độ phức tạp & Khác biệt</h3>
              <table class="data-table">
                <thead><tr><th>Phương pháp</th><th>Thời gian</th><th>Đánh giá</th></tr></thead>
                <tbody>
                  <tr><td>Chạy Dijkstra <code>M</code> lần</td><td><span class="cx-pill worst">O(M(V+E) log V)</span></td><td>Lặp lại nhiều</td></tr>
                  <tr class="row-highlight"><td><b>Multi-source Dijkstra</b></td><td><span class="cx-pill best">O((V+E) log V)</span></td><td><span class="badge-yes">✓ Tối ưu!</span></td></tr>
                </tbody>
              </table>
              <ul>
                <li><b>Không cần tạo <code>S*</code> thật:</b> khởi tạo <code>distTo[s]=0, source[s]=s, PQ.insert(s,0)</code> cho mọi <code>s ∈ S</code>.</li>
                <li>Thêm mảng <code>source[v]</code> (kế thừa <code>source[u]</code> khi relax); chạy đến khi <code>PQ</code> rỗng.</li>
              </ul>
            </div>
            <div class="card">
              <h3>Mã giả cốt lõi (Khởi tạo M nguồn)</h3>
              <div class="static-code" style="flex:1;">Cho mỗi s thuộc S:           // khởi tạo TẤT CẢ M nguồn
    distTo[s] = 0; source[s] = s; PQ.insert(s, 0)

while PQ chưa rỗng:          // KHÔNG dừng sớm (cần mọi đảo)
    u = PQ.extractMin()
    Nếu done[u]: Bỏ qua
    done[u] = True
    Cho mỗi cạnh (u → v, w):
        Nếu distTo[u] + w < distTo[v]:
            distTo[v] = distTo[u] + w
            parent[v] = u
            source[v] = source[u]  // kế thừa đảo nguồn
            PQ.insert(v, distTo[v])</div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ==================== SLIDE 28: KẾT LUẬN & SƠ ĐỒ QUYẾT ĐỊNH ====================
  {
    section: "Kết thúc",
    title: "Tổng kết — Cây quyết định chọn thuật toán",
    tag: "Kết thúc",
    notes: `<p>Chốt lại thông điệp chính: không có một thuật toán duy nhất tốt nhất cho mọi bài toán; kỹ sư cần nhìn vào cấu trúc đồ thị (trọng số, dấu, chu trình, heuristic) để chọn đúng công cụ. Cảm ơn thầy/cô và các bạn đã lắng nghe!</p>`,
    render: () => `
      <div class="slide-frame">
        <div class="slide-header">
          <div class="slide-title-wrap">
            <span class="slide-badge green">Tổng kết</span>
            <h2 class="slide-title">Chọn thuật toán Tìm đường đi ngắn nhất nào?</h2>
          </div>
          <span class="slide-subtitle">Không có thuật toán “tốt nhất mọi lúc” — Chỉ có thuật toán “phù hợp nhất”</span>
        </div>
        <div class="slide-body">
          <div class="svg-figure" style="flex:1;padding:12px;">
            <svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
              <!-- Root question -->
              <rect x="295" y="10" width="270" height="48" rx="12" fill="#0f172a"/>
              <text x="430" y="40" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">Đồ thị có trọng số khác nhau?</text>

              <!-- Branches from Root -->
              <line x1="355" y1="58" x2="155" y2="112" stroke="#2563eb" stroke-width="3"/>
              <text x="225" y="80" font-size="14" font-weight="900" fill="#1d4ed8">KHÔNG</text>
              <line x1="505" y1="58" x2="605" y2="112" stroke="#059669" stroke-width="3"/>
              <text x="580" y="80" font-size="14" font-weight="900" fill="#047857">CÓ</text>

              <!-- Unweighted box -->
              <rect x="25" y="112" width="260" height="72" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
              <text x="155" y="140" text-anchor="middle" font-size="17" font-weight="900" fill="#1d4ed8">BFS — Θ(V + E)</text>
              <text x="155" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Tối ưu ít cạnh nhất (DFS nếu chỉ tìm 1 đường)</text>

              <!-- Weighted -> DAG? -->
              <rect x="475" y="112" width="260" height="48" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2.8"/>
              <text x="605" y="142" text-anchor="middle" font-size="15.5" font-weight="900" fill="#92400e">Là đồ thị DAG (không chu trình)?</text>

              <line x1="540" y1="160" x2="395" y2="212" stroke="#d97706" stroke-width="3"/>
              <text x="440" y="185" font-size="14" font-weight="900" fill="#b45309">CÓ</text>
              <line x1="670" y1="160" x2="700" y2="212" stroke="#475569" stroke-width="3"/>
              <text x="705" y="185" font-size="14" font-weight="900" fill="#334155">KHÔNG (Có chu trình)</text>

              <!-- DAG Leaf -->
              <rect x="275" y="212" width="235" height="76" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
              <text x="392" y="242" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">Topo + DP — Θ(V + E)</text>
              <text x="392" y="268" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">Tuyến tính &amp; xử lý được cạnh âm!</text>

              <!-- Cyclic Weighted -> Negative? -->
              <rect x="530" y="212" width="310" height="76" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
              <text x="546" y="236" font-size="13.5" font-weight="800" fill="#0f172a">• Có cạnh âm? → <tspan fill="#dc2626">Bellman-Ford O(VE)</tspan></text>
              <text x="546" y="257" font-size="13.5" font-weight="800" fill="#0f172a">• w ≥ 0, có h(n)? → <tspan fill="#7c3aed">A* (nhanh nhất)</tspan></text>
              <text x="546" y="278" font-size="13.5" font-weight="800" fill="#0f172a">• w ≥ 0 tổng quát? → <tspan fill="#059669">Dijkstra O((V+E)log V)</tspan></text>

              <!-- Closing box -->
              <rect x="25" y="212" width="225" height="76" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.8"/>
              <text x="137" y="242" text-anchor="middle" font-size="16.5" font-weight="900" fill="#047857">Cảm ơn đã lắng nghe!</text>
              <text x="137" y="268" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">Phím M: nhảy nhanh tới mọi slide</text>
            </svg>
          </div>
        </div>
      </div>
    `
  }
];
