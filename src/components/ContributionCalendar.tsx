import type { ContributionDay } from '../types';

interface ContributionCalendarProps {
  contributions: ContributionDay[];
}

const levels = ['level-0', 'level-1', 'level-2', 'level-3', 'level-4'];

export default function ContributionCalendar({ contributions }: ContributionCalendarProps) {
  const recent = contributions.slice(-140);

  return (
    <section className="panel calendar-panel">
      <h3>Contribution Calendar</h3>
      {!recent.length ? (
        <p className="empty-repos">No contribution data available.</p>
      ) : (
        <div className="calendar-grid">
          {recent.map((day) => (
            <div
              key={day.date}
              className={`day-cell ${levels[Math.max(0, Math.min(4, day.level))]}`}
              title={`${day.date}: ${day.count} contributions`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
