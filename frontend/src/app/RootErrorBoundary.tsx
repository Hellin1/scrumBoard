"use client";
import React from "react";
import Error from "./error";

export default class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <Error error={null} reset={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
