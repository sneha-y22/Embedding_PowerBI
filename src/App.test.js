// src/App.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

// Mock powerbi-client-react
jest.mock("powerbi-client-react", () => ({
  PowerBIEmbed: ({ embedConfig, eventHandlers, getEmbeddedComponent }) => {
    // Simulate giving back a mock embedded report instance
    getEmbeddedComponent && getEmbeddedComponent({ mock: "report" });

    // Expose config for assertions
    return (
      <div
        data-testid="powerbi-embed"
        data-config={JSON.stringify(embedConfig)}
      >
        Mock PowerBI Embed
      </div>
    );
  },
}));

// Mock models from powerbi-client
jest.mock("powerbi-client", () => ({
  models: {
    TokenType: { Aad: "Aad" },
    BackgroundType: { Transparent: "Transparent" },
  },
}));

describe("Power BI Embed Component", () => {
  test("renders PowerBIEmbed with correct config", () => {
    render(<App />);

    const embedDiv = screen.getByTestId("powerbi-embed");
    expect(embedDiv).toBeInTheDocument();

    const config = JSON.parse(embedDiv.dataset.config);

    // Basic assertions
    expect(config.type).toBe("report");
    expect(config.id).toBe("d4103c31-ae2f-4852-a5ab-8a858eb46186");

    // Token type
    expect(config.tokenType).toBe("Aad");

    // Background setting
    expect(config.settings.background).toBe("Transparent");
  });

  test("calls getEmbeddedComponent with mock report", () => {
    render(<App />);

    // window.report should be attached by getEmbeddedComponent
    expect(window.report).toEqual({ mock: "report" });
  });
});
