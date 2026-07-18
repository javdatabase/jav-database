import React, { PureComponent } from "react";
import styled from "styled-components";

import { White, Red, Black } from "../../themes/colors";
import { fadeIn } from "../../themes/styled";
import { Large, XXLarge } from "../../themes/font";
import {
  recoverFromChunkError,
  isChunkLoadError,
} from "../../helpers/chunk-error-recovery";

const Container = styled.div`
  width: 100%;
  height: 100%;
  padding: 35px clamp(16px, 10vw, 320px);
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;
`;

const Title = styled.h3`
  font-size: ${XXLarge};
  font-weight: bold;
  color: ${Red};
  text-align-center;
  margin-bottom: 50px;
`;

const Content = styled.p`
  font-size: ${Large};
  color: ${White};
  white-space: pre-wrap;
`;

const ReloadButton = styled.button`
  margin-top: 30px;
  padding: 10px 24px;
  font-size: ${Large};
  color: ${Black};
  background: ${White};
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

class ErrorBoundary extends PureComponent {
  constructor(props) {
    super(props);
    this.state = { hasError: false, recovering: false, error: undefined };
  }

  componentDidCatch(error) {
    if (isChunkLoadError(error) && recoverFromChunkError()) {
      // Stale JS chunk from an older deploy — recovery is reloading the
      // page already, so avoid flashing the scary error message.
      this.setState({ hasError: true, recovering: true, error });
      return;
    }
    // eslint-disable-next-line no-console
    console.error(error);
    this.setState({ hasError: true, recovering: false, error });
  }

  render() {
    if (this.state.hasError) {
      if (this.state.recovering) {
        return (
          <Container>
            <Title>Đang tải lại...</Title>
          </Container>
        );
      }
      return (
        <Container>
          <Title>Something went wrong!!!</Title>
          <Content>
            {this.state.error?.stack ||
              this.state.error?.message ||
              String(this.state.error) ||
              "Unknown Error"}
          </Content>
          <ReloadButton onClick={() => window.location.reload()}>
            Reload
          </ReloadButton>
        </Container>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
