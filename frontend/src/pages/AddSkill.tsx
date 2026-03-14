import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from '@mui/material';
import { api, type Skill, LEVELS } from '../api';

interface AddSkillProps {
  onAdded?: () => void;
}

export default function AddSkill({ onAdded }: AddSkillProps) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillId, setSkillId] = useState('');
  const [level, setLevel] = useState<string>(LEVELS[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    api<{ items: Skill[] }>('/skills')
      .then((data) => setSkills(data.items))
      .catch(() => setSkills([]));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillId) {
      setMessage({ type: 'error', text: 'Select a skill.' });
      return;
    }
    setMessage(null);
    setLoading(true);
    try {
      await api('/me/skills', {
        method: 'POST',
        body: JSON.stringify({
          skill_id: skillId,
          level,
          validation_method: 'SelfAssessment',
        }),
      });
      setMessage({ type: 'success', text: 'Skill added.' });
      setSkillId('');
      onAdded?.();
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to add skill.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Typography variant="h5" gutterBottom>Add skill</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Select a skill and your proficiency level. (Stub: POST will fail until DB is wired.)
      </Typography>
      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="skill-label">Skill</InputLabel>
              <Select
                labelId="skill-label"
                value={skillId}
                label="Skill"
                onChange={(e) => setSkillId(e.target.value)}
              >
                <MenuItem value="">— Select skill —</MenuItem>
                {skills.map((s) => (
                  <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="level-label">Level</InputLabel>
              <Select
                labelId="level-label"
                value={level}
                label="Level"
                onChange={(e) => setLevel(e.target.value)}
              >
                {LEVELS.map((l) => (
                  <MenuItem key={l} value={l}>{l}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Adding…' : 'Add skill'}
            </Button>
          </form>
          {message && (
            <Alert severity={message.type} sx={{ mt: 2 }}>
              {message.text}
            </Alert>
          )}
        </CardContent>
      </Card>
    </>
  );
}
