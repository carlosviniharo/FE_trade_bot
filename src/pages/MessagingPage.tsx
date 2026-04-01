import { FormEvent, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EndpointCard } from '@/components/ui/EndpointCard';
import { Field, Textarea } from '@/components/ui/Fields';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getErrorMessage } from '@/lib/errors';
import { useTelegramMessage, useWhatsappMessage } from '@/features/market/useMarketQueries';

export function MessagingPage() {
  const [message, setMessage] = useState('Trend flip detected on BTCUSDT 15m. Review the entry graph before execution.');
  const [liveMode, setLiveMode] = useState(false);
  const whatsappMutation = useWhatsappMessage();
  const telegramMutation = useTelegramMessage();

  const handleSubmit =
    (channel: 'whatsapp' | 'telegram') => async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!liveMode) return;

      const payload = { message, success: true };
      if (channel === 'whatsapp') {
        await whatsappMutation.mutateAsync(payload);
      } else {
        await telegramMutation.mutateAsync(payload);
      }
    };

  const mutationError = whatsappMutation.error ?? telegramMutation.error;
  const mutationSuccess = whatsappMutation.isSuccess || telegramMutation.isSuccess;

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Messaging"
        badge="Safe by default"
        title="Message delivery templates for your notification endpoints"
        description="The forms are live-capable, but disabled by default so you do not accidentally send messages while shaping the dashboard. Enable live mode only after confirming your backend tokens and recipients."
      />

      <EndpointCard
        title="Delivery safety"
        endpoint="Notifications"
        description="This module is intentionally conservative. It gives you a UI for message composition now, and it can later become an alert center tied to watchlists and strategy rules."
      >
        <label className="flex items-center gap-3 rounded-3xl border border-stroke bg-slate-50/70 p-4">
          <input
            type="checkbox"
            checked={liveMode}
            onChange={(event) => setLiveMode(event.target.checked)}
            className="h-4 w-4 rounded border-stroke text-accent focus:ring-accent"
          />
          <span className="text-sm text-copy">Enable live sends</span>
        </label>
        {mutationSuccess ? <Badge tone="success">Message request sent</Badge> : null}
        {mutationError ? (
          <p className="text-sm text-danger">
            {getErrorMessage(mutationError, 'The message request failed.')}
          </p>
        ) : null}
      </EndpointCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <EndpointCard
          title="WhatsApp composer"
          endpoint="/sendMessageWP/"
          method="POST"
          description="Template for operational alerts, trade-ready entries, or summary notifications."
        >
          <form className="space-y-4" onSubmit={handleSubmit('whatsapp')}>
            <Field label="Message body">
              <Textarea value={message} onChange={(event) => setMessage(event.target.value)} />
            </Field>
            <Button type="submit" disabled={!liveMode || whatsappMutation.isPending}>
              {whatsappMutation.isPending ? 'Sending...' : 'Send to WhatsApp'}
            </Button>
          </form>
        </EndpointCard>

        <EndpointCard
          title="Telegram composer"
          endpoint="/sendMessageTG/"
          method="POST"
          description="Template for signal broadcasts, trend-change alerts, or research snapshots."
        >
          <form className="space-y-4" onSubmit={handleSubmit('telegram')}>
            <Field label="Message body">
              <Textarea value={message} onChange={(event) => setMessage(event.target.value)} />
            </Field>
            <Button type="submit" variant="secondary" disabled={!liveMode || telegramMutation.isPending}>
              {telegramMutation.isPending ? 'Sending...' : 'Send to Telegram'}
            </Button>
          </form>
        </EndpointCard>
      </div>
    </div>
  );
}
