"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Key, 
  Users, 
  Save,
  CheckCircle2
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const tabs = [
    { id: "profile", name: "Profil Administrateur", icon: User },
    { id: "security", name: "Sécurité & Accès", icon: Shield },
    { id: "team", name: "Équipe", icon: Users },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "api", name: "Clés API", icon: Key },
    { id: "billing", name: "Facturation", icon: CreditCard },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Paramètres</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez votre profil, votre équipe et les préférences de la plateforme.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 shrink-0 glass-panel p-2 shadow-elevation-1">
          <nav className="flex flex-col space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all relative ${
                    isActive 
                      ? "text-admin-accent bg-admin-accent/10" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="settingsTab"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-admin-accent rounded-r-full"
                    />
                  )}
                  <tab.icon className={`w-5 h-5 ${isActive ? "text-admin-accent" : "text-slate-400"}`} />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0 w-full">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="glass-panel overflow-hidden shadow-elevation-1">
                  <div className="p-6 border-b border-slate-200/60">
                    <h2 className="text-xl font-bold text-slate-800">Informations Personnelles</h2>
                    <p className="text-sm text-slate-500 mt-1">Mettez à jour votre photo et vos informations de contact.</p>
                  </div>
                  
                  <div className="p-6 space-y-6 bg-white/50">
                    {/* Avatar */}
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-admin-accent to-blue-400 p-[2px] shadow-sm">
                        <div className="w-full h-full bg-white rounded-full flex items-center justify-center border-2 border-white">
                          <span className="font-bold text-admin-accent text-xl">AD</span>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                          Changer
                        </button>
                        <button className="px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Prénom & Nom</label>
                        <input 
                          type="text" 
                          defaultValue="Admin Quali-Expert"
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email</label>
                        <input 
                          type="email" 
                          defaultValue="contact@quali-expert.com"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                          disabled
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-semibold text-slate-700">Rôle</label>
                        <input 
                          type="text" 
                          defaultValue="Super Administrateur"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                          disabled
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50/50 border-t border-slate-200/60 flex items-center justify-between">
                    <p className="text-sm text-slate-500 font-medium">Les changements seront appliqués immédiatement.</p>
                    <button 
                      onClick={handleSave}
                      disabled={isSaving || saved}
                      className="btn-primary"
                    >
                      {isSaving ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : saved ? (
                        <><CheckCircle2 className="w-5 h-5" /> Enregistré</>
                      ) : (
                        <><Save className="w-5 h-5" /> Enregistrer</>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab !== "profile" && (
              <motion.div
                key="other"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center p-12 glass-panel border-dashed border-2 border-slate-200 shadow-none bg-slate-50/50"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-200 mb-4">
                  <Shield className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Module en construction</h3>
                <p className="text-sm text-slate-500 mt-1 max-w-sm text-center">
                  Cette section des paramètres sera disponible dans la phase suivante du déploiement.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
