/**
 * 星云电商 · 运营数据看板
 * 前端模拟数据（useState 定义），组件化渲染，React 18 + Babel
 */

// ----------------- 菜单数据 · 组件化挂载到全局供 JSX 使用 -----------------
const MENU_ITEMS = [
  { key: 'overview', label: '概览', icon: '◈' },
  { key: 'users', label: '用户分析', icon: '◉' },
  { key: 'orders', label: '订单管理', icon: '▤' },
  { key: 'settings', label: '设置', icon: '⚙' },
];

// ----------------- 模拟数据（useState 初始化） -----------------
function buildDashboardData() {
  return {
    stats: [
      { label: '今日访问', value: '28,431', delta: '+12.5%', up: true },
      { label: '新增用户', value: '1,268', delta: '+8.3%', up: true },
      { label: '订单数', value: '3,520', delta: '-2.1%', up: false },
      { label: '营收', value: '¥426,800', delta: '+15.7%', up: true },
    ],
    trends: [
      { day: '周一', value: 18200 },
      { day: '周二', value: 21500 },
      { day: '周三', value: 19800 },
      { day: '周四', value: 24100 },
      { day: '周五', value: 27600 },
      { day: '周六', value: 30200 },
      { day: '周日', value: 28400 },
    ],
    orders: [
      { id: '#20260827-001', customer: '刘洋', amount: '¥1,299', status: '已完成' },
      { id: '#20260827-002', customer: '陈静', amount: '¥458', status: '处理中' },
      { id: '#20260827-003', customer: '周杰', amount: '¥2,399', status: '已完成' },
      { id: '#20260827-004', customer: '吴敏', amount: '¥89', status: '已取消' },
      { id: '#20260827-005', customer: '郑浩', amount: '¥1,180', status: '处理中' },
      { id: '#20260827-006', customer: '孙丽', amount: '¥3,699', status: '已完成' },
    ],
  };
}

// ----------------- 子组件 -----------------

// 侧边栏：深色，可点击切换菜单（当前项高亮）
function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-mark">✦</span>
        <span className="logo-text">星云电商</span>
      </div>
      <nav className="nav">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.key}
            className={'nav-item' + (active === item.key ? ' nav-item--active' : '')}
            onClick={() => onSelect(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

// 顶部栏：页面标题 + 搜索框 + 用户头像
function TopBar({ title }) {
  return (
    <header className="topbar">
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">
        <input className="search" type="text" placeholder="搜索订单、用户…" />
        <div className="avatar" title="管理员">管</div>
      </div>
    </header>
  );
}

// 统计卡片
function StatCard({ card }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{card.label}</div>
      <div className="stat-value">{card.value}</div>
      <div className={'stat-delta ' + (card.up ? 'delta-up' : 'delta-down')}>
        {card.delta} <span>{card.up ? '▲' : '▼'}</span>
      </div>
    </div>
  );
}

function StatCards({ stats }) {
  return (
    <section className="stat-grid">
      {stats.map((card, i) => (
        <StatCard key={i} card={card} />
      ))}
    </section>
  );
}

// 折线趋势图（纯 SVG 绘制）
function LineChart({ data }) {
  const width = 600;
  const height = 220;
  const padX = 40;
  const padY = 30;

  const min = Math.min(...data.map((d) => d.value));
  const max = Math.max(...data.map((d) => d.value));
  const range = max - min || 1;

  // 计算每个数据点的坐标
  const points = data.map((d, i) => {
    const x = padX + (i * (width - padX * 2)) / (data.length - 1);
    const y = padY + ((max - d.value) / range) * (height - padY * 2);
    return { x, y, ...d };
  });

  // 折线 path
  const linePath = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`)).join('');
  // 面积填充 path
  const areaPath =
    `${linePath} L ${points[points.length - 1].x} ${height - padY} ` +
    `L ${points[0].x} ${height - padY} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a5cff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6a5cff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* 网格横线 + Y 轴刻度 */}
      {[0, 1, 2, 3].map((i) => {
        const y = padY + (i * (height - padY * 2)) / 3;
        const val = max - (i * range) / 3;
        return (
          <g key={i}>
            <line x1={padX} y1={y} x2={width - padX} y2={y} className="chart-grid" />
            <text x={6} y={y + 4} className="chart-axis">{(val / 1000).toFixed(1)}k</text>
          </g>
        );
      })}
      {/* 面积 + 折线 */}
      <path d={areaPath} fill="url(#chartFill)" />
      <path d={linePath} fill="none" className="chart-line" />
      {/* 数据点 + X 轴标签 */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" className="chart-dot" />
          <text x={p.x} y={height - 8} textAnchor="middle" className="chart-axis">{p.day}</text>
          <text x={p.x} y={p.y - 10} textAnchor="middle" className="chart-badge">{p.value.toLocaleString()}</text>
        </g>
      ))}
    </svg>
  );
}

// 订单表格
const STATUS_CLASS = {
  '已完成': 'status--done',
  '处理中': 'status--pending',
  '已取消': 'status--cancelled',
};

function OrderTable({ orders }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>订单号</th>
          <th>客户</th>
          <th>金额</th>
          <th>状态</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o, i) => (
          <tr key={i}>
            <td className="cell-order">{o.id}</td>
            <td>{o.customer}</td>
            <td className="cell-amount">{o.amount}</td>
            <td>
              <span className={'status ' + STATUS_CLASS[o.status]}>{o.status}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// 「用户分析 / 订单管理 / 设置」占位内容
function PlaceholderPage({ title, desc }) {
  return (
    <section className="placeholder">
      <div className="placeholder-icon">◈</div>
      <h2>{title}</h2>
      <p>{desc}</p>
    </section>
  );
}

// 页脚
function Footer() {
  return <footer className="footer">数据更新于 2026-08-27 17:00</footer>;
}

// ----------------- 根组件 · 用 useState 管理切换与数据 -----------------
function Dashboard() {
  const [active, setActive] = React.useState('overview');
  const [data] = React.useState(buildDashboardData);

  const titleMap = { overview: '运营概览', users: '用户分析', orders: '订单管理', settings: '设置' };
  const descMap = {
    users: '用户增长、活跃与画像分析功能即将上线。',
    orders: '订单明细、售后与发货管理功能即将上线。',
    settings: '账号与系统基础设置功能即将上线。',
  };

  let content;
  if (active === 'overview') {
    content = (
      <React.Fragment>
        <StatCards stats={data.stats} />
        <section className="panel">
          <div className="panel-head">
            <h2>近 7 天访问量</h2>
            <span className="panel-hint">单位：次</span>
          </div>
          <LineChart data={data.trends} />
        </section>
        <section className="panel">
          <div className="panel-head">
            <h2>最近订单</h2>
          </div>
          <div className="table-wrap">
            <OrderTable orders={data.orders} />
          </div>
        </section>
      </React.Fragment>
    );
  } else {
    content = <PlaceholderPage title={titleMap[active]} desc={descMap[active]} />;
  }

  return (
    <div className="layout">
      <Sidebar active={active} onSelect={setActive} />
      <div className="main">
        <TopBar title={titleMap[active]} />
        <main className="content">{content}</main>
        <Footer />
      </div>
    </div>
  );
}

// 挂载到 #root
ReactDOM.createRoot(document.getElementById('root')).render(<Dashboard />);