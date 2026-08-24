import React, { useState, useEffect, useCallback } from 'react';
import { 
  Squad, 
  Agent, 
  Task, 
  Threat, 
  AuditLog, 
  TaskStatus, 
  SquadId, 
  NotificationItem, 
  RagSkill, 
  HubItem, 
  GoogleChatMessage, 
  AppGalleryItem 
} from './types';
import { Header, TabType } from './components/Header';
import { EmberCanvas } from './components/EmberCanvas';
import { CinematicCutscene } from './components/CinematicCutscene';
import { SquadOverview } from './components/Dashboard/SquadOverview';
import { RealTimeMetrics } from './components/Dashboard/RealTimeMetrics';
import { AgentList } from './components/Agents/AgentList';
import { AgentModal } from './components/Agents/AgentModal';
import { AddAgentModal } from './components/Agents/AddAgentModal';
import { KanbanBoard } from './components/Tasks/KanbanBoard';
import { CreateTaskModal } from './components/Tasks/CreateTaskModal';
import { AnalyticsView } from './components/Analytics/AnalyticsView';
import { SecurityCenter } from './components/Security/SecurityCenter';
import { ModelRouterConsole } from './components/Router/ModelRouterConsole';
import { SkillsHubView } from './components/Skills/SkillsHubView';
import { GoogleChatView } from './components/Chat/GoogleChatView';
import { AppGalleryView } from './components/Gallery/AppGalleryView';
import { NotificationsDrawer } from './components/Notifications/NotificationsDrawer';
import { NotificationToastContainer } from './components/Notifications/NotificationToast';
import { audioSynth } from './utils/audioSynth';
import { Flame, AlertCircle } from 'lucide-react';

export function App() {
  // Main Navigation
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Modals & Overlays
  const [showCutscene, setShowCutscene] = useState(false);
  const [soundActive, setSoundActive] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isAddAgentOpen, setIsAddAgentOpen] = useState(false);
  const [addAgentInitialSquad, setAddAgentInitialSquad] = useState<SquadId>('Mist-Squad');
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [createTaskInitialSquad, setCreateTaskInitialSquad] = useState<string | undefined>(undefined);
  const [isNotificationsDrawerOpen, setIsNotificationsDrawerOpen] = useState(false);

  // App State
  const [squads, setSquads] = useState<Squad[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [threats, setThreats] = useState<Threat[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activeToasts, setActiveToasts] = useState<NotificationItem[]>([]);
  const [ragSkills, setRagSkills] = useState<RagSkill[]>([]);
  const [hubItems, setHubItems] = useState<HubItem[]>([]);
  const [chatMessages, setChatMessages] = useState<GoogleChatMessage[]>([]);
  const [appGallery, setAppGallery] = useState<AppGalleryItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Helper: Trigger toast
  const triggerToast = useCallback((notif: NotificationItem) => {
    setActiveToasts((prev) => [notif, ...prev.slice(0, 4)]);
  }, []);

  const handleDismissToast = (id: string) => {
    setActiveToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial data from backend API
  const loadData = async () => {
    try {
      setIsLoading(true);
      const [
        squadsRes,
        agentsRes,
        tasksRes,
        threatsRes,
        logsRes,
        notifsRes,
        skillsRes,
        hubRes,
        chatRes,
        galleryRes,
      ] = await Promise.all([
        fetch('/api/squads').then((r) => r.json()),
        fetch('/api/agents').then((r) => r.json()),
        fetch('/api/tasks').then((r) => r.json()),
        fetch('/api/threats').then((r) => r.json()),
        fetch('/api/audit-logs').then((r) => r.json()),
        fetch('/api/notifications').then((r) => r.json()),
        fetch('/api/rag-skills').then((r) => r.json()),
        fetch('/api/hub-items').then((r) => r.json()),
        fetch('/api/chat/messages').then((r) => r.json()),
        fetch('/api/app-gallery').then((r) => r.json()),
      ]);

      if (Array.isArray(squadsRes)) setSquads(squadsRes);
      if (Array.isArray(agentsRes)) setAgents(agentsRes);
      if (Array.isArray(tasksRes)) setTasks(tasksRes);
      if (Array.isArray(threatsRes)) setThreats(threatsRes);
      if (Array.isArray(logsRes)) setAuditLogs(logsRes);
      if (Array.isArray(notifsRes)) setNotifications(notifsRes);
      if (Array.isArray(skillsRes)) setRagSkills(skillsRes);
      if (Array.isArray(hubRes)) setHubItems(hubRes);
      if (Array.isArray(chatRes)) setChatMessages(chatRes);
      if (Array.isArray(galleryRes)) setAppGallery(galleryRes);

      setErrorMessage(null);
    } catch (err: any) {
      console.error('Failed to load initial data:', err);
      setErrorMessage('Не удалось загрузить данные с сервера API');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handler: Update Task Status
  const handleUpdateTaskStatus = async (taskId: string, newStatus: TaskStatus) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const updatedTask = await res.json();
        setTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)));
      }
    } catch (e) {
      console.error('Failed to update task:', e);
    }
  };

  // Handler: Delete Task
  const handleDeleteTask = async (taskId: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      if (res.ok) {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
      }
    } catch (e) {
      console.error('Failed to delete task:', e);
    }
  };

  // Handler: Assign Task to Agent
  const handleAssignTask = async (taskId: string, agentId: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assigneeId: agentId }),
      });
      if (res.ok) {
        const data = await res.json();
        setTasks((prev) => prev.map((t) => (t.id === taskId ? data.task : t)));
        if (data.agent) {
          setAgents((prev) => prev.map((a) => (a.id === data.agent.id ? data.agent : a)));
        }
        if (data.notification) {
          setNotifications((prev) => [data.notification, ...prev]);
          triggerToast(data.notification);
        }
      }
    } catch (e) {
      console.error('Failed to assign task:', e);
    }
  };

  // Handler: Update Agent Profile
  const handleUpdateAgent = async (agentId: string, partialAgent: Partial<Agent>) => {
    try {
      const res = await fetch(`/api/agents/${agentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(partialAgent),
      });
      if (res.ok) {
        const updated = await res.json();
        setAgents((prev) => prev.map((a) => (a.id === agentId ? updated : a)));
        setSelectedAgent(updated);
      }
    } catch (e) {
      console.error('Failed to update agent profile:', e);
      throw e;
    }
  };

  // Handler: Add Agent
  const handleAddAgent = async (newAgent: Omit<Agent, 'id'>) => {
    try {
      const res = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAgent),
      });
      if (res.ok) {
        const created = await res.json();
        setAgents((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.error('Failed to create agent:', e);
    }
  };

  // Handler: Create Task
  const handleCreateTask = async (newTask: Omit<Task, 'id' | 'createdAt'>) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (res.ok) {
        const created = await res.json();
        setTasks((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.error('Failed to create task:', e);
    }
  };

  // Handler: Neutralize Threat
  const handleNeutralizeThreat = async (threatId: string) => {
    try {
      const res = await fetch(`/api/threats/${threatId}/neutralize`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        setThreats((prev) => prev.map((t) => (t.id === threatId ? updated : t)));
      }
    } catch (e) {
      console.error('Failed to neutralize threat:', e);
    }
  };

  // Handler: Execute Directive on Agent
  const handleExecuteAgentDirective = async (agent: Agent, directive: string) => {
    const prompt = `[ДИРЕКТИВА АГЕНТУ ${agent.name} (${agent.callsign}, отряд: ${agent.squad}, роль: ${agent.role})]: ${directive}`;
    const res = await fetch('/api/route-and-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Сбой выполнения директивы');
    return data.response;
  };

  // Handler: Route Prompt
  const handleRoutePrompt = async (prompt: string) => {
    const res = await fetch('/api/route-and-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка маршрутизации');
    return {
      route: data.routeDecision,
      response: data.response,
    };
  };

  // Handler: Generate Image
  const handleGenerateImage = async (prompt: string, aspectRatio: string) => {
    const res = await fetch('/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, aspectRatio }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка генерации');
    return data.imageUrl;
  };

  // Handler: Run AntiGravity Security Scan
  const handleRunSecurityScan = async () => {
    const prompt = 'Провести полную проверку безопасности A2A v3 брокера, выявить уязвимости инъекций и сформировать отчёт.';
    const res = await fetch('/api/route-and-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка сканирования');
    return data.response;
  };

  // Handler: AI Solve Task
  const handleAISolveTask = async (task: Task) => {
    setActiveTab('router');
    const prompt = `[ЗАДАЧА ${task.title} (Отряд: ${task.squad}, Приоритет: ${task.priority})]: ${task.description}. Сформируй детальный план реализации и архитектурные решения.`;
    handleRoutePrompt(prompt);
  };

  // Notifications Handlers
  const handleDismissNotification = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}`, { method: 'DELETE' });
      setNotifications((prev) => prev.filter((n) => n.id !== id));
      setActiveToasts((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      console.error('Failed to dismiss notification:', e);
    }
  };

  const handleClearAllNotifications = async () => {
    try {
      await fetch('/api/notifications/clear-all', { method: 'POST' });
      setNotifications([]);
      setActiveToasts([]);
    } catch (e) {
      console.error('Failed to clear notifications:', e);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    try {
      await fetch('/api/notifications/mark-read', { method: 'POST' });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (e) {
      console.error('Failed to mark notifications read:', e);
    }
  };

  // Hub & Skills Handlers
  const handleImportHubItem = async (hubItemId: string, targetSquad: SquadId) => {
    const res = await fetch('/api/hub/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hubItemId, targetSquad }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка импорта');

    if (data.skill) {
      setRagSkills((prev) => [data.skill, ...prev]);
    }
    setHubItems((prev) =>
      prev.map((item) => (item.id === hubItemId ? { ...item, isImported: true } : item))
    );
    if (data.notification) {
      setNotifications((prev) => [data.notification, ...prev]);
      triggerToast(data.notification);
    }
  };

  const handleCreateSkill = async (newSkill: Partial<RagSkill>) => {
    const res = await fetch('/api/rag-skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSkill),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка создания навыка');

    if (data.skill) {
      setRagSkills((prev) => [data.skill, ...prev]);
    }
    if (data.notification) {
      setNotifications((prev) => [data.notification, ...prev]);
      triggerToast(data.notification);
    }
  };

  const handleDeleteSkill = async (skillId: string) => {
    try {
      const res = await fetch(`/api/rag-skills/${skillId}`, { method: 'DELETE' });
      if (res.ok) {
        setRagSkills((prev) => prev.filter((s) => s.id !== skillId));
      }
    } catch (e) {
      console.error('Failed to delete skill:', e);
    }
  };

  // Chat Handlers
  const handleSendChatMessage = async (text: string, channel: string, squad: SquadId) => {
    const res = await fetch('/api/chat/google-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, channel, squad }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка отправки');

    if (data.userMsg && data.orchestratorMsg) {
      setChatMessages((prev) => [...prev, data.userMsg, data.orchestratorMsg]);
    }
  };

  const handleCreateSkillFromChat = async (
    chatContext: string,
    skillName: string,
    targetSquad: SquadId
  ) => {
    const res = await fetch('/api/chat/create-skill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatContext, skillName, targetSquad }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка генерации навыка');

    if (data.skill) {
      setRagSkills((prev) => [data.skill, ...prev]);
    }
    if (data.notification) {
      setNotifications((prev) => [data.notification, ...prev]);
      triggerToast(data.notification);
    }
  };

  const activeAgentsCount = agents.filter((a) => a.status === 'active').length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#040404] text-[#E2D9C8] font-inter relative flex flex-col selection:bg-[#FF6B35] selection:text-[#040404] p-0 m-0">
      {/* Background Living Embers Particle Engine (0px margins) */}
      <EmberCanvas />

      {/* Radial Burgundy Background Core */}
      <div className="fixed inset-0 bg-prometheus-radial opacity-70 pointer-events-none z-0" />

      {/* Cinematic Cutscene Overlay */}
      {showCutscene && (
        <CinematicCutscene onComplete={() => setShowCutscene(false)} />
      )}

      {/* Real-time Notification Toasts (Top Right) */}
      <NotificationToastContainer
        toasts={activeToasts}
        onDismiss={handleDismissToast}
      />

      {/* Notifications Drawer */}
      <NotificationsDrawer
        isOpen={isNotificationsDrawerOpen}
        onClose={() => setIsNotificationsDrawerOpen(false)}
        notifications={notifications}
        onDismiss={handleDismissNotification}
        onClearAll={handleClearAllNotifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
      />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCutscene={() => setShowCutscene(true)}
        soundActive={soundActive}
        setSoundActive={setSoundActive}
        activeAgentsCount={activeAgentsCount}
        totalThreats={threats.length}
        unreadNotificationsCount={unreadNotificationsCount}
        onOpenNotifications={() => setIsNotificationsDrawerOpen(true)}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 px-3 sm:px-6 py-4 max-w-7xl w-full mx-auto space-y-6">
        {errorMessage && (
          <div className="p-3 rounded-xl bg-[#2A0508] border border-[#FF6B35] text-[#FF6B35] text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 1. Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <SquadOverview
              squads={squads}
              agents={agents}
              onSelectSquad={(squadId) => {
                setActiveTab('agents');
              }}
              onOpenCreateTask={(squadId) => {
                setCreateTaskInitialSquad(squadId);
                setIsCreateTaskOpen(true);
              }}
            />

            <RealTimeMetrics />
          </div>
        )}

        {/* 2. Agents Tab */}
        {activeTab === 'agents' && (
          <AgentList
            agents={agents}
            onSelectAgent={(ag) => setSelectedAgent(ag)}
            onOpenAddAgent={(squadId) => {
              if (squadId) setAddAgentInitialSquad(squadId);
              setIsAddAgentOpen(true);
            }}
          />
        )}

        {/* 3. Tasks Kanban Tab */}
        {activeTab === 'tasks' && (
          <KanbanBoard
            tasks={tasks}
            agents={agents}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onDeleteTask={handleDeleteTask}
            onOpenCreateTask={(squadId) => {
              setCreateTaskInitialSquad(squadId);
              setIsCreateTaskOpen(true);
            }}
            onAISolveTask={handleAISolveTask}
            onAssignTask={handleAssignTask}
          />
        )}

        {/* 4. Google Chat Tab */}
        {activeTab === 'chat' && (
          <GoogleChatView
            messages={chatMessages}
            onSendMessage={handleSendChatMessage}
            onCreateSkillFromChat={handleCreateSkillFromChat}
          />
        )}

        {/* 5. RAG & Global Hub Tab */}
        {activeTab === 'skills' && (
          <SkillsHubView
            ragSkills={ragSkills}
            hubItems={hubItems}
            onImportHubItem={handleImportHubItem}
            onCreateSkill={handleCreateSkill}
            onDeleteSkill={handleDeleteSkill}
          />
        )}

        {/* 6. App Gallery Tab */}
        {activeTab === 'gallery' && (
          <AppGalleryView items={appGallery} />
        )}

        {/* 7. Analytics Tab */}
        {activeTab === 'analytics' && (
          <AnalyticsView squads={squads} auditLogs={auditLogs} />
        )}

        {/* 8. Security Center Tab */}
        {activeTab === 'security' && (
          <SecurityCenter
            threats={threats}
            onNeutralizeThreat={handleNeutralizeThreat}
            onRunSecurityScan={handleRunSecurityScan}
          />
        )}

        {/* 9. Multi-Model Router Tab */}
        {activeTab === 'router' && (
          <ModelRouterConsole
            onRoutePrompt={handleRoutePrompt}
            onGenerateImage={handleGenerateImage}
          />
        )}
      </main>

      {/* Modals */}
      {selectedAgent && (
        <AgentModal
          agent={selectedAgent}
          tasks={tasks}
          onClose={() => setSelectedAgent(null)}
          onExecuteDirective={handleExecuteAgentDirective}
          onSaveProfile={handleUpdateAgent}
        />
      )}

      {isAddAgentOpen && (
        <AddAgentModal
          initialSquad={addAgentInitialSquad}
          onClose={() => setIsAddAgentOpen(false)}
          onAddAgent={handleAddAgent}
        />
      )}

      {isCreateTaskOpen && (
        <CreateTaskModal
          initialSquad={createTaskInitialSquad}
          agents={agents}
          onClose={() => setIsCreateTaskOpen(false)}
          onCreateTask={handleCreateTask}
        />
      )}

      {/* Footer / System Status Bar */}
      <footer className="relative z-10 border-t border-[#D4AF37]/15 bg-[#040404]/90 px-3 sm:px-6 py-2.5 text-[11px] font-mono text-[#7D7364] flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Flame className="w-3.5 h-3.5 text-[#FF6B35]" />
          <span>PROMETHEUS INFINITY CORE • СИСТЕМА УПРАВЛЕНИЯ ЦИВИЛИЗАЦИЕЙ</span>
        </div>
        <div className="flex items-center gap-3">
          <span>БЕЗОПАСНОСТЬ: <strong className="text-[#4CAF50]">A2A v3 ED25519</strong></span>
          <span>•</span>
          <span>ДВИЖОК: <strong className="text-[#D4AF37]">MULTI-MODEL ROUTER</strong></span>
        </div>
      </footer>
    </div>
  );
}

export default App;
