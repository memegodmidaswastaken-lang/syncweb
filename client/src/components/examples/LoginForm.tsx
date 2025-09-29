import LoginForm from "../LoginForm";

export default function LoginFormExample() {
  return (
    <LoginForm
      onLogin={(username, password, isAdmin) => {
        console.log("Login:", { username, isAdmin });
      }}
    />
  );
}
