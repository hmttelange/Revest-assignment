'use client';

import { Paper, Typography } from '@mui/material';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';

export default function SubmissionsPage() {
  const [submissions] = useLocalStorage<Array<{ id: string; submittedAt: string; data: Record<string, string> }>>(
    'form_submissions',
    [],
  );

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Local Form Submissions
      </Typography>
      {submissions.length === 0 ? (
        <Typography color="text.secondary">No submissions saved locally yet.</Typography>
      ) : (
        submissions.map((s) => (
          <Paper key={s.id} variant="outlined" sx={{ p: 2, mb: 2 }}>
            <Typography variant="caption">{s.submittedAt}</Typography>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(s.data, null, 2)}</pre>
          </Paper>
        ))
      )}
    </Paper>
  );
}
