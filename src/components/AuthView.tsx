import React, { useState, useEffect } from "react";
import { 
  User, Mail, Lock, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, 
  Sparkles, KeyRound, Eye, EyeOff
} from "lucide-react";
import { UserSession } from "../types";

interface AuthViewProps {
  onLoginSuccess: (session: UserSession) => void;
  onNavigate: (page: string, extra?: any) => void;
  initialMode?: "login" | "register" | "forgot";
}

export default function AuthView({
  onLoginSuccess,
  onNavigate,
  initialMode = "login"
}: AuthViewProps) {
  const [mode, setMode] = useState<"login" | "register" | "forgot">(initialMode);
  
  // Registration form
  const [regFirstName, setRegFirstName] = useState("");
  const [regLastName, setRegLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Forgot password form
  const [forgotEmail, setForgotEmail] = useState("");
  
  // Common States
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [initialMode]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!loginEmail || !loginPassword) {
      setErrorMsg("Please fill in both email and password fields.");
      return;
    }

    // Standard credential checking simulation
    const dbUsers = JSON.parse(localStorage.getItem("dw_users") || "[]");
    let matchUser = dbUsers.find((u: any) => u.email.toLowerCase() === loginEmail.toLowerCase());

    // Fallback predefined users for easy testing
    if (!matchUser && loginEmail.toLowerCase() === "venki@gmail.com") {
      matchUser = {
        id: "usr-pre-1",
        email: "venki@gmail.com",
        firstName: "Venki",
        lastName: "Chandra",
        savedAddresses: [],
        wishlist: [],
        orders: []
      };
    }

    if (!matchUser) {
      setErrorMsg("No account found matching this email. Please register first!");
      return;
    }

    // Simulate login success
    const session: UserSession = {
      id: matchUser.id,
      email: matchUser.email,
      firstName: matchUser.firstName,
      lastName: matchUser.lastName,
      savedAddresses: matchUser.savedAddresses || [],
      wishlist: matchUser.wishlist || [],
      orders: matchUser.orders || []
    };

    setSuccessMsg("Logged in successfully! Redirecting you to the home page...");
    setTimeout(() => {
      onLoginSuccess(session);
      onNavigate("home");
    }, 1500);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!regFirstName || !regLastName || !regEmail || !regPassword || !regConfirm) {
      setErrorMsg("Please fill in all mandatory registry fields.");
      return;
    }

    if (regPassword !== regConfirm) {
      setErrorMsg("Passwords do not match. Please retype them.");
      return;
    }

    if (regPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    // Check if user already exists
    const dbUsers = JSON.parse(localStorage.getItem("dw_users") || "[]");
    const userExists = dbUsers.some((u: any) => u.email.toLowerCase() === regEmail.toLowerCase());

    if (userExists || regEmail.toLowerCase() === "venki@gmail.com") {
      setErrorMsg("An account is already registered using this email address.");
      return;
    }

    // Create user and write to local storage
    const newUser = {
      id: `usr-${Date.now()}`,
      email: regEmail,
      firstName: regFirstName,
      lastName: regLastName,
      savedAddresses: [],
      wishlist: [],
      orders: []
    };

    dbUsers.push(newUser);
    localStorage.setItem("dw_users", JSON.stringify(dbUsers));

    setSuccessMsg("Account registered successfully! Logging you in...");
    
    const session: UserSession = {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      savedAddresses: [],
      wishlist: [],
      orders: []
    };

    setTimeout(() => {
      onLoginSuccess(session);
      onNavigate("home");
    }, 1500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!forgotEmail) {
      setErrorMsg("Please supply your email address.");
      return;
    }

    setSuccessMsg(`We have successfully dispatched password reset instructions to your inbox at ${forgotEmail}. Please check in 2-3 minutes.`);
    setForgotEmail("");
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <div className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-md">
        
        {/* Brand logo mini-header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center shadow-md mx-auto mb-3">
            <span className="text-white font-extrabold text-xl font-sans">DW</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-sans">
            {mode === "login" && "Welcome back to Dilo Wash"}
            {mode === "register" && "Join our Snacking Club"}
            {mode === "forgot" && "Recover My Password"}
          </h2>
          <p className="text-xs text-amber-600 font-medium mt-1">
            {mode === "login" && "Login to track orders and save shipping addresses."}
            {mode === "register" && "Create an account to save premium wishlists."}
            {mode === "forgot" && "Supply your email to dispatch secure recovery links."}
          </p>
        </div>

        {/* Action Feedbacks */}
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 text-xs font-semibold mb-5 flex items-center gap-2 animate-in fade-in">
            <AlertCircle size={14} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-3.5 text-xs font-bold mb-5 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 size={14} className="text-green-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 1. Login Mode */}
        {mode === "login" && (
          <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Mail size={12} />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                placeholder="e.g. customer@gmail.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[10px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1">
                  <Lock size={12} />
                  <span>Password</span>
                </label>
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-[10px] font-semibold text-red-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-600 hover:text-amber-800"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-red-700 hover:bg-red-600 text-white font-extrabold text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1 shadow"
            >
              <span>Access My Account</span>
              <ArrowRight size={14} />
            </button>

            <div className="text-center text-xs text-amber-900/75 mt-4">
              <span>New to Dilo Wash? </span>
              <button
                type="button"
                onClick={() => setMode("register")}
                className="font-bold text-red-600 hover:underline cursor-pointer"
              >
                Register Now &rarr;
              </button>
            </div>
          </form>
        )}

        {/* 2. Register Mode */}
        {mode === "register" && (
          <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">First Name</label>
                <input
                  type="text"
                  placeholder="Anand"
                  value={regFirstName}
                  onChange={(e) => setRegFirstName(e.target.value)}
                  required
                  className="bg-amber-50/40 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Last Name</label>
                <input
                  type="text"
                  placeholder="Kumar"
                  value={regLastName}
                  onChange={(e) => setRegLastName(e.target.value)}
                  required
                  className="bg-amber-50/40 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="customer@gmail.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
                className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Create Password (min 6 chars)</label>
              <input
                type="password"
                placeholder="******"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
                className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Confirm Password</label>
              <input
                type="password"
                placeholder="******"
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
                required
                className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-amber-950 hover:bg-amber-900 text-white font-extrabold text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1 shadow"
            >
              <span>Register & Claim 10% Off</span>
              <Sparkles size={14} className="text-amber-300 animate-pulse" />
            </button>

            <div className="text-center text-xs text-amber-900/75 mt-4">
              <span>Already have an account? </span>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-bold text-red-600 hover:underline cursor-pointer"
              >
                Sign In &rarr;
              </button>
            </div>
          </form>
        )}

        {/* 3. Forgot Password Mode */}
        {mode === "forgot" && (
          <form onSubmit={handleForgotPassword} className="flex flex-col gap-4">
            <div>
              <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Mail size={12} />
                <span>Enter Your Email Address</span>
              </label>
              <input
                type="email"
                placeholder="customer@gmail.com"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
                className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-red-700 hover:bg-red-600 text-white font-extrabold text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1 shadow"
            >
              <KeyRound size={14} />
              <span>Dispatch Recovery Mail</span>
            </button>

            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-xs font-bold text-amber-950 hover:text-red-700 mt-2 flex items-center gap-1 justify-center cursor-pointer"
            >
              <ArrowLeft size={12} />
              <span>Back to Sign In</span>
            </button>
          </form>
        )}

        {/* Fast testing credentials tooltip */}
        <div className="mt-8 pt-4 border-t border-orange-50 text-center text-[10px] text-amber-700 bg-orange-50/30 rounded-xl p-3">
          <p className="font-bold flex items-center justify-center gap-1 mb-1">
            <Sparkles size={12} />
            <span>Developer Fast-Test Tooltip:</span>
          </p>
          <p>Login using <code className="bg-amber-100 px-1 py-0.5 rounded font-bold text-amber-950">venki@gmail.com</code> with any password.</p>
        </div>

      </div>
    </div>
  );
}
