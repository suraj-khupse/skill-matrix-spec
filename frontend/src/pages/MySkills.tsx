import { useEffect, useState } from 'react';
import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { api, type EmployeeSkill } from '../api';

export default function MySkills() {
  const [items, setItems] = useState<EmployeeSkill[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    api<{ items: EmployeeSkill[] }>('/me/skills')
      .then((data) => { if (!cancelled) setItems(data.items); })
      .catch((e) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load'); });
    return () => { cancelled = true; };
  }, []);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (items === null) return <CircularProgress />;

  return (
    <>
      <Typography variant="h5" gutterBottom>My skills</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Skills on your profile (stub: empty until API is wired to a DB).
      </Typography>
      <Card>
        <CardContent>
          {items.length === 0 ? (
            <Typography color="text.secondary">No skills yet. Add one from the Add skill tab.</Typography>
          ) : (
            <List dense>
              {items.map((s) => (
                <ListItem key={s.id} divider>
                  <ListItemText
                    primary={s.skill?.name ?? s.skill_id}
                    secondary={`${s.level} · ${s.validation_method}`}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </>
  );
}
