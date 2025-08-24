import React, { Component } from "react";
import type { FormEvent, ChangeEvent } from "react";

type User = {
  name: string;
  email: string;
  password: string;
  address: string;
};

type State = {
  email: string;
  password: string;
  message: string;
};

export default class Login extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  private isUser = (x: unknown): x is User => {
    if (typeof x !== "object" || x === null) return false;
    const r = x as Record<string, unknown>;
    return (
      typeof r.name === "string" &&
      typeof r.email === "string" &&
      typeof r.password === "string" &&
      typeof r.address === "string"
    );
  };

  private getUsers = (): User[] => {
    try {
      const raw = localStorage.getItem("users");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(this.isUser) : [];
    } catch {
      return [];
    }
  };

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { email, password } = this.state;

    // Validate không để trống
    if (!email || !password) {
      this.setState({ message: "Email và mật khẩu không được để trống" });
      return;
    }

    // Kiểm tra dữ liệu với localStorage
    const users = this.getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    this.setState({
      message: user ? "Đăng nhập thành công" : "Đăng nhập thất bại",
    });
  };

  render() {
    const { email, password, message } = this.state;

    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h2>Đăng nhập</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
              style={{ width: "100%", padding: "5px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Mật khẩu:</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
              style={{ width: "100%", padding: "5px" }}
            />
          </div>

          <button type="submit" style={{ padding: "5px 10px" }}>
            Đăng nhập
          </button>
        </form>

        {message && <p style={{ marginTop: "15px" }}>{message}</p>}
      </div>
    );
  }
}
