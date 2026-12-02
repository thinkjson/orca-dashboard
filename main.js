export default function activate(orca) {
  orca.panels.handle('dashboard.list', async () => {
    const result = await orca.host.call('workspace.list', { includeStatus: true });
    const workspaces = result.workspaces || result.items || [];
    return Promise.all(workspaces.map(async (workspace) => {
      let agents = [];
      if (workspace.id && orca.host.has('agents.list')) {
        try { agents = (await orca.host.call('agents.list', { workspaceId: workspace.id })).agents || []; }
        catch (error) { orca.log(`Could not load agents for ${workspace.name || workspace.id}: ${error.message}`); }
      }
      if (workspace.id && orca.host.has('agent.listSessions') && agents.some(agent => agent.sessionId)) {
        try {
          const sessions = (await orca.host.call('agent.listSessions', { workspaceId: workspace.id })).sessions || [];
          const sessionsById = new Map(sessions.map(session => [session.sessionId, session]));
          agents = agents.map(agent => {
            const session = sessionsById.get(agent.sessionId);
            return {
              ...agent,
              title: agent.title || session?.title || null,
              createdAt: session?.createdAt ?? null
            };
          });
        } catch (error) { orca.log(`Could not load chat titles for ${workspace.name || workspace.id}: ${error.message}`); }
      }
      return { ...workspace, agents };
    }));
  });
  orca.panels.handle('dashboard.open', async ({ workspaceId }) => {
    return orca.host.call('workspace.open', { workspaceId });
  });
  orca.panels.handle('dashboard.focusAgent', async ({ workspaceId, terminalId }) => {
    if (terminalId && orca.host.has('terminal.focus')) {
      return orca.host.call('terminal.focus', { terminalId });
    }
    return orca.host.call('workspace.open', { workspaceId });
  });
}
