import { useEffect, useState } from 'react';
import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  Typography,
} from '@mui/material';
import { api } from '../api';

export default function Reports() {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    api<unknown>('/reports/skill-gaps')
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load'); });
    return () => { cancelled = true; };
  }, []);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (data === null) return <CircularProgress />;

  return (
    <>
      <Typography variant="h5" gutterBottom>Reports</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Skill gaps (stub: empty until data exists).
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Skill gaps</Typography>
          <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: '0.85rem', overflow: 'auto' }}>
            {JSON.stringify(data, null, 2)}
          </Typography>
        </CardContent>
      </Card>
    </>
  );
}
