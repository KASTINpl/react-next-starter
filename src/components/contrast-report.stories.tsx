import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContrastReport } from "./contrast-report";

const meta = {
  title: "Desk/Contrast report",
  component: ContrastReport,
} satisfies Meta<typeof ContrastReport>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Maximum: Story = { args: { ratio: 21 } };
export const BelowAA: Story = { args: { ratio: 4.4999 } };
export const Identical: Story = { args: { ratio: 1 } };
