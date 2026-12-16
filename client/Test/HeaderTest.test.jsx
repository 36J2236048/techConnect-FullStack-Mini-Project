import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import React from "react";
import HeaderTest from "../src/Components/HeaderTest";

const renderHeader = (user = null, admin = null) => {
  const store = configureStore({
    reducer: {
      users: (state = { user }) => state,
      admins: (state = { admins: admin }) => state
    }
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <HeaderTest />
      </MemoryRouter>
    </Provider>
  );
};

describe("HeaderTest", () => {

  // Test Case 1: Check Home link
  it("should display the Home link", () => {
    renderHeader();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toBeDefined();
  });

  // Test Case 2: Check Teams link
  it("should display the Teams link", () => {
    renderHeader();

    const teamsLink = screen.getByRole("link", { name: "Teams" });
    expect(teamsLink).toBeDefined();
  });

  // Test Case 3: Check Login link for guest
  it("should display Login when the user is not logged in", () => {
    renderHeader();

    const loginLink = screen.getByRole("link", { name: "Login" });
    expect(loginLink).toBeDefined();
  });

  // Test Case 4: Check student dropdown
  it("should display Profile and My Teams for a student", () => {
    renderHeader({ username: "sara", role: "student" });

    const username = screen.getByText("sara");
    expect(username).toBeDefined();

    fireEvent.click(username);

    expect(screen.getByText("Profile")).toBeDefined();
    expect(screen.getByText("My Teams")).toBeDefined();
  });

it("should display the TechConnect logo", () => {
  renderHeader();

  const logo = screen.getByRole("img");
  expect(logo).toBeDefined("src", expect.stringContaining("techconnect.png"));
});

});
