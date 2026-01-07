import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Clock, Zap, AlertTriangle } from 'lucide-react';
import { mockTenantSettings } from '@/data/mockData';
import { cn } from '@/lib/utils';

const days = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' },
];

export default function AutomationsPage() {
  const [settings, setSettings] = useState(mockTenantSettings);
  const [escalationInput, setEscalationInput] = useState('');

  const updateBusinessHours = (
    day: string,
    field: 'open' | 'close' | 'enabled',
    value: string | boolean
  ) => {
    setSettings((prev) => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        [day]: {
          ...prev.businessHours[day],
          [field]: value,
        },
      },
    }));
  };

  const addEscalationKeyword = () => {
    if (escalationInput.trim() && !settings.escalationKeywords.includes(escalationInput.trim().toLowerCase())) {
      setSettings((prev) => ({
        ...prev,
        escalationKeywords: [...prev.escalationKeywords, escalationInput.trim().toLowerCase()],
      }));
      setEscalationInput('');
    }
  };

  const removeEscalationKeyword = (keyword: string) => {
    setSettings((prev) => ({
      ...prev,
      escalationKeywords: prev.escalationKeywords.filter((k) => k !== keyword),
    }));
  };

  return (
    <div className="p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Automations</h1>
        <p className="text-muted-foreground mt-1">
          Configure business hours, auto-replies, and escalation rules
        </p>
      </div>

      <div className="space-y-6">
        {/* Business Hours */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Business Hours</CardTitle>
            </div>
            <CardDescription>
              Set your operating hours for each day of the week
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {days.map((day) => (
              <div
                key={day.key}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-lg transition-colors',
                  settings.businessHours[day.key].enabled
                    ? 'bg-muted/50'
                    : 'bg-muted/20'
                )}
              >
                <Switch
                  checked={settings.businessHours[day.key].enabled}
                  onCheckedChange={(v) => updateBusinessHours(day.key, 'enabled', v)}
                />
                <span className="w-28 font-medium">{day.label}</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="time"
                    value={settings.businessHours[day.key].open}
                    onChange={(e) => updateBusinessHours(day.key, 'open', e.target.value)}
                    className="w-32"
                    disabled={!settings.businessHours[day.key].enabled}
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="time"
                    value={settings.businessHours[day.key].close}
                    onChange={(e) => updateBusinessHours(day.key, 'close', e.target.value)}
                    className="w-32"
                    disabled={!settings.businessHours[day.key].enabled}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* After Hours */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                <CardTitle className="text-lg">After Hours Auto-Reply</CardTitle>
              </div>
              <Switch
                checked={settings.afterHoursEnabled}
                onCheckedChange={(v) =>
                  setSettings((prev) => ({ ...prev, afterHoursEnabled: v }))
                }
              />
            </div>
            <CardDescription>
              Automatically respond when customers message outside business hours
            </CardDescription>
          </CardHeader>
          {settings.afterHoursEnabled && (
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Auto-Reply Message</Label>
                  <Textarea
                    value={settings.afterHoursText}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, afterHoursText: e.target.value }))
                    }
                    placeholder="Enter your after-hours message..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Auto-Reply Mode */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Auto-Reply Mode</CardTitle>
            </div>
            <CardDescription>
              Configure how your AI assistant handles incoming messages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'off', label: 'Off', desc: 'No automatic replies' },
                  { value: 'faqs', label: 'FAQs Only', desc: 'Answer from knowledge base' },
                  { value: 'faqs_leadcapture', label: 'FAQs + Lead Capture', desc: 'Answer FAQs and collect info' },
                ].map((mode) => (
                  <div
                    key={mode.value}
                    className={cn(
                      'p-4 rounded-lg border-2 cursor-pointer transition-all',
                      settings.autoReplyMode === mode.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-muted-foreground/30'
                    )}
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        autoReplyMode: mode.value as typeof settings.autoReplyMode,
                      }))
                    }
                  >
                    <p className="font-medium mb-1">{mode.label}</p>
                    <p className="text-sm text-muted-foreground">{mode.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Escalation Keywords */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <CardTitle className="text-lg">Escalation Keywords</CardTitle>
            </div>
            <CardDescription>
              When customers use these words, the conversation will be flagged for human review
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={escalationInput}
                  onChange={(e) => setEscalationInput(e.target.value)}
                  placeholder="Add a keyword..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addEscalationKeyword();
                    }
                  }}
                />
                <Button onClick={addEscalationKeyword}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {settings.escalationKeywords.map((keyword) => (
                  <Badge
                    key={keyword}
                    variant="secondary"
                    className="text-sm cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    onClick={() => removeEscalationKeyword(keyword)}
                  >
                    {keyword} ×
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button size="lg">Save All Settings</Button>
        </div>
      </div>
    </div>
  );
}
