import { useState } from 'react';
import {
  AppBar,
  Box,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from '@mui/material';
import PsychologyIcon from '@mui/icons-material/Psychology';
import MySkills from './pages/MySkills';
import Framework from './pages/Framework';
import AddSkill from './pages/AddSkill';
import Reports from './pages/Reports';

type TabId = 'my-skills' | 'framework' | 'add-skill' | 'reports';

export default function App() {
  const [tab, setTab] = useState<TabId>('my-skills');

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <PsychologyIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
            Skill Matrix
          </Typography>
          <Tabs
            value={tab}
            onChange={(_, v: TabId) => setTab(v)}
            textColor="inherit"
            indicatorColor="secondary"
          >
            <Tab label="My skills" value="my-skills" />
            <Tab label="Framework" value="framework" />
            <Tab label="Add skill" value="add-skill" />
            <Tab label="Reports" value="reports" />
          </Tabs>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
        {tab === 'my-skills' && <MySkills />}
        {tab === 'framework' && <Framework />}
        {tab === 'add-skill' && <AddSkill onAdded={() => setTab('my-skills')} />}
        {tab === 'reports' && <Reports />}
      </Box>
    </Box>
  );
}
