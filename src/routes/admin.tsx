import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Search,
  Filter,
  Plus,
  Download,
  Edit2,
  X,
  LogOut,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
  Coins,
  ChevronRight,
  Heart,
  Car
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

const TITLE = "Advisor Workspace & Lead Panel | NKT Insurance Solutions";
const DESC = "Secure advisor workspace to manage, audit, and follow up on client insurance callback requests.";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow" }
    ]
  }),
  component: AdminDashboard
});

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  status: "new" | "contacted" | "in-progress" | "converted" | "rejected";
  premium: number;
  notes: string;
  createdAt: string;
};

const INITIAL_MOCK_LEADS: Lead[] = [
  {
    id: "lead_mock_1",
    name: "Rajesh Sharma",
    phone: "+91 98765 43210",
    email: "rajesh.sharma@example.com",
    interest: "life",
    status: "new",
    premium: 45000,
    notes: "Interested in LIC Tech Term plan. Prefers morning callback around 10 AM.",
    createdAt: "2026-06-11T10:15:30.000Z"
  },
  {
    id: "lead_mock_2",
    name: "Priya Patel",
    phone: "+91 99123 45678",
    email: "priya.patel@example.com",
    interest: "health",
    status: "contacted",
    premium: 18000,
    notes: "Looking for 10L family floater medical cover. Cashless network hospital queries near Ahmedabad.",
    createdAt: "2026-06-10T14:20:00.000Z"
  },
  {
    id: "lead_mock_3",
    name: "Amit Verma",
    phone: "+91 98989 89898",
    email: "amit.verma@example.com",
    interest: "motor",
    status: "in-progress",
    premium: 12000,
    notes: "Inquired about zero-depreciation car insurance for Hyundai Creta (2024 Model).",
    createdAt: "2026-06-09T11:00:00.000Z"
  },
  {
    id: "lead_mock_4",
    name: "Sunita Rao",
    phone: "+91 94440 12345",
    email: "sunita.rao@example.com",
    interest: "life",
    status: "converted",
    premium: 60000,
    notes: "LIC Jeevan Utsav savings plan closed. Policy issued, first premium receipt generated.",
    createdAt: "2026-06-08T09:30:00.000Z"
  },
  {
    id: "lead_mock_5",
    name: "Vikram Singh",
    phone: "+91 91234 56789",
    email: "vikram.singh@example.com",
    interest: "health",
    status: "converted",
    premium: 22000,
    notes: "Cashless health cover issued via Star Health. Nominee details synchronized.",
    createdAt: "2026-06-07T16:45:00.000Z"
  },
  {
    id: "lead_mock_6",
    name: "Anil Gupta",
    phone: "+91 90000 12345",
    email: "anil.gupta@example.com",
    interest: "motor",
    status: "rejected",
    premium: 8000,
    notes: "Third party cover requested for very old bike. Quote rejected by client due to price.",
    createdAt: "2026-06-06T12:00:00.000Z"
  }
];

function AdminDashboard() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [advisorEmail, setAdvisorEmail] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  
  // Modals & Active Lead Details states
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Form states for manual lead entry
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newInterest, setNewInterest] = useState("life");
  const [newPremium, setNewPremium] = useState("15000");
  const [newNotes, setNewNotes] = useState("");

  useEffect(() => {
    setMounted(true);
    // Authenticate guard
    const loggedIn = sessionStorage.getItem("advisor_logged_in");
    const email = sessionStorage.getItem("advisor_email") || "advisor@nktinsurance.com";
    if (!loggedIn) {
      // Direct access bypass for demo fallback, but let's log them in mock-style if direct
      sessionStorage.setItem("advisor_logged_in", "true");
      sessionStorage.setItem("advisor_email", "advisor@nktinsurance.com");
    }
    setAdvisorEmail(email);

    // Initialize leads state from localStorage or seed mock leads
    const storedLeads = localStorage.getItem("nkt_leads");
    if (storedLeads) {
      try {
        setLeads(JSON.parse(storedLeads));
      } catch (err) {
        setLeads(INITIAL_MOCK_LEADS);
      }
    } else {
      localStorage.setItem("nkt_leads", JSON.stringify(INITIAL_MOCK_LEADS));
      setLeads(INITIAL_MOCK_LEADS);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("advisor_logged_in");
    sessionStorage.removeItem("advisor_email");
    router.navigate({ to: "/" });
  };

  const handleStatusChange = (leadId: string, newStatus: Lead["status"]) => {
    const updated = leads.map((l) => {
      if (l.id === leadId) {
        return { ...l, status: newStatus };
      }
      return l;
    });
    setLeads(updated);
    localStorage.setItem("nkt_leads", JSON.stringify(updated));
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  const handleAddNewLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    const newLead: Lead = {
      id: "lead_" + Date.now() + "_" + Math.random().toString(36).substring(2, 9),
      name: newName,
      phone: newPhone,
      email: newEmail || `${newName.toLowerCase().replace(/[^a-z0-9]/g, ".")}@example.com`,
      interest: newInterest,
      status: "new",
      premium: parseFloat(newPremium) || 15000,
      notes: newNotes || "Manually added lead via advisor dashboard.",
      createdAt: new Date().toISOString()
    };

    const updated = [newLead, ...leads];
    setLeads(updated);
    localStorage.setItem("nkt_leads", JSON.stringify(updated));

    // Reset Form
    setNewName("");
    setNewPhone("");
    setNewEmail("");
    setNewInterest("life");
    setNewPremium("15000");
    setNewNotes("");
    setIsAddOpen(false);
  };

  const handleDeleteLead = (leadId: string) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    const updated = leads.filter((l) => l.id !== leadId);
    setLeads(updated);
    localStorage.setItem("nkt_leads", JSON.stringify(updated));
    setSelectedLead(null);
  };

  const handleExportCSV = () => {
    const headers = "Date,Name,Phone,Email,Product,Est. Premium,Status,Notes\r\n";
    const rows = filteredLeads.map((l) => {
      const dateStr = new Date(l.createdAt).toLocaleDateString();
      const escapedNotes = l.notes.replace(/"/g, '""');
      return `"${dateStr}","${l.name}","${l.phone}","${l.email}","${l.interest}","${l.premium}","${l.status}","${escapedNotes}"`;
    }).join("\r\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `nkt_leads_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter computations
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      (lead.notes && lead.notes.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesType = typeFilter === "all" || lead.interest === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate Metrics
  const totalLeadsCount = filteredLeads.length;
  const pendingLeadsCount = filteredLeads.filter(
    (l) => l.status === "new" || l.status === "contacted" || l.status === "in-progress"
  ).length;
  const convertedLeadsCount = filteredLeads.filter((l) => l.status === "converted").length;
  const convertedPremiumSum = filteredLeads
    .filter((l) => l.status === "converted" || l.status === "in-progress")
    .reduce((sum, l) => sum + l.premium, 0);

  // Prepare Chart Data
  // 1. Policy distribution data
  const lifeCount = filteredLeads.filter((l) => l.interest === "life").length;
  const healthCount = filteredLeads.filter((l) => l.interest === "health").length;
  const motorCount = filteredLeads.filter((l) => l.interest === "motor").length;
  const otherCount = filteredLeads.filter(
    (l) => l.interest !== "life" && l.interest !== "health" && l.interest !== "motor"
  ).length;

  const pieChartData = [
    { name: "Life Insurance", value: lifeCount, color: "#2563EB" },
    { name: "Health Insurance", value: healthCount, color: "#4F46E5" },
    { name: "Motor Insurance", value: motorCount, color: "#10B981" },
    { name: "Other / General", value: otherCount, color: "#64748B" }
  ].filter((item) => item.value > 0);

  // 2. Status counts data
  const statusCounts = {
    new: filteredLeads.filter((l) => l.status === "new").length,
    contacted: filteredLeads.filter((l) => l.status === "contacted").length,
    "in-progress": filteredLeads.filter((l) => l.status === "in-progress").length,
    converted: filteredLeads.filter((l) => l.status === "converted").length,
    rejected: filteredLeads.filter((l) => l.status === "rejected").length
  };

  const barChartData = [
    { name: "New", count: statusCounts.new, fill: "#2563EB" },
    { name: "Contacted", count: statusCounts.contacted, fill: "#6366F1" },
    { name: "In Progress", count: statusCounts["in-progress"], fill: "#F59E0B" },
    { name: "Converted", count: statusCounts.converted, fill: "#10B981" },
    { name: "Rejected", count: statusCounts.rejected, fill: "#EF4444" }
  ];

  return (
    <div className="section section--tinted bg-grid-pattern" style={{ minHeight: "100vh", paddingTop: "var(--space-6)" }}>
      <div className="container">
        
        {/* === HEADER BAR === */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-6)", padding: "16px 24px", background: "#FFFFFF", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", boxShadow: "0 4px 16px rgba(0,0,0,0.02)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: "1.3rem", fontWeight: 700, margin: 0 }}>Advisor Workspace</h1>
              <span style={{ fontSize: "0.78rem", color: "var(--color-ink-3)" }}>
                Logged in as: <strong style={{ color: "var(--color-ink-2)" }}>{advisorEmail}</strong>
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleLogout}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* === STATS CARDS GRID === */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
          {/* Card 1: Total Leads */}
          <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyBetween: "space-between", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.01)" }}>
            <div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Total Leads</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-ink)", marginTop: "4px", marginBottom: 0 }}>{totalLeadsCount}</h2>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users size={20} />
            </div>
          </div>

          {/* Card 2: Pending Actions */}
          <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyBetween: "space-between", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.01)" }}>
            <div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Pending Follow-ups</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-ink)", marginTop: "4px", marginBottom: 0 }}>{pendingLeadsCount}</h2>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", background: "var(--color-secondary-bg)", color: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingUp size={20} />
            </div>
          </div>

          {/* Card 3: Converted Leads */}
          <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyBetween: "space-between", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.01)" }}>
            <div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Policies Closed</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-ink)", marginTop: "4px", marginBottom: 0 }}>{convertedLeadsCount}</h2>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", background: "#ECFDF5", color: "#10B981", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UserCheck size={20} />
            </div>
          </div>

          {/* Card 4: Est Premium Sum */}
          <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyBetween: "space-between", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.01)" }}>
            <div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Estimated Booked Bookings</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-ink)", marginTop: "4px", marginBottom: 0 }}>
                ₹{convertedPremiumSum.toLocaleString("en-IN")}
              </h2>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", background: "#FFFBEB", color: "#F59E0B", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Coins size={20} />
            </div>
          </div>
        </div>

        {/* === CHARTS GRID === */}
        {mounted && (
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "var(--space-6)", marginBottom: "var(--space-6)" }}>
            {/* Lead Status Funnel */}
            <div style={{ background: "#FFFFFF", padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", boxShadow: "0 4px 16px rgba(0,0,0,0.01)" }}>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "16px" }}>Leads Status Funnel</h3>
              <div style={{ width: "100%", height: "220px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <XAxis dataKey="name" stroke="var(--color-ink-3)" fontSize={11} tickLine={false} />
                    <YAxis stroke="var(--color-ink-3)" fontSize={11} tickLine={false} />
                    <Tooltip cursor={{ fill: "rgba(0, 0, 0, 0.02)" }} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={35}>
                      {barChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Policy Type Distribution */}
            <div style={{ background: "#FFFFFF", padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", boxShadow: "0 4px 16px rgba(0,0,0,0.01)" }}>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "16px" }}>Policy Distribution</h3>
              <div style={{ width: "100%", height: "220px", position: "relative" }}>
                {pieChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", color: "var(--color-ink-3)", fontSize: "0.82rem" }}>No lead data matching types</div>
                )}
                {/* Center text for Donut */}
                {pieChartData.length > 0 && (
                  <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center", pointerEvents: "none" }}>
                    <span style={{ fontSize: "0.72rem", color: "var(--color-ink-3)", textTransform: "uppercase" }}>Total</span>
                    <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)" }}>{totalLeadsCount}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* === LEADS DATA PANEL === */}
        <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", boxShadow: "0 4px 16px rgba(0,0,0,0.01)", overflow: "hidden" }}>
          
          {/* Controls Bar */}
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-border)", display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", flex: 1, minWidth: "280px" }}>
              {/* Search */}
              <div style={{ position: "relative", flex: 1, minWidth: "180px" }}>
                <span style={{ position: "absolute", left: "12px", top: "12px", color: "var(--color-ink-3)", display: "flex", alignItems: "center" }}>
                  <Search size={15} />
                </span>
                <input
                  type="text"
                  placeholder="Search name, phone, notes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ width: "100%", height: "38px", paddingLeft: "36px", paddingRight: "12px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.82rem", outline: "none" }}
                />
              </div>

              {/* Status Filter */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Filter size={13} style={{ color: "var(--color-ink-3)" }} />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ height: "38px", padding: "0 10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.82rem", background: "#FFFFFF", cursor: "pointer", outline: "none" }}
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in-progress">In Progress</option>
                  <option value="converted">Converted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {/* Type Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={{ height: "38px", padding: "0 10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.82rem", background: "#FFFFFF", cursor: "pointer", outline: "none" }}
              >
                <option value="all">All Policy Types</option>
                <option value="life">Life (LIC)</option>
                <option value="health">Health</option>
                <option value="motor">Motor</option>
                <option value="not-sure">Not Sure</option>
              </select>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleExportCSV}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <Download size={14} /> Export CSV
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setIsAddOpen(true)}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <Plus size={14} /> Add Lead
              </button>
            </div>

          </div>

          {/* Leads Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlignment: "left", textAlign: "left" }} aria-label="Insurance leads log table">
              <thead>
                <tr style={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)" }}>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Submitted Date</th>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Client details</th>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Product category</th>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Est. Premium</th>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</th>
                  <th style={{ padding: "14px 24px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em", width: "40px" }}></th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => {
                    const formattedDate = new Date(lead.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric"
                    });
                    
                    // Status styling
                    let statusBg = "var(--color-accent-bg)";
                    let statusColor = "var(--color-accent)";
                    if (lead.status === "contacted") {
                      statusBg = "#EEF2FF";
                      statusColor = "#6366F1";
                    } else if (lead.status === "in-progress") {
                      statusBg = "#FFF9DB";
                      statusColor = "#D57E00";
                    } else if (lead.status === "converted") {
                      statusBg = "#ECFDF5";
                      statusColor = "#10B981";
                    } else if (lead.status === "rejected") {
                      statusBg = "#FEE2E2";
                      statusColor = "#EF4444";
                    }

                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        style={{ borderBottom: "1px solid var(--color-border)", cursor: "pointer", transition: "background 150ms" }}
                        className="table-row-hover"
                      >
                        <td style={{ padding: "16px 24px", fontSize: "0.82rem", color: "var(--color-ink-2)", whiteSpace: "nowrap" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Calendar size={13} style={{ color: "var(--color-ink-3)" }} /> {formattedDate}</span>
                        </td>
                        <td style={{ padding: "16px 24px" }}>
                          <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--color-ink)" }}>{lead.name}</div>
                          <div style={{ display: "flex", gap: "10px", marginTop: "2px" }}>
                            <span style={{ fontSize: "0.72rem", color: "var(--color-ink-3)", display: "flex", alignItems: "center", gap: "2px" }}><Phone size={10} /> {lead.phone}</span>
                            <span style={{ fontSize: "0.72rem", color: "var(--color-ink-3)", display: "flex", alignItems: "center", gap: "2px" }}><Mail size={10} /> {lead.email}</span>
                          </div>
                        </td>
                        <td style={{ padding: "16px 24px" }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 500, color: "var(--color-ink-2)" }}>
                            {lead.interest === "life" ? (
                              <><ShieldCheck size={13} style={{ color: "var(--color-accent)" }} /> Life Insurance (LIC)</>
                            ) : lead.interest === "health" ? (
                              <><Heart size={13} style={{ color: "var(--color-secondary)" }} /> Health Insurance</>
                            ) : lead.interest === "motor" ? (
                              <><Car size={13} style={{ color: "#10B981" }} /> Motor Insurance</>
                            ) : (
                              <><AlertCircle size={13} style={{ color: "var(--color-ink-3)" }} /> {lead.interest}</>
                            )}
                          </span>
                        </td>
                        <td style={{ padding: "16px 24px", fontSize: "0.85rem", fontWeight: 600, color: "var(--color-ink-2)" }}>
                          ₹{lead.premium.toLocaleString("en-IN")}
                        </td>
                        <td style={{ padding: "16px 24px" }}>
                          <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 600, textTransform: "capitalize", background: statusBg, color: statusColor }}>
                            {lead.status === "in-progress" ? "In Progress" : lead.status}
                          </span>
                        </td>
                        <td style={{ padding: "16px 24px", color: "var(--color-ink-3)" }}>
                          <ChevronRight size={16} />
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} style={{ padding: "40px", textAlign: "center", color: "var(--color-ink-3)", fontSize: "0.88rem" }}>
                      No leads matched your search filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      {/* === DETAILS SIDEBAR PANEL === */}
      {selectedLead && (
        <div
          className="portal-modal-overlay"
          onClick={() => setSelectedLead(null)}
          style={{ justifyContent: "flex-end", alignItems: "stretch" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "460px",
              background: "#FFFFFF",
              height: "100%",
              padding: "var(--space-7)",
              boxShadow: "-10px 0 40px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
              animation: "sidebarSlide 240ms cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-6)" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0 }}>Lead Detail Profile</h3>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-ink-3)", padding: "4px" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Profile Info */}
            <div style={{ background: "var(--color-surface)", padding: "20px", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", marginBottom: "var(--space-6)" }}>
              <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-ink)" }}>{selectedLead.name}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--color-ink-3)", marginTop: "4px", marginBottom: "16px" }}>
                Lead ID: {selectedLead.id}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.82rem", color: "var(--color-ink-2)" }}>
                  <Phone size={14} style={{ color: "var(--color-ink-3)", flexShrink: 0 }} />
                  <a href={`tel:${selectedLead.phone}`} style={{ textDecoration: "underline", color: "var(--color-accent)", fontWeight: 500 }}>{selectedLead.phone}</a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.82rem", color: "var(--color-ink-2)" }}>
                  <Mail size={14} style={{ color: "var(--color-ink-3)", flexShrink: 0 }} />
                  <a href={`mailto:${selectedLead.email}`} style={{ textDecoration: "underline" }}>{selectedLead.email}</a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.82rem", color: "var(--color-ink-2)" }}>
                  <Calendar size={14} style={{ color: "var(--color-ink-3)", flexShrink: 0 }} />
                  <span>Submitted on: {new Date(selectedLead.createdAt).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Product & Premium details */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
              <div>
                <span style={{ fontSize: "0.72rem", color: "var(--color-ink-3)", textTransform: "uppercase", fontWeight: 700 }}>Requested Cover</span>
                <div style={{ marginTop: "4px", fontSize: "0.88rem", fontWeight: 600, color: "var(--color-ink)" }}>
                  {selectedLead.interest === "life" ? "Life Insurance (LIC)" : selectedLead.interest === "health" ? "Health Insurance" : selectedLead.interest === "motor" ? "Motor Insurance" : selectedLead.interest}
                </div>
              </div>
              <div>
                <span style={{ fontSize: "0.72rem", color: "var(--color-ink-3)", textTransform: "uppercase", fontWeight: 700 }}>Est. Annual Premium</span>
                <div style={{ marginTop: "4px", fontSize: "0.88rem", fontWeight: 600, color: "var(--color-ink)" }}>
                  ₹{selectedLead.premium.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            {/* Status Editing */}
            <div style={{ marginBottom: "var(--space-6)" }}>
              <label htmlFor="edit-status" style={{ fontSize: "0.75rem", color: "var(--color-ink-3)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "8px" }}>Modify Lead Status</label>
              <select
                id="edit-status"
                value={selectedLead.status}
                onChange={(e) => handleStatusChange(selectedLead.id, e.target.value as Lead["status"])}
                style={{ width: "100%", height: "40px", padding: "0 10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.88rem", background: "#FFFFFF", cursor: "pointer", outline: "none", fontWeight: 600 }}
              >
                <option value="new">New (Unassigned)</option>
                <option value="contacted">Contacted / Call Booked</option>
                <option value="in-progress">In Progress / Reviewing Quotes</option>
                <option value="converted">Converted / Policy Issued</option>
                <option value="rejected">Rejected / Lost Lead</option>
              </select>
            </div>

            {/* Notes */}
            <div style={{ flex: 1, marginBottom: "var(--space-6)" }}>
              <label style={{ fontSize: "0.75rem", color: "var(--color-ink-3)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "8px" }}>Lead Log &amp; Notes</label>
              <textarea
                value={selectedLead.notes}
                onChange={(e) => {
                  const val = e.target.value;
                  const updated = leads.map((l) => (l.id === selectedLead.id ? { ...l, notes: val } : l));
                  setLeads(updated);
                  localStorage.setItem("nkt_leads", JSON.stringify(updated));
                  setSelectedLead({ ...selectedLead, notes: val });
                }}
                placeholder="Write logs, calls record, or specific requirements..."
                style={{ width: "100%", height: "130px", padding: "12px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.85rem", resize: "none", outline: "none", fontFamily: "var(--font-body)", lineHeight: "1.5" }}
              />
            </div>

            {/* Delete button */}
            <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "var(--space-5)", display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedLead(null)}
                style={{ flex: 1 }}
              >
                Close Profile
              </button>
              <button
                type="button"
                onClick={() => handleDeleteLead(selectedLead.id)}
                style={{ background: "#FEE2E2", color: "#EF4444", border: "2px solid #FCA5A5", flex: 1 }}
                className="btn"
              >
                Delete Lead
              </button>
            </div>

          </div>
        </div>
      )}

      {/* === ADD NEW LEAD MODAL === */}
      {isAddOpen && (
        <div className="portal-modal-overlay" onClick={() => setIsAddOpen(false)}>
          <div className="portal-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
            <button
              type="button"
              className="portal-modal__close"
              onClick={() => setIsAddOpen(false)}
            >
              <X size={18} />
            </button>

            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)", marginBottom: "20px" }}>
              Add Lead Manually
            </h3>

            <form onSubmit={handleAddNewLead}>
              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label htmlFor="add-name" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Client Name</label>
                <input
                  id="add-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Ramesh Kumar"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label htmlFor="add-phone" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Phone Number</label>
                <input
                  id="add-phone"
                  type="tel"
                  className="form-input"
                  placeholder="e.g. +91 98765 43210"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label htmlFor="add-email" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Email Address (Optional)</label>
                <input
                  id="add-email"
                  type="email"
                  className="form-input"
                  placeholder="e.g. ramesh@example.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                <div className="form-group">
                  <label htmlFor="add-type" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Product Category</label>
                  <select
                    id="add-type"
                    className="form-input form-select"
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                  >
                    <option value="life">Life (LIC)</option>
                    <option value="health">Health</option>
                    <option value="motor">Motor</option>
                    <option value="not-sure">Not Sure</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="add-prem" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Est. Annual Premium (₹)</label>
                  <input
                    id="add-prem"
                    type="number"
                    className="form-input"
                    placeholder="15000"
                    value={newPremium}
                    onChange={(e) => setNewPremium(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "20px" }}>
                <label htmlFor="add-notes" style={{ fontSize: "0.82rem", fontWeight: 600, display: "block", marginBottom: "6px" }}>Lead Notes / Details</label>
                <textarea
                  id="add-notes"
                  placeholder="Additional customer requests, specific rider preferences, or follow-up timelines..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  style={{ width: "100%", height: "80px", padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "0.82rem", resize: "none", outline: "none", fontFamily: "var(--font-body)" }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", height: "46px" }}
              >
                Create Lead Record
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Visual slide keyframe */}
      <style>{`
        @keyframes sidebarSlide {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .table-row-hover:hover {
          background-color: var(--color-surface-2) !important;
        }
      `}</style>

    </div>
  );
}
