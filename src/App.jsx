import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  LayoutDashboard,
  PlusCircle,
  FileText,
  LogOut,
  Search,
  Filter,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  X,
  Menu,
  ChevronRight,
  Zap,
  Droplets,
  Laptop,
  HelpCircle,
  RotateCcw,
  Calendar,
  Flag,
  MessageSquare,
  Building2,
  ArrowUpRight,
  Inbox
} from 'lucide-react';

// ============================================================================
// INITIAL DEMO DATA & CONSTANTS
// ============================================================================
const STORAGE_KEYS = {
  COMPLAINTS: 'campuscare_complaints_v1',
  USER: 'campuscare_user_v1'
};

const DEMO_ACCOUNTS = {
  student: {
    id: 'STU-2026-01',
    name: 'Aarav Sharma',
    email: 'student@campus.edu',
    password: 'password123',
    role: 'student',
    department: 'Computer Science & Engineering'
  },
  admin: {
    id: 'ADM-2026-01',
    name: 'Dr. Sarah Jenkins',
    email: 'admin@campus.edu',
    password: 'password123',
    role: 'admin',
    department: 'Facilities & IT Operations'
  }
};

const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-1001',
    title: 'Wi-Fi Connectivity Drops in Block B Library',
    category: 'IT',
    description:
      'The campus Wi-Fi router on the 2nd floor of Block B Library disconnects every 15 minutes, disrupting online research and exam preparation.',
    priority: 'High',
    status: 'In Progress',
    date: '2026-12-02',
    studentId: 'STU-2026-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@campus.edu',
    adminRemark: 'Network engineering team dispatched to inspect Access Point #B2-04.'
  },
  {
    id: 'CMP-1002',
    title: 'Flickering Tube Lights in Lecture Hall 4',
    category: 'Electricity',
    description:
      'Two main overhead LED panels near the whiteboard are flickering continuously during afternoon lectures, causing eye strain.',
    priority: 'Medium',
    status: 'Resolved',
    date: '2026-11-28',
    studentId: 'STU-2026-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@campus.edu',
    adminRemark: 'Faulty ballast and LED drivers replaced on Nov 30.'
  },
  {
    id: 'CMP-1003',
    title: 'Water Cooler Leakage Near Cafeteria Corridor',
    category: 'Water',
    description:
      'The drinking water dispenser outside the main cafeteria is leaking water onto the tiled floor, creating a slipping hazard.',
    priority: 'High',
    status: 'Pending',
    date: '2026-12-05',
    studentId: 'STU-2026-01',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@campus.edu',
    adminRemark: ''
  },
  {
    id: 'CMP-1004',
    title: 'Broken Locker Door in Sports Complex',
    category: 'Other',
    description:
      'Locker #42 in the men’s changing room has a jammed latch that prevents students from securing their gym bags.',
    priority: 'Low',
    status: 'Pending',
    date: '2026-12-04',
    studentId: 'STU-2026-02',
    studentName: 'Zoya Khan',
    studentEmail: 'zoya.k@campus.edu',
    adminRemark: ''
  },
  {
    id: 'CMP-1005',
    title: 'Projector HDMI Port Damaged in Lab 3',
    category: 'IT',
    description:
      'The wall-mounted HDMI input box in Computer Lab 3 has bent pins and fails to transmit display output to the ceiling projector.',
    priority: 'High',
    status: 'In Progress',
    date: '2026-12-03',
    studentId: 'STU-2026-03',
    studentName: 'Rohan Verma',
    studentEmail: 'rohan.v@campus.edu',
    adminRemark: 'Replacement HDMI wall plate ordered; temporary VGA adapter provided.'
  }
];

const CATEGORIES = ['IT', 'Electricity', 'Water', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'In Progress', 'Resolved'];

// ============================================================================
// HELPER BADGE & ICON COMPONENTS
// ============================================================================
const CategoryBadge = ({ category }) => {
  const styles = {
    IT: {
      bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: <Laptop className="w-3.5 h-3.5" />
    },
    Electricity: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: <Zap className="w-3.5 h-3.5" />
    },
    Water: {
      bg: 'bg-sky-50 text-sky-700 border-sky-200',
      icon: <Droplets className="w-3.5 h-3.5" />
    },
    Other: {
      bg: 'bg-slate-100 text-slate-700 border-slate-200',
      icon: <HelpCircle className="w-3.5 h-3.5" />
    }
  };
  const current = styles[category] || styles.Other;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${current.bg}`}
    >
      {current.icon}
      {category}
    </span>
  );
};

const PriorityBadge = ({ priority }) => {
  const styles = {
    Low: 'bg-slate-100 text-slate-700 border-slate-200',
    Medium: 'bg-orange-50 text-orange-700 border-orange-200',
    High: 'bg-rose-50 text-rose-700 border-rose-200 font-semibold'
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs border ${
        styles[priority] || styles.Low
      }`}
    >
      <Flag className="w-3 h-3" />
      {priority}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    Pending: {
      classes: 'bg-yellow-50 text-yellow-800 border-yellow-300',
      dot: 'bg-yellow-500'
    },
    'In Progress': {
      classes: 'bg-blue-50 text-blue-800 border-blue-300',
      dot: 'bg-blue-500'
    },
    Resolved: {
      classes: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      dot: 'bg-emerald-500'
    }
  };
  const current = styles[status] || styles.Pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${current.classes}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`} />
      {status}
    </span>
  );
};

// ============================================================================
// TOAST NOTIFICATION COMPONENT
// ============================================================================
const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-lg border backdrop-blur-sm transition-all duration-300 animate-slide-up ${
            toast.type === 'success'
              ? 'bg-white/95 border-emerald-200 text-slate-800'
              : 'bg-white/95 border-rose-200 text-slate-800'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1 text-sm">
            <p className="font-semibold text-slate-900">{toast.title}</p>
            {toast.message && <p className="text-slate-600 mt-0.5 text-xs">{toast.message}</p>}
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-0.5"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// MODAL COMPONENTS (VIEW DETAILS & DELETE CONFIRMATION)
// ============================================================================
const ComplaintDetailModal = ({ complaint, onClose, isAdmin, onUpdateStatus }) => {
  const [remark, setRemark] = useState(complaint?.adminRemark || '');
  const [status, setStatus] = useState(complaint?.status || 'Pending');

  if (!complaint) return null;

  const handleSaveAdminChanges = (e) => {
    e.preventDefault();
    onUpdateStatus(complaint.id, status, remark);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 bg-indigo-600 text-white text-xs font-mono font-bold rounded-md">
              {complaint.id}
            </span>
            <StatusBadge status={complaint.status} />
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-snug">{complaint.title}</h3>
            <div className="flex flex-wrap items-center gap-3 mt-2.5">
              <CategoryBadge category={complaint.category} />
              <PriorityBadge priority={complaint.priority} />
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                Submitted on {complaint.date}
              </span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Issue Description
            </p>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {complaint.description}
            </p>
          </div>

          {/* Student Info */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                {complaint.studentName.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{complaint.studentName}</p>
                <p className="text-xs text-slate-500">{complaint.studentEmail}</p>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">{complaint.studentId}</span>
          </div>

          {/* Admin Section or Read-only Remark */}
          {isAdmin ? (
            <form onSubmit={handleSaveAdminChanges} className="pt-2 border-t border-slate-200 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Update Complaint Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Admin Resolution Remark (Visible to Student)
                </label>
                <textarea
                  rows={2}
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="Add an official status update or resolution note..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="rounded-xl p-4 border border-indigo-100 bg-indigo-50/50">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-800 mb-1">
                <MessageSquare className="w-3.5 h-3.5" />
                Administration Response
              </div>
              <p className="text-sm text-slate-700">
                {complaint.adminRemark
                  ? complaint.adminRemark
                  : 'No remarks added by the administration yet. Your complaint is in the queue.'}
              </p>
            </div>
          )}
        </div>

        {!isAdmin && (
          <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const DeleteConfirmModal = ({ complaint, onCancel, onConfirm }) => {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 animate-fade-in">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <Trash2 className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Delete Complaint?</h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          Are you sure you want to permanently delete complaint{' '}
          <span className="font-mono font-semibold text-slate-900">{complaint.id}</span> (
          <span className="italic">"{complaint.title}"</span>)? This action cannot be undone.
        </p>

        <div className="flex items-center justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(complaint.id)}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-colors"
          >
            Yes, Delete Complaint
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 1. LOGIN PAGE COMPONENT
// ============================================================================
const LoginPage = ({ onLogin, addToast }) => {
  const [selectedRole, setSelectedRole] = useState('student');
  const [email, setEmail] = useState(DEMO_ACCOUNTS.student.email);
  const [password, setPassword] = useState(DEMO_ACCOUNTS.student.password);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Switch prefilled credentials smoothly when switching Student/Admin role tabs
  const handleRoleSwitch = (role) => {
    setSelectedRole(role);
    setEmail(DEMO_ACCOUNTS[role].email);
    setPassword(DEMO_ACCOUNTS[role].password);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      addToast('error', 'Validation Failed', 'Please fix the highlighted fields before logging in.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const trimmedEmail = email.trim().toLowerCase();

      // Match demo accounts or allow any valid custom email in selected role
      if (selectedRole === 'admin') {
        const userObj =
          trimmedEmail === DEMO_ACCOUNTS.admin.email
            ? DEMO_ACCOUNTS.admin
            : {
                id: 'ADM-CUSTOM',
                name: trimmedEmail.split('@')[0].replace('.', ' '),
                email: trimmedEmail,
                role: 'admin',
                department: 'Campus Administration'
              };
        onLogin(userObj);
      } else {
        const userObj =
          trimmedEmail === DEMO_ACCOUNTS.student.email
            ? DEMO_ACCOUNTS.student
            : {
                id: 'STU-2026-99',
                name: trimmedEmail.split('@')[0].replace('.', ' '),
                email: trimmedEmail,
                role: 'student',
                department: 'Undergraduate Studies'
              };
        onLogin(userObj);
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col justify-center items-center p-4 sm:p-6">
      {/* Brand Header */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 mb-3">
          <Building2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          CampusCare Portal
        </h1>
        <p className="text-indigo-200/80 text-sm mt-1">
          Smart Campus Complaint & Issue Resolution System
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200/20 overflow-hidden">
        {/* Role Switcher Tabs */}
        <div className="grid grid-cols-2 bg-slate-100 p-1.5 m-6 mb-0 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => handleRoleSwitch('student')}
            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl transition-all ${
              selectedRole === 'student'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            Student Login
          </button>
          <button
            type="button"
            onClick={() => handleRoleSwitch('admin')}
            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl transition-all ${
              selectedRole === 'admin'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Login
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {selectedRole === 'student' ? 'Student Sign In' : 'Administrator Sign In'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {selectedRole === 'student'
                ? 'Submit facility issues and track live resolution updates.'
                : 'Manage campus-wide tickets, update statuses, and resolve issues.'}
            </p>
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                placeholder="name@campus.edu"
                className={`w-full pl-4 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500'
                    : 'border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-indigo-500'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Field with Show/Hide Toggle */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                Password
              </label>
              <span className="text-[11px] font-medium text-indigo-600">Demo pre-filled</span>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                placeholder="Enter your password"
                className={`w-full pl-4 pr-11 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 ${
                  errors.password
                    ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500'
                    : 'border-slate-300 bg-slate-50/50 focus:bg-white focus:ring-indigo-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Sign In as {selectedRole === 'student' ? 'Student' : 'Admin'}
              </>
            )}
          </button>

          {/* Quick Demo Switch Hint */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Quick Demo Access:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  handleRoleSwitch('student');
                  onLogin(DEMO_ACCOUNTS.student);
                }}
                className="font-semibold text-indigo-600 hover:underline"
              >
                Instant Student
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => {
                  handleRoleSwitch('admin');
                  onLogin(DEMO_ACCOUNTS.admin);
                }}
                className="font-semibold text-indigo-600 hover:underline"
              >
                Instant Admin
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// ============================================================================
// STAT SUMMARY CARDS COMPONENT (SHARED BY STUDENT & ADMIN)
// ============================================================================
const StatCards = ({ complaints }) => {
  const stats = useMemo(() => {
    return {
      total: complaints.length,
      pending: complaints.filter((c) => c.status === 'Pending').length,
      inProgress: complaints.filter((c) => c.status === 'In Progress').length,
      resolved: complaints.filter((c) => c.status === 'Resolved').length
    };
  }, [complaints]);

  const cards = [
    {
      label: 'Total Complaints',
      value: stats.total,
      icon: <FileText className="w-5 h-5 text-indigo-600" />,
      bg: 'bg-indigo-50',
      border: 'border-indigo-100'
    },
    {
      label: 'Pending Complaints',
      value: stats.pending,
      icon: <Clock className="w-5 h-5 text-yellow-600" />,
      bg: 'bg-yellow-50',
      border: 'border-yellow-100'
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: <Loader2 className="w-5 h-5 text-blue-600" />,
      bg: 'bg-blue-50',
      border: 'border-blue-100'
    },
    {
      label: 'Resolved Complaints',
      value: stats.resolved,
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {card.label}
            </p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1.5">{card.value}</p>
          </div>
          <div className={`w-12 h-12 rounded-2xl ${card.bg} border ${card.border} flex items-center justify-center`}>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// EMPTY STATE COMPONENT
// ============================================================================
const EmptyState = ({ title, description, actionLabel, onAction }) => (
  <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 sm:p-14 text-center flex flex-col items-center justify-center">
    <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
      <Inbox className="w-8 h-8" />
    </div>
    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
    <p className="text-sm text-slate-500 max-w-md mt-1.5 leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
      >
        <PlusCircle className="w-4 h-4" />
        {actionLabel}
      </button>
    )}
  </div>
);

// ============================================================================
// 2. STUDENT DASHBOARD OVERVIEW VIEW
// ============================================================================
const StudentDashboardView = ({ user, complaints, onNavigate, onSelectComplaint }) => {
  const recentComplaints = complaints.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 sm:p-7 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-xs mb-2">
            Student Portal • {user.department}
          </span>
          <h2 className="text-2xl font-bold">Welcome back, {user.name}!</h2>
          <p className="text-indigo-100 text-sm mt-1">
            Track your submitted campus complaints or raise a new maintenance request.
          </p>
        </div>
        <button
          onClick={() => onNavigate('submit')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-semibold text-sm shadow-sm transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          New Complaint
        </button>
      </div>

      {/* Stat Cards */}
      <StatCards complaints={complaints} />

      {/* Recent Complaints Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Complaints</h3>
            <p className="text-xs text-slate-500">Your latest submitted tickets and live status</p>
          </div>
          {complaints.length > 0 && (
            <button
              onClick={() => onNavigate('my-complaints')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              View All ({complaints.length})
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {recentComplaints.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No Complaints Submitted Yet"
              description="You haven't reported any issues yet. Click below to submit your first campus complaint."
              actionLabel="Submit First Complaint"
              onAction={() => onNavigate('submit')}
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentComplaints.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:px-6 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {item.id}
                    </span>
                    <CategoryBadge category={item.category} />
                    <span className="text-xs text-slate-400">{item.date}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <StatusBadge status={item.status} />
                  <button
                    onClick={() => onSelectComplaint(item)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. SUBMIT COMPLAINT VIEW (STUDENT)
// ============================================================================
const SubmitComplaintView = ({ onAddComplaint, addToast }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('IT');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Complaint title is required.';
    } else if (title.trim().length < 5) {
      nextErrors.title = 'Please provide a more descriptive title (at least 5 characters).';
    }

    if (!description.trim()) {
      nextErrors.description = 'Detailed description is required.';
    } else if (description.trim().length < 15) {
      nextErrors.description = 'Please provide at least 15 characters describing the issue.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('error', 'Incomplete Form', 'Please fill out all required fields properly.');
      return;
    }

    onAddComplaint({
      title: title.trim(),
      category,
      description: description.trim(),
      priority
    });

    // Reset fields
    setTitle('');
    setCategory('IT');
    setDescription('');
    setPriority('Medium');
    setErrors({});
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">Submit a New Complaint</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in the details below. A unique tracking ID will be generated immediately.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
          {/* Complaint Title */}
          <div>
            <label htmlFor="cmp-title" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Complaint Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="cmp-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              placeholder="e.g., AC Not Cooling in Seminar Room 2"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500'
                  : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Category & Priority Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cmp-category"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Category
              </label>
              <select
                id="cmp-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Priority Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PRIORITIES.map((level) => {
                  const active = priority === level;
                  const activeColors = {
                    Low: 'bg-slate-800 text-white border-slate-800',
                    Medium: 'bg-orange-600 text-white border-orange-600',
                    High: 'bg-rose-600 text-white border-rose-600'
                  };
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setPriority(level)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        active
                          ? activeColors[level]
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="cmp-description"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="cmp-description"
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors({ ...errors, description: '' });
              }}
              placeholder="Provide exact location (building, floor, room number) and describe the problem clearly..."
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500'
                  : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.description && (
              <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              Submit Complaint
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MY COMPLAINTS VIEW (STUDENT)
// ============================================================================
const MyComplaintsView = ({ complaints, onSelectComplaint, onNavigate }) => {
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return complaints;
    return complaints.filter((c) => c.status === statusFilter);
  }, [complaints, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900">My Submitted Complaints</h2>
          <p className="text-xs text-slate-500">
            Showing {filtered.length} of {complaints.length} total complaints
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', ...STATUSES].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State or Table/Cards */}
      {complaints.length === 0 ? (
        <EmptyState
          title="No Complaints Found"
          description="You haven't submitted any complaints yet. Need something fixed on campus?"
          actionLabel="Submit a Complaint"
          onAction={() => onNavigate('submit')}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={`No "${statusFilter}" Complaints`}
          description="Try switching the status filter above to view your other submitted complaints."
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Complaint ID</th>
                  <th className="py-3.5 px-5">Complaint Title</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Priority</th>
                  <th className="py-3.5 px-5">Submission Date</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((cmp) => (
                  <tr key={cmp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs font-bold text-indigo-600">
                      {cmp.id}
                    </td>
                    <td className="py-4 px-5 font-semibold text-slate-900 max-w-xs truncate">
                      {cmp.title}
                    </td>
                    <td className="py-4 px-5">
                      <CategoryBadge category={cmp.category} />
                    </td>
                    <td className="py-4 px-5">
                      <PriorityBadge priority={cmp.priority} />
                    </td>
                    <td className="py-4 px-5 text-slate-500 text-xs">{cmp.date}</td>
                    <td className="py-4 px-5">
                      <StatusBadge status={cmp.status} />
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={() => onSelectComplaint(cmp)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                      >
                        View Details
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Cards */}
          <div className="md:hidden divide-y divide-slate-100">
            {filtered.map((cmp) => (
              <div key={cmp.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {cmp.id}
                  </span>
                  <StatusBadge status={cmp.status} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{cmp.title}</h4>
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryBadge category={cmp.category} />
                  <PriorityBadge priority={cmp.priority} />
                  <span className="text-xs text-slate-400 ml-auto">{cmp.date}</span>
                </div>
                <button
                  onClick={() => onSelectComplaint(cmp)}
                  className="w-full py-2 rounded-xl text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 5. ADMIN DASHBOARD VIEW
// ============================================================================
const AdminDashboardView = ({
  complaints,
  onUpdateStatus,
  onRequestDelete,
  onSelectComplaint,
  onResetDemo
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredComplaints = useMemo(() => {
    return complaints.filter((c) => {
      const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.studentName.toLowerCase().includes(q) ||
        c.studentEmail.toLowerCase().includes(q);
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [complaints, searchQuery, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl shadow-md">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-400/30 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            Administrator Control Center
          </span>
          <h2 className="text-2xl font-bold">Campus Complaints Overview</h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Search, filter, update resolution statuses, or remove invalid records.
          </p>
        </div>

        <button
          onClick={onResetDemo}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors shrink-0"
          title="Restore initial sample complaints"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* Stat Summary Cards */}
      <StatCards complaints={complaints} />

      {/* Search & Filter Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Complaint ID, Title, or Student Name..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter by Category */}
          <div className="md:col-span-3 relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by Category"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Filter by Status */}
          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by Status"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Statuses</option>
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>
            Showing <strong className="text-slate-800">{filteredComplaints.length}</strong> of{' '}
            <strong className="text-slate-800">{complaints.length}</strong> complaints
          </span>
          {(searchQuery || categoryFilter !== 'All' || statusFilter !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('All');
                setStatusFilter('All');
              }}
              className="text-indigo-600 hover:underline font-semibold"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </div>

      {/* Complaints List / Empty State */}
      {complaints.length === 0 ? (
        <EmptyState
          title="No Complaints in System"
          description="All complaints have been cleared. You can restore the sample dataset to continue testing."
          actionLabel="Restore Sample Complaints"
          onAction={onResetDemo}
        />
      ) : filteredComplaints.length === 0 ? (
        <EmptyState
          title="No Matching Complaints"
          description="No complaints matched your current search term or category/status filter criteria."
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">ID & Date</th>
                  <th className="py-3.5 px-4">Complaint & Student</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Change Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredComplaints.map((cmp) => (
                  <tr key={cmp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="font-mono text-xs font-bold text-indigo-600 block">
                        {cmp.id}
                      </span>
                      <span className="text-xs text-slate-400">{cmp.date}</span>
                    </td>
                    <td className="py-4 px-4 max-w-xs">
                      <p className="font-semibold text-slate-900 truncate" title={cmp.title}>
                        {cmp.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        By {cmp.studentName} ({cmp.studentEmail})
                      </p>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <CategoryBadge category={cmp.category} />
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <PriorityBadge priority={cmp.priority} />
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <select
                        value={cmp.status}
                        onChange={(e) => onUpdateStatus(cmp.id, e.target.value, cmp.adminRemark)}
                        aria-label={`Change status for ${cmp.id}`}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          cmp.status === 'Pending'
                            ? 'bg-yellow-50 text-yellow-800 border-yellow-300'
                            : cmp.status === 'In Progress'
                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        }`}
                      >
                        {STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-white text-slate-900">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => onSelectComplaint(cmp)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => onRequestDelete(cmp)}
                          className="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
                          title="Delete Complaint"
                          aria-label={`Delete ${cmp.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Cards */}
          <div className="lg:hidden divide-y divide-slate-100">
            {filteredComplaints.map((cmp) => (
              <div key={cmp.id} className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {cmp.id}
                    </span>
                    <span className="text-xs text-slate-400">{cmp.date}</span>
                  </div>
                  <StatusBadge status={cmp.status} />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{cmp.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Submitted by {cmp.studentName} • {cmp.studentEmail}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <CategoryBadge category={cmp.category} />
                  <PriorityBadge priority={cmp.priority} />
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">Status:</span>
                    <select
                      value={cmp.status}
                      onChange={(e) => onUpdateStatus(cmp.id, e.target.value, cmp.adminRemark)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-800"
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectComplaint(cmp)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onRequestDelete(cmp)}
                      className="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100"
                      aria-label="Delete complaint"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION SHELL
// ============================================================================
export default function App() {
  // Persistent State for Complaints
  const [complaints, setComplaints] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
      return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
    } catch {
      return INITIAL_COMPLAINTS;
    }
  });

  // Persistent State for Authenticated User
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Navigation & Modal States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaintToDelete, setComplaintToDelete] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Sync changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(complaints));
    } catch (err) {
      console.error('Failed to persist complaints:', err);
    }
  }, [complaints]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch (err) {
      console.error('Failed to persist session:', err);
    }
  }, [currentUser]);

  // Toast helpers
  const addToast = (type, title, message = '') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Authentication Handlers
  const handleLogin = (user) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
    setMobileMenuOpen(false);
    addToast(
      'success',
      `Welcome, ${user.name}!`,
      `Signed in as ${user.role === 'admin' ? 'Administrator' : 'Student'}.`
    );
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setMobileMenuOpen(false);
    addToast('success', 'Logged Out', 'You have been safely signed out.');
  };

  // CRUD Operations on Complaints
  const handleAddComplaint = ({ title, category, description, priority }) => {
    const maxNum = complaints.reduce((max, c) => {
      const num = parseInt(c.id.replace('CMP-', ''), 10);
      return !isNaN(num) && num > max ? num : max;
    }, 1000);

    const newId = `CMP-${maxNum + 1}`;
    const today = new Date().toISOString().split('T')[0];

    const newComplaint = {
      id: newId,
      title,
      category,
      description,
      priority,
      status: 'Pending',
      date: today,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      adminRemark: ''
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    setActiveTab('my-complaints');
    addToast(
      'success',
      'Complaint Submitted!',
      `Tracking ID ${newId} has been assigned and sent to administration.`
    );
  };

  const handleUpdateStatus = (id, newStatus, adminRemark = '') => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus, adminRemark } : c))
    );
    addToast('success', 'Complaint Updated', `${id} status is now marked as "${newStatus}".`);
  };

  const handleConfirmDelete = (id) => {
    setComplaints((prev) => prev.filter((c) => c.id !== id));
    setComplaintToDelete(null);
    addToast('success', 'Complaint Deleted', `Complaint ${id} has been permanently removed.`);
  };

  const handleResetDemo = () => {
    setComplaints(INITIAL_COMPLAINTS);
    addToast('success', 'Demo Data Restored', 'All initial sample complaints have been reloaded.');
  };

  // Student-specific complaints filter
  const studentComplaints = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    return complaints.filter((c) => c.studentEmail === currentUser.email);
  }, [complaints, currentUser]);

  // If unauthenticated, show Login Page
  if (!currentUser) {
    return (
      <>
        <LoginPage onLogin={handleLogin} addToast={addToast} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  const isAdmin = currentUser.role === 'admin';

  const navItems = isAdmin
    ? [{ id: 'dashboard', label: 'Admin Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> }]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'submit', label: 'Submit Complaint', icon: <PlusCircle className="w-4 h-4" /> },
        {
          id: 'my-complaints',
          label: 'My Complaints',
          icon: <FileText className="w-4 h-4" />,
          badge: studentComplaints.length
        }
      ];

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-900 flex flex-col">
      {/* Top Responsive Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left Brand + Desktop Nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2.5 text-left focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-slate-900 tracking-tight text-base block leading-none">
                  CampusCare
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {isAdmin ? 'Admin Console' : 'Student Portal'}
                </span>
              </div>
            </button>

            {/* Desktop Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                      active
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                    {typeof item.badge === 'number' && (
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full ${
                          active ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right User Profile & Logout */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2.5 pr-3 border-r border-slate-200">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  isAdmin ? 'bg-slate-800' : 'bg-indigo-600'
                }`}
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500 capitalize">{currentUser.role}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-lg">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 mb-3">
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                <p className="text-xs text-slate-500">{currentUser.email}</p>
              </div>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold ${
                  activeTab === item.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {typeof item.badge === 'number' && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-indigo-600 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 mt-2"
            >
              <LogOut className="w-4 h-4" />
              Switch Role / Logout
            </button>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {isAdmin ? (
          <AdminDashboardView
            complaints={complaints}
            onUpdateStatus={handleUpdateStatus}
            onRequestDelete={(cmp) => setComplaintToDelete(cmp)}
            onSelectComplaint={(cmp) => setSelectedComplaint(cmp)}
            onResetDemo={handleResetDemo}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <StudentDashboardView
                user={currentUser}
                complaints={studentComplaints}
                onNavigate={setActiveTab}
                onSelectComplaint={(cmp) => setSelectedComplaint(cmp)}
              />
            )}
            {activeTab === 'submit' && (
              <SubmitComplaintView
                onAddComplaint={handleAddComplaint}
                addToast={addToast}
              />
            )}
            {activeTab === 'my-complaints' && (
              <MyComplaintsView
                complaints={studentComplaints}
                onSelectComplaint={(cmp) => setSelectedComplaint(cmp)}
                onNavigate={setActiveTab}
              />
            )}
          </>
        )}
      </main>

      {/* Modals & Notifications */}
      <ComplaintDetailModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        isAdmin={isAdmin}
        onUpdateStatus={handleUpdateStatus}
      />

      <DeleteConfirmModal
        complaint={complaintToDelete}
        onCancel={() => setComplaintToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}