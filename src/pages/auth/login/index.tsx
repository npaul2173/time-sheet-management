import { Button, PasswordInput, Stack, TextInput } from '@mantine/core';

function Login() {
  return (
    <Stack
      w={400}
      p={30}
      // h={300}
      bg="var(--mantine-color-body)"
      align="stretch"
      justify="center"
      gap="md"
    >
      <TextInput size="xl" label="Email" placeholder="ex:- smithjonas123@gmail.com" />
      <PasswordInput size="xl" label="Password" placeholder="Enter password" />
      <Button size="xl" variant="filled">
        Login
      </Button>
    </Stack>
  );
}

export default Login;
