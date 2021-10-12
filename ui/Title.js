import tw, { styled, css, theme } from 'twin.macro'

const Title = styled.h1(() => [
  tw`text-6xl tracking-tight`,
  tw`md:(text-7xl)`,
  css`
    @supports (-webkit-text-stroke: 1px black) {
      -webkit-text-fill-color: transparent;
      -webkit-text-stroke-width: 2px;
      -webkit-text-stroke-color: ${theme`colors.gray.700`};
    }
    &::selection {
      background: ${theme`colors.highlight`};
    }
    &:-moz-selection {
      background: ${theme`colors.highlight`};
    }
  `,
])

export default Title
