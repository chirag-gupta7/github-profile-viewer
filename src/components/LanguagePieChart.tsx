import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface LanguagePieChartProps {
  languageCounts: Record<string, number>;
}

export default function LanguagePieChart({ languageCounts }: LanguagePieChartProps) {
  const labels = Object.keys(languageCounts);
  const values = Object.values(languageCounts);

  if (!labels.length) {
    return <p className="empty-repos">No language data available.</p>;
  }

  return (
    <div className="panel chart-panel">
      <h3>Language Distribution</h3>
      <Pie
        data={{
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: ['#58a6ff', '#3fb950', '#f0883e', '#d2a8ff', '#db61a2', '#8b949e'],
            },
          ],
        }}
        options={{
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#c9d1d9' },
            },
          },
        }}
      />
    </div>
  );
}
