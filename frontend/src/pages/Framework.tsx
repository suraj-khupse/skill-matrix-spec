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
import { api, type Category, type Skill } from '../api';

export default function Framework() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [skills, setSkills] = useState<Skill[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    Promise.all([
      api<{ items: Category[] }>('/categories'),
      api<{ items: Skill[] }>('/skills'),
    ])
      .then(([catData, skillData]) => {
        if (!cancelled) {
          setCategories(catData.items);
          setSkills(skillData.items);
        }
      })
      .catch((e) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load'); });
    return () => { cancelled = true; };
  }, []);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (categories === null || skills === null) return <CircularProgress />;

  return (
    <>
      <Typography variant="h5" gutterBottom>Skill framework</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Categories and skills you can add to your profile.
      </Typography>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Categories</Typography>
          {categories.length === 0 ? (
            <Typography color="text.secondary">No categories. Seed the DB (see RUN.md).</Typography>
          ) : (
            <List dense>
              {categories.map((c) => (
                <ListItem key={c.id}>
                  <ListItemText primary={c.name} secondary={c.description} />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Skills</Typography>
          {skills.length === 0 ? (
            <Typography color="text.secondary">No skills. Seed the DB.</Typography>
          ) : (
            <List dense>
              {skills.map((s) => (
                <ListItem key={s.id}>
                  <ListItemText primary={s.name} secondary={s.definition} />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </>
  );
}
