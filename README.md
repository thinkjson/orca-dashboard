# Worktree Dashboard for Orca

An Orca plugin that shows your real worktrees and their current agent activity in a dashboard panel. Select a worktree to open it in Orca, or rename it from the card.

The dashboard sort icons use Lucide `folder-tree` and `git-branch`. The plugin image uses the Lucide `layout-dashboard` design. Lucide icons are licensed under ISC.

## Requirements

- An Orca desktop build with plugin support and the plugin host API used by this plugin (Orca 1.4.259 or newer).
- Plugin support enabled in Orca.

## Install for local development

1. Clone or download this repository to a stable local folder.
2. In Orca, open **Settings → Plugins** and turn on plugins if needed.
3. Under **Development folders**, add this repository folder.
4. Review the plugin’s requested access and approve it to load.
5. Open the **Dashboard** panel from Orca’s right sidebar.

The plugin asks for `workspace:read` to list worktrees and their agent activity, `workspace:write` to open and rename a worktree, `agent:read` to show agent status, and `history:read` to look up Orca-generated chat titles. The worker runs locally under Orca’s plugin permission model.

Orca watches development folders and reloads the plugin when its files change. If it does not reload, use the plugin’s **Reload** action in Settings. To remove the local development install, remove this folder from **Development folders**.

## What it shows

- Worktree name, repository/project, branch, and workspace status.
- Active agent sessions and their task/title and state, when Orca reports them.
- **Edit details** renames the worktree in Orca.
- Clicking a worktree opens it in Orca.

The plugin follows Orca’s current plugin contribution points and appears as a right-sidebar panel. Orca’s documented plugin API does not provide worktree deletion or a full chat history listing, so those actions are not included.

## Validate with Orca

From a terminal with Orca’s CLI installed, run:

```sh
orca plugin validate .
```

For a development load from the terminal instead of Settings, use:

```sh
orca plugin dev load .
```

Because this plugin uses a trusted worker, Orca will require you to review and approve its requested capabilities before it runs.
