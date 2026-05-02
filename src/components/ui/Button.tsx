"use client";

import { Button as HeroButton, type ButtonProps as HeroButtonProps } from "@heroui/react";
import type { ReactNode } from "react";

interface ButtonProps extends Omit<HeroButtonProps, "children"> {
  children: ReactNode;
}

export const Button = ({ children, ...props }: ButtonProps) => (
  <HeroButton {...props}>{children}</HeroButton>
);
