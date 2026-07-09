import PhoneFrame from '../../components/ui/PhoneFrame.jsx';
import { notifications } from '../../mock/db.js';

// US-16 (AI overdue) + US-17 (relationship reminders).
export default function MrNotifications() {
  return (
    <PhoneFrame title="Notifications">
      <div className="space-y-2">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-center gap-3 rounded-xl border border-line bg-white p-3 text-sm text-ink">
            <span className="text-lg">{n.icon}</span>
            <span>{n.text}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
