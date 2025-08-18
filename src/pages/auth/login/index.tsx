import { Button, Stack } from '@mantine/core';

function Login() {
  return (
    <Stack
      w={400}
      p={20}
      h={300}
      bg="var(--mantine-color-body)"
      align="stretch"
      justify="center"
      gap="md"
    >
      <Button variant="filled">1</Button>
      <Button variant="subtle">2</Button>
      <Button variant="light">3</Button>
    </Stack>
  );
}

export default Login;
