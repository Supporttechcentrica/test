
import {
  LayoutDashboard, Users, UserPlus, BriefcaseBusiness,
  ChartNoAxesCombined, CalendarDays, MessageSquare,
  Settings, Search, Bell, Plus, ArrowUpRight,
  ArrowDownRight, MoreHorizontal, CircleHelp,
  Menu, X, CheckCircle2, Target
} from "lucide-react";
import { useState } from "react";
import "./App.css";

const navigation = [
  {
    title: "MAIN MENU", items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Leads", icon: UserPlus },
      { name: "Contacts", icon: Users },
      { name: "Deals", icon: BriefcaseBusiness },
      { name: "Pipeline", icon: ChartNoAxesCombined },
    ]
  },
  {
    title: "WORKSPACE", items: [
      { name: "Calendar", icon: CalendarDays },
      { name: "Messages", icon: MessageSquare },
      { name: "Reports", icon: ChartNoAxesCombined },
    ]
  }
];

const activities = [
  { name: "Rahul Sharma", action: "New lead added", time: "10 minutes ago", color: "blue" },
  { name: "Priya Mehta", action: "Deal moved to negotiation", time: "35 minutes ago", color: "purple" },
  { name: "Amit Verma", action: "Meeting scheduled", time: "1 hour ago", color: "orange" },
  { name: "Neha Gupta", action: "Proposal sent", time: "2 hours ago", color: "green" },
];

const deals = [
  { name: "Website Development", client: "ABC Technologies", amount: "₹1,25,000", status: "In Progress", color: "blue" },
  { name: "Digital Marketing", client: "Global Solutions", amount: "₹85,000", status: "Negotiation", color: "orange" },
  { name: "CRM Software", client: "Bright Enterprises", amount: "₹2,40,000", status: "Won", color: "green" },
  { name: "SEO Campaign", client: "NextGen Pvt. Ltd.", amount: "₹65,000", status: "In Progress", color: "blue" },
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-symbol">TC</div>
          <div>
            <h2>TechCentrica</h2>
            <span>CRM PLATFORM</span>
          </div>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}><X /></button>
        </div>

        {navigation.map(group => (
          <div className="nav-group" key={group.title}>
            <p className="nav-heading">{group.title}</p>
            {group.items.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => { setActive(item.name); setSidebarOpen(false); }}
                  className={`nav-item ${active === item.name ? "active" : ""}`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        ))}

        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={19} /> Settings</button>
          <button className="nav-item"><CircleHelp size={19} /> Help & Support</button>
          <div className="profile">
            <div className="avatar">AD</div>
            <div><strong>Admin User</strong><span>Administrator</span></div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <div className="search-box"><Search size={17} /><input placeholder="Search anything..." /></div>
            <button className="notification"><Bell size={19} /><i /></button>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">MONDAY, DECEMBER 14, 2026</p>
              <h1>{active === "Dashboard" ? "Good morning, Admin!" : active}</h1>
              <p className="subtitle">Here's what's happening with your business today.</p>
            </div>
            <button className="primary-btn"><Plus size={18} /> Add New Lead</button>
          </section>

          <section className="stats-grid">
            <Stat title="Total Leads" value="2,450" change="+12.8%" icon={<Users />} color="blue" />
            <Stat title="Active Deals" value="186" change="+8.2%" icon={<BriefcaseBusiness />} color="purple" />
            <Stat title="Total Revenue" value="₹18.6L" change="+15.4%" icon={<ChartNoAxesCombined />} color="orange" />
            <Stat title="Conversion Rate" value="24.8%" change="-2.1%" icon={<Target />} color="green" down />
          </section>

          <section className="content-grid">
            <div className="panel revenue-panel">
              <div className="panel-header">
                <div><h3>Revenue Overview</h3><p>Track your business performance</p></div>
                <select defaultValue="This Year"><option>This Year</option><option>This Month</option><option>This Week</option></select>
              </div>
              <div className="revenue-total">₹18,60,000 <span><ArrowUpRight size={15} /> 15.4%</span></div>
              <p className="muted">Total revenue this year</p>
              <div className="chart">
                {[45, 65, 52, 80, 60, 92, 70, 85, 58, 100, 76, 90].map((height, i) => (
                  <div className="chart-column" key={i}>
                    <div className="bar" style={{ height: `${height}%` }} />
                    <span>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel pipeline-panel">
              <div className="panel-header"><div><h3>Lead Pipeline</h3><p>Current lead distribution</p></div><MoreHorizontal /></div>
              <div className="pipeline-total">2,450 <span>Total leads</span></div>
              {[
                ["New Leads", 850, "#3978ed"],
                ["Contacted", 620, "#8064d8"],
                ["Qualified", 540, "#f1a044"],
                ["Converted", 440, "#23a77a"]
              ].map(([label, count, color]) => (
                <div className="pipeline-row" key={String(label)}>
                  <div className="pipeline-label"><span><i style={{ background: String(color) }} />{label}</span><strong>{count}</strong></div>
                  <div className="progress"><div style={{ width: `${Number(count) / 2450 * 100}%`, background: String(color) }} /></div>
                </div>
              ))}
            </div>
          </section>

          <section className="content-grid lower-grid">
            <div className="panel deals-panel">
              <div className="panel-header">
                <div><h3>Recent Deals</h3><p>Keep track of your latest opportunities</p></div>
                <button className="text-btn">View All <ArrowUpRight size={15} /></button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>DEAL NAME</th><th>CLIENT</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
                  <tbody>{deals.map(deal => (
                    <tr key={deal.name}>
                      <td><strong>{deal.name}</strong></td>
                      <td>{deal.client}</td>
                      <td className="amount">{deal.amount}</td>
                      <td><span className={`status ${deal.color}`}>{deal.status}</span></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>

            <div className="panel activity-panel">
              <div className="panel-header"><div><h3>Recent Activity</h3><p>Latest team updates</p></div><MoreHorizontal /></div>
              {activities.map((item, i) => (
                <div className="activity" key={item.name}>
                  <div className={`activity-avatar ${item.color}`}>{item.name.split(" ").map(n => n[0]).join("")}</div>
                  <div className="activity-info"><strong>{item.name}</strong><span>{item.action}</span><small>{item.time}</small></div>
                  {i === 0 && <CheckCircle2 className="activity-check" size={17} />}
                </div>
              ))}
            </div>
          </section>

          <footer>© 2026 TechCentrica CRM. All rights reserved. <span>Built for smarter business management.</span></footer>
        </div>
      </main>
    </div>
  );
}

function Stat({ title, value, change, icon, color, down = false }: {
  title: string; value: string; change: string; icon: React.ReactNode;
  color: string; down?: boolean
}) {
  return <div className="stat-card">
    <div className="stat-top"><span>{title}</span><div className={`stat-icon ${color}`}>{icon}</div></div>
    <div className="stat-value">{value}</div>
    <div className={`stat-change ${down ? "negative" : ""}`}>
      {down ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
      <strong>{change}</strong><span>vs last month</span>
    </div>
  </div>;
}

export default App;
