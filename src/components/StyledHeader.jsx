import React from "react";
import styled from "styled-components/native";
import typography from "../theme/typography";
import spacing from "../theme/spacing";
import theme from "../theme/colors";

export default function StyledHeader({ eyebrow, title }) {
  return (
    <Wrapper>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title>{title}</Title>
    </Wrapper>
  );
}

const Wrapper = styled.View`
  margin-bottom: ${spacing.lg}px;
`;

const Eyebrow = styled.Text`
  color: ${theme.gold};
  font-size: ${typography.eyebrow.fontSize}px;
  font-weight: ${typography.eyebrow.fontWeight};
  letter-spacing: ${typography.eyebrow.letterSpacing}px;
  margin-bottom: ${spacing.sm}px;
`;

const Title = styled.Text`
  color: ${theme.text};
  font-size: ${typography.sectionTitle.fontSize}px;
  line-height: ${typography.sectionTitle.lineHeight}px;
  font-weight: ${typography.sectionTitle.fontWeight};
  letter-spacing: ${typography.sectionTitle.letterSpacing}px;
`;
