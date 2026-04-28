/* @jsx React.createElement */
const { useState } = React;

// ---------- TopBar ----------
function TopBar({ crumbs = [], onLaunch }) {
  return (
    <div className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <span key={i} className={i === crumbs.length - 1 ? "crumb-cur" : "crumb"}>
            {c}{i < crumbs.length - 1 && <span className="crumb-sep">/</span>}
          </span>
        ))}
      </div>
      <div className="topbar-right">
        <button className="da-btn ghost sm"><i data-lucide="search"></i> 搜索</button>
        <button className="da-btn ghost sm"><i data-lucide="bell"></i></button>
        <div className="avatar">陈</div>
        <button className="da-btn primary sm" onClick={onLaunch}>
          <i data-lucide="plus"></i> 新建 Agent
        </button>
      </div>
    </div>
  );
}

// ---------- Sidebar ----------
function Sidebar({ active = "dashboard", onNav }) {
  const items = [
    { id: "dashboard", icon: "layout-dashboard", label: "概览" },
    { id: "agents", icon: "bot", label: "Agents" },
    { id: "runs", icon: "activity", label: "运行记录" },
    { id: "tools", icon: "wrench", label: "工具与连接器" },
    { id: "data", icon: "database", label: "知识库" },
    { id: "deploy", icon: "git-branch", label: "部署" },
  ];
  const bottom = [
    { id: "settings", icon: "settings-2", label: "设置" },
    { id: "docs", icon: "book-open", label: "文档" },
  ];
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="../../assets/logo-dragonai-full.png" alt=""/>
        <div>
          <div className="brand-zh">烛龙智元</div>
          <div className="brand-en">DRAGON · AI</div>
        </div>
      </div>
      <nav className="nav">
        {items.map(it => (
          <a key={it.id} className={"nav-item " + (active === it.id ? "is-active" : "")}
             onClick={() => onNav && onNav(it.id)}>
            <i data-lucide={it.icon}></i><span>{it.label}</span>
          </a>
        ))}
      </nav>
      <div className="nav-spacer"></div>
      <nav className="nav">
        {bottom.map(it => (
          <a key={it.id} className="nav-item"><i data-lucide={it.icon}></i><span>{it.label}</span></a>
        ))}
      </nav>
      <div className="org">
        <div className="org-dot">星</div>
        <div className="org-info">
          <div className="org-name">星河制造集团</div>
          <div className="org-plan">Enterprise · 私有化</div>
        </div>
        <i data-lucide="chevron-right"></i>
      </div>
    </aside>
  );
}

// ---------- MetricTile ----------
function MetricTile({ label, value, unit, delta, deltaDir = "up", note }) {
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value">
        <span className="num">{value}</span>
        {unit && <span className="unit">{unit}</span>}
      </div>
      <div className="metric-row">
        {delta && (
          <span className={"delta " + deltaDir}>
            <i data-lucide={deltaDir === "up" ? "arrow-up-right" : "arrow-down-right"}></i>
            {delta}
          </span>
        )}
        {note && <span className="metric-note">{note}</span>}
      </div>
    </div>
  );
}

// ---------- AgentCard ----------
function AgentCard({ agent, onOpen }) {
  return (
    <div className="agent-card" onClick={onOpen}>
      <div className="agent-facet"></div>
      <div className="agent-row">
        <span className={"badge " + agent.statusKind}>
          <span className="dot"></span>{agent.statusLabel}
        </span>
        <span className="badge tag">{agent.industry}</span>
      </div>
      <h3 className="agent-name">{agent.name}</h3>
      <p className="agent-desc">{agent.desc}</p>
      <div className="agent-foot">
        <div className="foot-col">
          <div className="foot-k">24h 调用</div>
          <div className="foot-v">{agent.calls}</div>
        </div>
        <div className="foot-col">
          <div className="foot-k">P95 延迟</div>
          <div className="foot-v">{agent.p95}</div>
        </div>
        <div className="foot-col">
          <div className="foot-k">连接器</div>
          <div className="foot-v">{agent.connectors}</div>
        </div>
      </div>
    </div>
  );
}

// ---------- RunsTable ----------
function RunsTable({ rows, onOpenRun }) {
  return (
    <table className="runs-table">
      <thead>
        <tr>
          <th>运行 ID</th>
          <th>触发</th>
          <th>状态</th>
          <th className="num">用时</th>
          <th className="num">步数</th>
          <th className="num">耗时</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.id} onClick={() => onOpenRun && onOpenRun(r)}>
            <td className="mono">{r.id}</td>
            <td>{r.trigger}</td>
            <td>
              <span className={"badge " + r.statusKind}><span className="dot"></span>{r.statusLabel}</span>
            </td>
            <td className="num mono">{r.dur}</td>
            <td className="num mono">{r.steps}</td>
            <td className="num">{r.when}</td>
            <td className="action"><i data-lucide="chevron-right"></i></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---------- EmptyState ----------
function EmptyState({ icon, title, body, cta, onCta }) {
  return (
    <div className="empty">
      <div className="empty-mark"><i data-lucide={icon || "inbox"}></i></div>
      <h3>{title}</h3>
      <p>{body}</p>
      {cta && <button className="da-btn primary sm" onClick={onCta}>{cta}</button>}
    </div>
  );
}

// ---------- Drawer ----------
function Drawer({ open, run, onClose }) {
  if (!open || !run) return null;
  return (
    <div className="drawer-scrim" onClick={onClose}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <div className="drawer-eyebrow">运行详情</div>
            <h3 className="drawer-title">{run.id}</h3>
          </div>
          <button className="da-btn ghost sm" onClick={onClose}><i data-lucide="x"></i></button>
        </div>
        <div className="drawer-meta">
          <div><div className="k">触发</div><div className="v">{run.trigger}</div></div>
          <div><div className="k">状态</div><div className="v"><span className={"badge "+run.statusKind}><span className="dot"></span>{run.statusLabel}</span></div></div>
          <div><div className="k">用时</div><div className="v mono">{run.dur}</div></div>
          <div><div className="k">步数</div><div className="v mono">{run.steps}</div></div>
        </div>
        <div className="drawer-section">
          <div className="da-overline-sm">输入 / Input</div>
          <pre className="code-block">{`{
  "order_id": "MES-2026-04-2901",
  "line": "L3",
  "due": "2026-04-28T18:00",
  "constraints": ["minimize_changeover", "respect_maintenance"]
}`}</pre>
        </div>
        <div className="drawer-section">
          <div className="da-overline-sm">执行步骤 / Trace</div>
          <ol className="trace">
            <li><i data-lucide="database"></i><div><b>read_mes_state</b><span>读取设备状态、当前队列 (412 ms)</span></div></li>
            <li><i data-lucide="cpu"></i><div><b>plan_schedule</b><span>规划候选排程 12 套,评估损耗 (1.84 s)</span></div></li>
            <li><i data-lucide="check-check"></i><div><b>validate_constraints</b><span>合规校验通过 (208 ms)</span></div></li>
            <li><i data-lucide="git-commit"></i><div><b>commit_to_mes</b><span>下发至 MES,工单已锁定 (612 ms)</span></div></li>
          </ol>
        </div>
        <div className="drawer-section">
          <div className="da-overline-sm">输出 / Output</div>
          <pre className="code-block">{`changeovers_saved: 4
estimated_loss_reduction: 18.2%
locked_workorders: 7`}</pre>
        </div>
      </aside>
    </div>
  );
}

// ---------- Composer (NewAgent step) ----------
function NewAgentStep({ onCancel, onCreate }) {
  return (
    <div className="wizard">
      <div className="wizard-head">
        <div className="bar"></div>
        <div className="da-overline-sm">新建 Agent · 第 1 步,共 3 步</div>
        <h1 className="wizard-title">从场景开始</h1>
        <p className="wizard-lede">每个 Agent 服务于一个明确的业务流程。先告诉我们它要做什么。</p>
      </div>
      <div className="wizard-grid">
        <div className="field"><label>Agent 名称</label><input defaultValue="智能排程 · 三车间"/></div>
        <div className="field"><label>所属行业</label><select defaultValue="制造"><option>制造</option><option>能源</option><option>金融</option></select></div>
        <div className="field span2"><label>业务目标 / Objective</label>
          <textarea rows="3" defaultValue="对接 L3 车间 MES,根据订单与设备状态生成最优排程,以最小化切换损耗为优化目标。"></textarea>
        </div>
        <div className="field span2"><label>已选连接器 / Connectors</label>
          <div className="chipset">
            <span className="chip"><i data-lucide="database"></i> MES (SAP ME) <i data-lucide="x"></i></span>
            <span className="chip"><i data-lucide="cpu"></i> SCADA <i data-lucide="x"></i></span>
            <button className="chip add"><i data-lucide="plus"></i> 添加连接器</button>
          </div>
        </div>
      </div>
      <div className="wizard-foot">
        <button className="da-btn ghost" onClick={onCancel}>取消</button>
        <button className="da-btn primary" onClick={onCreate}>下一步:配置工具 →</button>
      </div>
    </div>
  );
}

// Expose globally for Babel transpiled scripts
Object.assign(window, { TopBar, Sidebar, MetricTile, AgentCard, RunsTable, EmptyState, Drawer, NewAgentStep });
