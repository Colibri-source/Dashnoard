import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  BookOpen,
  Zap,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';
import { mockKnowledgeItems, KnowledgeItem } from '@/data/mockData';
import { cn } from '@/lib/utils';

function FAQItem({
  item,
  onEdit,
  onDelete,
}: {
  item: KnowledgeItem;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {item.category}
              </Badge>
              <Badge
                variant={item.active ? 'default' : 'secondary'}
                className={cn(
                  'text-xs',
                  item.active ? 'bg-success' : 'bg-muted'
                )}
              >
                {item.active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <CardTitle className="text-base">{item.question}</CardTitle>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={onEdit}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onDelete}>
              <Trash2 className="w-4 h-4 text-destructive" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{item.answer}</p>
      </CardContent>
    </Card>
  );
}

function ToneSettings() {
  const [voice, setVoice] = useState<'formal' | 'friendly'>('friendly');
  const [doNotSay, setDoNotSay] = useState('unfortunately, I cannot, that\'s not possible');
  const [requiredQuestions, setRequiredQuestions] = useState(
    'How can I help you today?\nIs there anything else you need?'
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Voice & Tone</CardTitle>
          <CardDescription>Configure how your AI assistant communicates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Communication Style</Label>
            <div className="grid grid-cols-2 gap-4">
              <div
                className={cn(
                  'p-4 rounded-lg border-2 cursor-pointer transition-all',
                  voice === 'formal'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground/30'
                )}
                onClick={() => setVoice('formal')}
              >
                <p className="font-medium mb-1">Formal</p>
                <p className="text-sm text-muted-foreground">
                  Professional, polished responses
                </p>
              </div>
              <div
                className={cn(
                  'p-4 rounded-lg border-2 cursor-pointer transition-all',
                  voice === 'friendly'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground/30'
                )}
                onClick={() => setVoice('friendly')}
              >
                <p className="font-medium mb-1">Friendly</p>
                <p className="text-sm text-muted-foreground">
                  Warm, conversational tone
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Do Not Say (one per line)</Label>
            <Textarea
              value={doNotSay}
              onChange={(e) => setDoNotSay(e.target.value)}
              placeholder="Add phrases your AI should avoid..."
              className="min-h-[100px]"
            />
            <p className="text-xs text-muted-foreground">
              These words/phrases will be avoided in AI responses
            </p>
          </div>

          <div className="space-y-3">
            <Label>Required Questions (one per line)</Label>
            <Textarea
              value={requiredQuestions}
              onChange={(e) => setRequiredQuestions(e.target.value)}
              placeholder="Add questions the AI should always ask..."
              className="min-h-[100px]"
            />
            <p className="text-xs text-muted-foreground">
              The AI will try to include these questions in conversations
            </p>
          </div>

          <Button>Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function KnowledgePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<KnowledgeItem | null>(null);
  const [formData, setFormData] = useState({
    type: 'faq',
    category: '',
    question: '',
    answer: '',
    active: true,
  });

  const faqs = mockKnowledgeItems.filter((item) => item.type === 'faq');
  const quickReplies = mockKnowledgeItems.filter((item) => item.type === 'quickreply');

  const filteredFaqs = faqs.filter((item) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });

  const handleEdit = (item: KnowledgeItem) => {
    setEditingItem(item);
    setFormData({
      type: item.type,
      category: item.category,
      question: item.question,
      answer: item.answer,
      active: item.active,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    // In a real app, this would save to the database
    console.log('Saving:', formData);
    setIsDialogOpen(false);
    setEditingItem(null);
    setFormData({ type: 'faq', category: '', question: '', answer: '', active: true });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Knowledge Base</h1>
          <p className="text-muted-foreground mt-1">
            Manage FAQs, quick replies, and AI tone settings
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Item' : 'Add New Item'}</DialogTitle>
              <DialogDescription>
                Add a FAQ or quick reply to your knowledge base
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(v) => setFormData({ ...formData, type: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="faq">FAQ</SelectItem>
                    <SelectItem value="quickreply">Quick Reply</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Pricing, Shipping, Support"
                />
              </div>
              <div className="space-y-2">
                <Label>{formData.type === 'faq' ? 'Question' : 'Trigger'}</Label>
                <Input
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder={formData.type === 'faq' ? 'What do customers often ask?' : 'greeting, transfer_human'}
                />
              </div>
              <div className="space-y-2">
                <Label>Answer / Response</Label>
                <Textarea
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  placeholder="The response to show..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>Active</Label>
                <Switch
                  checked={formData.active}
                  onCheckedChange={(v) => setFormData({ ...formData, active: v })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="faqs">
        <TabsList>
          <TabsTrigger value="faqs" className="gap-2">
            <HelpCircle className="w-4 h-4" />
            FAQs
          </TabsTrigger>
          <TabsTrigger value="quickreplies" className="gap-2">
            <Zap className="w-4 h-4" />
            Quick Replies
          </TabsTrigger>
          <TabsTrigger value="tone" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Tone Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faqs" className="mt-6">
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 input-focus"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredFaqs.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                onEdit={() => handleEdit(item)}
                onDelete={() => console.log('Delete:', item.id)}
              />
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No FAQs found</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="quickreplies" className="mt-6">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trigger</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Response</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quickReplies.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.question}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.category}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{item.answer}</TableCell>
                    <TableCell>
                      <Badge variant={item.active ? 'default' : 'secondary'}>
                        {item.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="tone" className="mt-6">
          <ToneSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
}
