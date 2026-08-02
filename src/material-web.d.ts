import type * as React from "react";

type CustomElementProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement> & {
    href?: string;
    target?: string;
    rel?: string;
    inset?: boolean;
    slot?: string;
  },
  HTMLElement
>;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "md-text-button": CustomElementProps;
      "md-filled-tonal-button": CustomElementProps;
      "md-divider": CustomElementProps;
      "md-icon": CustomElementProps;
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "md-text-button": CustomElementProps;
      "md-filled-tonal-button": CustomElementProps;
      "md-divider": CustomElementProps;
      "md-icon": CustomElementProps;
    }
  }
}

declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "md-text-button": CustomElementProps;
      "md-filled-tonal-button": CustomElementProps;
      "md-divider": CustomElementProps;
      "md-icon": CustomElementProps;
    }
  }
}
