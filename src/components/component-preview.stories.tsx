import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ComponentPreview } from "./component-preview";

const meta = {
  title: "Starter/Component preview",
  component: ComponentPreview,
  args: { templateName: "Apple-inspired" },
} satisfies Meta<typeof ComponentPreview>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
