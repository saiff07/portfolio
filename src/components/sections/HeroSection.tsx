import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
// import { TerminalWindow } from '../ui/TerminalWindow';
import { RotatingTerminalWindow } from '../ui/RotatingTerminalWindow';
import type { TerminalTab } from '../ui/RotatingTerminalWindow';

const backendTerminalTabs: TerminalTab[] = [
  {
    id: 'webhook',
    label: 'payment_webhook.ts',
    command: 'ts-node src/services/payment.service.ts',
    output: `// Payment Gateway Webhook Handling & State Verification
export async function processPaymentWebhook(event: WebhookEvent) {
  const transaction = await db.transaction.findById(event.transactionId);
  if (!transaction || transaction.status === 'SUCCESS') return;

  const verified = await paymentGateway.verifySignature(event);
  if (verified && event.status === 'PAID') {
    await db.transaction.updateStatus(transaction.id, 'COMPLETED');
    await queue.publish('payment.credited', { userId: transaction.userId });
    return { status: 200, message: 'Transaction state updated' };
  }
}`,
  },
  {
    id: 'queue',
    label: 'queue_worker.ts',
    command: 'node dist/workers/queue.js',
    output: `// RabbitMQ Async Queue Worker for Booking Workflows
channel.consume('booking_queue', async (msg) => {
  if (!msg) return;
  const bookingData = JSON.parse(msg.content.toString());
  
  try {
    await processBooking(bookingData);
    channel.ack(msg);
    console.log(\`[ACK] Booking \\\${bookingData.id} processed\`);
  } catch (err) {
    channel.nack(msg, false, true); // Requeue with backoff
  }
});`,
  },
  {
    id: 'socket',
    label: 'socket.ts',
    command: 'ts-node src/sockets/call.handler.ts',
    output: `// Socket.IO Handler for Real-Time Call Events & Signal Flow
io.on('connection', (socket) => {
  socket.on('call:initiate', async ({ roomId, targetUserId }) => {
    const activeCall = await calls.createSession(roomId, socket.id);
    socket.join(roomId);
    
    socket.to(targetUserId).emit('call:incoming', {
      roomId,
      callerId: socket.id,
      sdpOffer: activeCall.offer
    });
  });

  socket.on('call:ice-candidate', ({ roomId, candidate }) => {
    socket.to(roomId).emit('call:ice-candidate', { candidate });
  });
});`,
  },
  {
    id: 'deploy',
    label: 'deployment.yml',
    command: 'cat .github/workflows/deploy.yml',
    output: `# GitHub Actions Production Deployment Workflow
name: Production CD
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy Backend Service via SSH
        uses: appleboy/ssh-action@master
        with:
          host: \\\${{ secrets.EC2_HOST }}
          username: \\\${{ secrets.EC2_USER }}
          key: \\\${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /var/www/backend
            git pull origin main
            npm install --production
            pm2 restart backend-api`,
  },
];

export const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 3);
    }, 4500); // Cycle every 4.5 seconds (holds each for ~4-5 seconds)
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Ambient background glow effects */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 animate-fade-in-up">
              <Badge variant="emerald" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
                Available for Backend Roles
              </Badge>
            </div>

            {/* Main Headline */}
            <div className="space-y-3 animate-fade-in-up animation-delay-100">
              <span className="font-mono text-sm text-cyan-400 font-semibold tracking-wide">
                Hi, I'm {personalInfo.name} 👋
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-[1.2]">
                Building{' '}
                <span className="relative inline-block text-left">
                  <span className="invisible select-none pointer-events-none">maintainable</span>
                  {['reliable', 'scalable', 'maintainable'].map((word, idx) => (
                    <span
                      key={word}
                      className={`absolute left-0 top-0 transition-all duration-700 ease-in-out ${
                        idx === currentIndex
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-[6px] pointer-events-none'
                      } bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent`}
                    >
                      {word}
                    </span>
                  ))}
                </span>{' '}
                backend systems.
              </h1>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Preview - KEEP EXACTLY HERE */}
          <div className="lg:col-span-5 animate-fade-in-up animation-delay-300">
            <div className="relative">
              {/* Subtle background glow card */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl blur-xl opacity-25" />
              {/* Commented out previous terminal implementation to preserve it
              <TerminalWindow
                title="zsh ~ backend-service"
                tabs={backendTerminalTabs}
                className="relative z-10"
              />
              */}
              <RotatingTerminalWindow
                title="zsh ~ backend-service"
                tabs={backendTerminalTabs}
                className="relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
