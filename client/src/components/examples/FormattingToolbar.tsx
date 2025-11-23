import { FormattingToolbar } from "../FormattingToolbar";

export default function FormattingToolbarExample() {
  return (
    <FormattingToolbar onFormat={(format) => console.log("Format:", format)} />
  );
}
