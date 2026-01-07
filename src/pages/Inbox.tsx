import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Filter,
  Send,
  MoreVertical,
  User,
  Tag,
  CheckCircle,
  Clock,
  MessageSquare,
  Zap,
  StickyNote,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  ConversationThread,
  ThreadStatus,
  Channel,
  Message,
  getEnrichedThreads,
  mockMessages,
} from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';

const statusColors: Record<ThreadStatus, string> = {
  new: 'bg-status-new text-primary-foreground',
  open: 'bg-status-open text-accent-foreground',
  pending: 'bg-status-pending text-warning-foreground',
  closed: 'bg-status-closed text-muted-foreground',
};

const statusLabels: Record<ThreadStatus, string> = {
  new: 'New',
  open: 'Open',
  pending: 'Pending',
  closed: 'Closed',
};

const channelIcons: Record<Channel, string> = {
  whatsapp: '📱',
  instagram: '📷',
  facebook: '👤',
  email: '✉️',
  website: '🌐',
};

const channelColors: Record<Channel, string> = {
  whatsapp: 'bg-channel-whatsapp/10 text-channel-whatsapp',
  instagram: 'bg-channel-instagram/10 text-channel-instagram',
  facebook: 'bg-channel-facebook/10 text-channel-facebook',
  email: 'bg-channel-email/10 text-channel-email',
  website: 'bg-channel-website/10 text-channel-website',
};

function ThreadListItem({
  thread,
  isActive,
  onClick,
}: {
  thread: ConversationThread;
  isActive: boolean;
  onClick: () => void;
}) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className={cn('thread-item', isActive && 'active')}
      onClick={onClick}
    >
      <Avatar className="w-10 h-10 flex-shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
          {thread.contact ? getInitials(thread.contact.name) : 'UN'}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-medium truncate">{thread.contact?.name || 'Unknown'}</span>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {formatDistanceToNow(thread.lastMessageAt, { addSuffix: false })}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn('channel-badge text-xs', channelColors[thread.channel])}>
            {channelIcons[thread.channel]}
          </span>
          <p className="text-sm text-muted-foreground truncate flex-1">
            {thread.lastMessage?.body || 'No messages'}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="secondary" className={cn('text-xs', statusColors[thread.status])}>
            {statusLabels[thread.status]}
          </Badge>
          {thread.unreadCount > 0 && (
            <Badge className="bg-primary text-primary-foreground text-xs">
              {thread.unreadCount}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isOutbound = message.direction === 'outbound';

  return (
    <div className={cn('flex', isOutbound ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[70%] rounded-2xl px-4 py-3',
          isOutbound
            ? 'bg-primary text-primary-foreground rounded-br-md'
            : 'bg-muted rounded-bl-md'
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message.body}</p>
        <div
          className={cn(
            'flex items-center gap-2 mt-1 text-xs',
            isOutbound ? 'text-primary-foreground/70' : 'text-muted-foreground'
          )}
        >
          <span>
            {new Date(message.createdAt).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </span>
          {isOutbound && (
            <span className="flex items-center gap-1">
              {message.deliveryStatus === 'sent' && <CheckCircle className="w-3 h-3" />}
              {message.deliveryStatus === 'queued' && <Clock className="w-3 h-3" />}
              {message.deliveryStatus}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InboxPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ThreadStatus | 'all'>('all');
  const [channelFilter, setChannelFilter] = useState<Channel | 'all'>('all');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const threads = useMemo(() => getEnrichedThreads(), []);

  const filteredThreads = useMemo(() => {
    return threads.filter((thread) => {
      if (statusFilter !== 'all' && thread.status !== statusFilter) return false;
      if (channelFilter !== 'all' && thread.channel !== channelFilter) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = thread.contact?.name.toLowerCase().includes(query);
        const matchesMessage = thread.lastMessage?.body.toLowerCase().includes(query);
        if (!matchesName && !matchesMessage) return false;
      }
      return true;
    });
  }, [threads, statusFilter, channelFilter, searchQuery]);

  const selectedThread = useMemo(() => {
    if (!selectedThreadId) return filteredThreads[0] || null;
    return threads.find((t) => t.id === selectedThreadId) || null;
  }, [selectedThreadId, threads, filteredThreads]);

  const threadMessages = useMemo(() => {
    if (!selectedThread) return [];
    return mockMessages.filter((m) => m.threadId === selectedThread.id);
  }, [selectedThread]);

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    // In a real app, this would send the message via API
    console.log('Sending reply:', replyText);
    setReplyText('');
  };

  return (
    <div className="h-screen flex">
      {/* Thread List */}
      <div className="w-96 border-r border-border flex flex-col bg-card">
        {/* Search & Filters */}
        <div className="p-4 border-b border-border space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 input-focus"
            />
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
              <SelectTrigger className="flex-1 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={channelFilter} onValueChange={(v) => setChannelFilter(v as typeof channelFilter)}>
              <SelectTrigger className="flex-1 h-9">
                <SelectValue placeholder="Channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Channels</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="website">Website</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Thread List */}
        <div className="flex-1 overflow-y-auto">
          {filteredThreads.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-4">
              <MessageSquare className="w-12 h-12 mb-4 opacity-50" />
              <p>No conversations found</p>
            </div>
          ) : (
            filteredThreads.map((thread) => (
              <ThreadListItem
                key={thread.id}
                thread={thread}
                isActive={selectedThread?.id === thread.id}
                onClick={() => setSelectedThreadId(thread.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* Conversation Detail */}
      {selectedThread ? (
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-primary/10 text-primary font-medium">
                  {selectedThread.contact?.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">{selectedThread.contact?.name}</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={cn('channel-badge', channelColors[selectedThread.channel])}>
                    {channelIcons[selectedThread.channel]} {selectedThread.channel}
                  </span>
                  <span>•</span>
                  <span>{selectedThread.contact?.phone || selectedThread.contact?.email}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue={selectedThread.status}>
                <SelectTrigger className="w-32 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" /> Assign
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Tag className="w-4 h-4 mr-2" /> Add Tag
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <StickyNote className="w-4 h-4 mr-2" /> Internal Note
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <CheckCircle className="w-4 h-4 mr-2" /> Mark as Closed
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-background">
            {threadMessages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>

          {/* Reply Box */}
          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="flex-shrink-0">
                <Zap className="w-4 h-4" />
              </Button>
              <Textarea
                placeholder="Type your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[60px] resize-none input-focus"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendReply();
                  }
                }}
              />
              <Button
                className="flex-shrink-0 h-auto"
                onClick={handleSendReply}
                disabled={!replyText.trim()}
              >
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Select a conversation to view</p>
          </div>
        </div>
      )}
    </div>
  );
}
