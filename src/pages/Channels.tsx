import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, Settings, ExternalLink } from 'lucide-react';
import { mockChannelConnections, Channel } from '@/data/mockData';
import { cn } from '@/lib/utils';

const channelConfig: Record<
  Channel,
  {
    name: string;
    icon: string;
    color: string;
    description: string;
    setupUrl?: string;
  }
> = {
  whatsapp: {
    name: 'WhatsApp Business',
    icon: '📱',
    color: 'bg-channel-whatsapp',
    description: 'Connect your WhatsApp Business account to receive and send messages',
    setupUrl: 'https://business.whatsapp.com/',
  },
  instagram: {
    name: 'Instagram Direct',
    icon: '📷',
    color: 'bg-channel-instagram',
    description: 'Connect your Instagram Business account for DM automation',
    setupUrl: 'https://business.instagram.com/',
  },
  facebook: {
    name: 'Facebook Messenger',
    icon: '👤',
    color: 'bg-channel-facebook',
    description: 'Connect your Facebook Page to handle Messenger conversations',
    setupUrl: 'https://business.facebook.com/',
  },
  email: {
    name: 'Email',
    icon: '✉️',
    color: 'bg-channel-email',
    description: 'Connect your email inbox to manage email conversations',
  },
  website: {
    name: 'Website Chat',
    icon: '🌐',
    color: 'bg-channel-website',
    description: 'Add a chat widget to your website for real-time support',
  },
};

const statusConfig = {
  connected: {
    label: 'Connected',
    color: 'bg-success text-success-foreground',
    icon: Check,
  },
  pending: {
    label: 'Pending',
    color: 'bg-warning text-warning-foreground',
    icon: Settings,
  },
  disconnected: {
    label: 'Disconnected',
    color: 'bg-muted text-muted-foreground',
    icon: X,
  },
};

export default function ChannelsPage() {
  const channels = mockChannelConnections;

  return (
    <div className="p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Channels</h1>
        <p className="text-muted-foreground mt-1">
          Connect and manage your messaging channels
        </p>
      </div>

      <div className="space-y-4">
        {Object.entries(channelConfig).map(([channelKey, config]) => {
          const connection = channels.find((c) => c.channel === channelKey);
          const status = connection?.status || 'disconnected';
          const statusInfo = statusConfig[status];
          const StatusIcon = statusInfo.icon;

          return (
            <Card key={channelKey}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
                        config.color + '/10'
                      )}
                    >
                      {config.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {config.name}
                        <Badge className={cn('text-xs', statusInfo.color)}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="mt-1">{config.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {status === 'connected' ? (
                      <>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </Button>
                        <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                          Disconnect
                        </Button>
                      </>
                    ) : status === 'pending' ? (
                      <Button size="sm">
                        Complete Setup
                      </Button>
                    ) : (
                      <Button size="sm">
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              {connection && status === 'connected' && Object.keys(connection.externalIds).length > 0 && (
                <CardContent className="pt-0">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-sm font-medium mb-2">Connection Details</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {Object.entries(connection.externalIds).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="font-mono">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
              {config.setupUrl && status !== 'connected' && (
                <CardContent className="pt-0">
                  <a
                    href={config.setupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    Setup instructions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Widget Code Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Website Widget Code</CardTitle>
          <CardDescription>
            Add this code to your website to enable the chat widget
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-sidebar text-sidebar-foreground rounded-lg p-4 font-mono text-sm overflow-x-auto">
            <pre>{`<script>
  (function(w,d,s,l,i){w[l]=w[l]||[];
  w[l].push({'assistio.start': new Date().getTime(),event:'assistio.js'});
  var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
  j.async=true;j.src='https://widget.assistio.io/v1/widget.js';
  f.parentNode.insertBefore(j,f);
  })(window,document,'script','assistioLayer','YOUR_WIDGET_ID');
</script>`}</pre>
          </div>
          <Button variant="outline" className="mt-4">
            Copy Code
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
