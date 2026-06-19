import { useState } from 'react';
import {
  User, Bell, Palette, Key, Shield, Download, Trash2,
  Save, Check, Eye, EyeOff, ChevronRight, Moon, Sun,
  Monitor, Smartphone, Mail, MessageSquare
} from 'lucide-react';

function SettingsSection({ title, description, children }) {
  return (
    <div className="glass rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-5 border-b border-white/5">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      <div className="p-5 space-y-5">{children}</div>
    </div>
  );
}

function ToggleSwitch({ enabled, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-all duration-200 ${enabled ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-white/10'}`}
      >
        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}

function InputField({ label, value, onChange, type = 'text', placeholder, hint }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={type === 'password' ? (show ? 'text' : 'password') : type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 glass border border-white/8 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {hint && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
    </div>
  );
}

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    bio: 'Product designer and note enthusiast',
    timezone: 'America/New_York',
  });

  const [notifications, setNotifications] = useState({
    emailDigest: true,
    aiSummaryReady: true,
    weeklyReport: false,
    productUpdates: true,
    chatResponses: false,
  });

  const [theme, setTheme] = useState('dark');
  const [apiKey, setApiKey] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const themes = [
    { id: 'dark', label: 'Dark', icon: Moon, desc: 'Dark background' },
    { id: 'light', label: 'Light', icon: Sun, desc: 'Light background' },
    { id: 'system', label: 'System', icon: Monitor, desc: 'Match OS setting' },
  ];

  const sidebarItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'data', label: 'Data & Export', icon: Download },
  ];

  const [activeSection, setActiveSection] = useState('profile');

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <p className="text-slate-400 text-sm mt-0.5">Manage your account and preferences</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all self-start sm:self-auto ${
            saved
              ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
              : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90 hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5'
          }`}
        >
          {saved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Changes</>}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="glass rounded-2xl border border-white/5 p-2">
            {sidebarItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {item.label}
                  {activeSection === item.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-3 space-y-5">
          {activeSection === 'profile' && (
            <>
              <SettingsSection title="Profile Information" description="Update your personal details">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    AJ
                  </div>
                  <div>
                    <button className="px-4 py-2 glass border border-white/10 rounded-lg text-sm text-slate-300 hover:text-white hover:border-white/20 transition-all">
                      Change Avatar
                    </button>
                    <p className="text-xs text-slate-600 mt-1">JPG, PNG or GIF. Max 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label="Full Name" value={profile.name} onChange={v => setProfile(p => ({ ...p, name: v }))} placeholder="Your name" />
                  <InputField label="Email" value={profile.email} onChange={v => setProfile(p => ({ ...p, email: v }))} type="email" placeholder="you@example.com" />
                </div>
                <InputField label="Bio" value={profile.bio} onChange={v => setProfile(p => ({ ...p, bio: v }))} placeholder="Brief bio..." />
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Timezone</label>
                  <select
                    value={profile.timezone}
                    onChange={e => setProfile(p => ({ ...p, timezone: e.target.value }))}
                    className="w-full px-4 py-2.5 glass border border-white/8 rounded-xl text-sm text-slate-300 bg-transparent outline-none focus:border-cyan-500/40 transition-colors cursor-pointer"
                  >
                    {['America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'].map(tz => (
                      <option key={tz} value={tz} style={{ background: '#1a1a2e' }}>{tz.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>
              </SettingsSection>
            </>
          )}

          {activeSection === 'notifications' && (
            <SettingsSection title="Notifications" description="Choose what you want to be notified about">
              <ToggleSwitch
                enabled={notifications.emailDigest}
                onChange={v => setNotifications(n => ({ ...n, emailDigest: v }))}
                label="Weekly email digest"
                description="A summary of your notes activity every Monday"
              />
              <ToggleSwitch
                enabled={notifications.aiSummaryReady}
                onChange={v => setNotifications(n => ({ ...n, aiSummaryReady: v }))}
                label="AI summary ready"
                description="Notify when AI finishes generating summaries"
              />
              <ToggleSwitch
                enabled={notifications.weeklyReport}
                onChange={v => setNotifications(n => ({ ...n, weeklyReport: v }))}
                label="Weekly usage report"
                description="Stats on your note-taking and AI usage"
              />
              <ToggleSwitch
                enabled={notifications.productUpdates}
                onChange={v => setNotifications(n => ({ ...n, productUpdates: v }))}
                label="Product updates"
                description="New features and improvements"
              />
              <ToggleSwitch
                enabled={notifications.chatResponses}
                onChange={v => setNotifications(n => ({ ...n, chatResponses: v }))}
                label="Push notifications"
                description="Browser notifications for important events"
              />
            </SettingsSection>
          )}

          {activeSection === 'appearance' && (
            <SettingsSection title="Appearance" description="Customize the look and feel of SmartWriter">
              <div>
                <p className="text-sm font-medium text-slate-300 mb-3">Theme</p>
                <div className="grid grid-cols-3 gap-3">
                  {themes.map(t => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                          theme === t.id
                            ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400'
                            : 'glass border-white/8 text-slate-400 hover:text-white hover:border-white/15'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-xs font-medium">{t.label}</span>
                        <span className="text-xs opacity-60">{t.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-300 mb-3">Font Size</p>
                <div className="flex items-center gap-3">
                  {['Small', 'Medium', 'Large'].map((size, i) => (
                    <button
                      key={size}
                      className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                        i === 1 ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400' : 'glass border-white/8 text-slate-400 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </SettingsSection>
          )}

          {activeSection === 'api' && (
            <SettingsSection title="API Configuration" description="Configure API keys for AI features">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-500/8 border border-amber-500/20">
                <Key className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-300/80">API keys are encrypted and stored securely. They are never exposed in the client.</p>
              </div>

              <InputField
                label="OpenAI API Key"
                value={apiKey}
                onChange={setApiKey}
                type="password"
                placeholder="sk-..."
                hint="Used for AI summarization and chat features. Get your key at platform.openai.com"
              />

              <div className="flex items-center justify-between p-3 glass rounded-xl border border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">SmartWriter AI</p>
                    <p className="text-xs text-slate-500">Built-in AI (50 credits remaining)</p>
                  </div>
                </div>
                <span className="text-xs text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-full">Active</span>
              </div>
            </SettingsSection>
          )}

          {activeSection === 'security' && (
            <SettingsSection title="Security" description="Manage your password and account security">
              <InputField label="Current Password" value={currentPassword} onChange={setCurrentPassword} type="password" placeholder="Enter current password" />
              <InputField label="New Password" value={newPassword} onChange={setNewPassword} type="password" placeholder="Create new password" />
              <div className="glass rounded-xl border border-white/8 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                    <p className="text-xs text-slate-500 mt-0.5">Add an extra layer of security</p>
                  </div>
                  <button className="px-3 py-1.5 glass border border-white/10 rounded-lg text-xs text-slate-300 hover:text-white transition-all">Enable</button>
                </div>
              </div>
            </SettingsSection>
          )}

          {activeSection === 'data' && (
            <SettingsSection title="Data & Export" description="Manage and export your data">
              <div className="space-y-3">
                {[
                  { label: 'Export all notes', desc: 'Download as PDF or Markdown', action: 'Export', color: 'text-cyan-400' },
                  { label: 'Export AI summaries', desc: 'Download all generated summaries', action: 'Export', color: 'text-blue-400' },
                  { label: 'Import notes', desc: 'Import from Notion, Evernote, or Markdown', action: 'Import', color: 'text-emerald-400' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-3 glass rounded-xl border border-white/8 hover:border-white/12 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <button className={`px-3 py-1.5 glass border border-white/10 rounded-lg text-xs ${item.color} hover:bg-white/5 transition-all`}>{item.action}</button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/8">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/8 border border-rose-500/20">
                  <Trash2 className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-rose-300">Delete Account</p>
                    <p className="text-xs text-rose-400/70 mt-0.5">This action is permanent and cannot be undone.</p>
                    <button className="mt-3 px-4 py-1.5 bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs rounded-lg hover:bg-rose-500/30 transition-colors">
                      Delete My Account
                    </button>
                  </div>
                </div>
              </div>
            </SettingsSection>
          )}
        </div>
      </div>
    </div>
  );
}
