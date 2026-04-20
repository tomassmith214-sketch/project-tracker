import { motion } from 'framer-motion';
import { formatDate } from '../../../lib/formatDate';
import type { ChangeLog } from '../../../types';

interface HistoryTimelineProps {
  logs: ChangeLog[];
}

const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  description: 'Description',
  status: 'Status',
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

export function HistoryTimeline({ logs }: HistoryTimelineProps) {
  if (logs.length === 0) {
    return <p className="py-4 text-sm text-gray-400">No changes recorded yet.</p>;
  }

  return (
    <motion.ol
      className="relative ml-3 space-y-6 border-l border-gray-200"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {logs.map((log) => (
        <motion.li key={log.id} variants={item} className="ml-6">
          <span className="absolute -left-2 mt-1 h-3.5 w-3.5 rounded-full border-2 border-blue-500 bg-white" />
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-gray-800">{FIELD_LABELS[log.fieldName] ?? log.fieldName} changed</span>
              <span className="whitespace-nowrap text-xs text-gray-400">{formatDate(log.changedAt)}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="max-w-[180px] truncate rounded border border-red-100 bg-red-50 px-2 py-0.5 text-red-600 line-through">
                {log.oldValue ?? '—'}
              </span>
              <span className="text-gray-400">→</span>
              <span className="max-w-[180px] truncate rounded border border-green-100 bg-green-50 px-2 py-0.5 text-green-700">
                {log.newValue ?? '—'}
              </span>
            </div>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
