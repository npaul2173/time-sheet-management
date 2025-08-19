import { useState } from 'react';
import { Burger, Button, Drawer, Group, Stack, Title } from '@mantine/core';
import { useAuth } from '@/context/authContext';

export default function AppLayout() {
  const [opened, setOpened] = useState(false);
  const { logout } = useAuth();

  return (
    <>
      {/* HEADER */}
      <header
        style={{
          height: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 1rem',
          borderBottom: '1px solid var(--mantine-color-gray-3)',
        }}
      >
        <Group>
          <Burger
            opened={opened}
            onClick={() => setOpened((o) => !o)}
            aria-label="Toggle navigation"
          />
          <Title order={4}>My App</Title>
        </Group>

        <Group>
          <Button variant="light" onClick={() => logout()}>
            Login
          </Button>
        </Group>
      </header>

      {/* DRAWER */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        padding="md"
        size="xs"
        title="Navigation"
      >
        <Stack>
          <Button variant="subtle" fullWidth>
            Home
          </Button>
          <Button variant="subtle" fullWidth>
            Profile
          </Button>
          <Button variant="subtle" fullWidth>
            Settings
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
