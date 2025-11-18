import { FormEvent } from "react";
import { Button, Textarea } from "@/components/ui";

type CommentFormProps = {
  value: string;
  placeholder: string;
  disabled: boolean;
  isSubmitting: boolean;
  onChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
};

const CommentForm = ({
  value,
  placeholder,
  disabled,
  isSubmitting,
  onChange,
  onSubmit,
}: CommentFormProps) => {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 mb-6">
      <Textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="bg-dark-3 border border-dark-4 resize-none min-h-[80px]"
      />
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="default"
          disabled={disabled || !value.trim() || isSubmitting}
          className="shad-button_primary"
        >
          {isSubmitting ? "Posting..." : "Post Comment"}
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;


