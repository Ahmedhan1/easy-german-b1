import { Component, type ReactNode } from "react";
import { reportError } from "../lib/telemetry";

/** A view that breaks takes neither the menu nor the other views with it. */
export class ViewBoundary extends Component<{ instead: ReactNode; children: ReactNode }, { isBroken: boolean }> {
  override state = { isBroken: false };
  static getDerivedStateFromError() {
    return { isBroken: true };
  }
  override componentDidCatch(error: unknown) {
    reportError(error);
  }
  override render() {
    return this.state.isBroken ? this.props.instead : this.props.children;
  }
}
