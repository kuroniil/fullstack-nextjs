"use client";

import { useActionState } from "react";
import { registerUser } from "../actions/users";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { error: "" });
  return (
    <div>
      <h2 className="text-2xl">Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input type="text" name="username" required />
          </label>
        </div>
        <div>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" required />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input type="password" name="confirm-password" required />
          </label>
        </div>
        <button data-testid="register-button" type="submit">
          Register
        </button>
        {state.error && (
          <p data-testid="passwordConfirm-error" style={{ color: "red" }}>
            <span data-testid="username-error">&nbsp;</span>
            {state.error}
          </p>
        )}
      </form>
    </div>
  );
}
