import React, { Component, createRef } from "react";
import type { FormEvent, ChangeEvent } from "react";


interface User {
  name: string;
  email: string;
  password: string;
  address: string;
}

interface State {
  name: string;
  email: string;
  password: string;
  address: string;
  message: string;
  users: User[];
}

export default class RegisterForm extends Component<object, State> {
  private nameInputRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      address: "",
      message: "",
      users: JSON.parse(localStorage.getItem("users") || "[]"),
    };
  }

  componentDidMount() {
    this.nameInputRef.current?.focus();
  }

  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    this.setState((prev) => ({
      ...prev,
      [name]: value,
    }) as Pick<State, keyof State>);
  };

  handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name, email, password, address, users } = this.state;

    if (!name || !email || !password) {
      this.setState({ message: "Tên, Email và Mật khẩu không được để trống!" });
      return;
    }

    if (users.some((u) => u.email === email)) {
      this.setState({ message: "Email đã tồn tại!" });
      return;
    }

    const newUser: User = { name, email, password, address };
    const newUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(newUsers));

    this.setState({
      name: "",
      email: "",
      password: "",
      address: "",
      message: "Đăng ký tài khoản thành công",
      users: newUsers,
    });

    this.nameInputRef.current?.focus();
  };

  render() {
    const { name, email, password, address, message } = this.state;
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Tên sinh viên"
          value={name}
          onChange={this.handleChange}
          ref={this.nameInputRef}
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={this.handleChange}
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={this.handleChange}
        />
        <br />
        <input
          type="text"
          name="address"
          placeholder="Địa chỉ"
          value={address}
          onChange={this.handleChange}
        />
        <br />
        <button type="submit">Đăng ký</button>
        <p>{message}</p>
      </form>
    );
  }
}
