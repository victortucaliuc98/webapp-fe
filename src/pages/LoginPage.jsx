import { useAuth0 } from '@auth0/auth0-react';
export default function LoginPage() {
    const { loginWithRedirect } = useAuth0();
  return (
    <section className="container py-4">
      <h1>Login</h1>
        <p>Click the following button to login with Auth0:</p>
        <button className="btn btn-primary" onClick={loginWithRedirect}>
          Login with Auth0
        </button>
    </section>
  );
}