import { useState } from 'react';
import { useKeybinds, KeybindCategory } from '@/state/useKeybinds';
import { UIButton } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';

const categoryLabels: Record<KeybindCategory, string> = {
  movement: 'Movement',
  combat: 'Combat',
  interface: 'Interface',
  special: 'Special'
};

const actionLabels: Record<string, string> = {
  forward: 'Move Forward',
  backward: 'Move Backward',
  left: 'Move Left',
  right: 'Move Right',
  jump: 'Jump',
  crouch: 'Crouch',
  primary_fire: 'Primary Fire',
  secondary_fire: 'Secondary Fire',
  reload: 'Reload',
  melee: 'Melee Attack',
  grenade: 'Throw Grenade',
  inventory: 'Open Inventory',
  map: 'Open Map',
  chat: 'Open Chat',
  scoreboard: 'Scoreboard',
  pause: 'Pause Game',
  ability_1: 'Ability 1',
  ability_2: 'Ability 2',
  ultimate: 'Ultimate Ability',
  interact: 'Interact'
};

export function KeybindSettings() {
  const { keybinds, setKeybind, resetToDefaults } = useKeybinds();
  const [editingKey, setEditingKey] = useState<{ category: KeybindCategory; action: string } | null>(null);

  const handleKeyEdit = (category: KeybindCategory, action: string) => {
    setEditingKey({ category, action });
  };

  const handleKeyCapture = (event: React.KeyboardEvent) => {
    if (!editingKey) return;
    
    event.preventDefault();
    const key = event.key === ' ' ? 'Space' : event.key;
    setKeybind(editingKey.category, editingKey.action, key);
    setEditingKey(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-primary">Keybind Settings</h3>
        <UIButton onClick={resetToDefaults} variant="ghost">
          Restore Defaults
        </UIButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(Object.keys(keybinds) as KeybindCategory[]).map((category) => (
          <Panel key={category} title={categoryLabels[category]}>
            <div className="space-y-3">
              {Object.entries(keybinds[category]).map(([action, key]) => (
                <div key={action} className="flex justify-between items-center">
                  <span className="text-sm text-onSurface">
                    {actionLabels[action] || action}
                  </span>
                  <button
                    onClick={() => handleKeyEdit(category, action)}
                    onKeyDown={editingKey?.category === category && editingKey?.action === action ? handleKeyCapture : undefined}
                    className={`px-3 py-1 text-xs rounded border ${
                      editingKey?.category === category && editingKey?.action === action
                        ? 'border-primary bg-primary/20 text-primary'
                        : 'border-border bg-surface text-onSurface hover:border-primary/50'
                    }`}
                    tabIndex={editingKey?.category === category && editingKey?.action === action ? 0 : -1}
                  >
                    {editingKey?.category === category && editingKey?.action === action ? 'Press key...' : key}
                  </button>
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
