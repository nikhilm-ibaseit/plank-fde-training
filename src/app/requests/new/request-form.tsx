"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { createRequestAction } from "./actions";

export function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    createRequestAction,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="Brief summary of the request"
          required
        />
        {state?.errors?.title && (
          <p className="text-sm text-destructive">{state.errors.title[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="details" className="text-sm font-medium">
          Details
        </label>
        <Textarea
          id="details"
          name="details"
          placeholder="Describe what you need"
          rows={5}
          required
        />
        {state?.errors?.details && (
          <p className="text-sm text-destructive">{state.errors.details[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="team" className="text-sm font-medium">
          Team
        </label>
        <NativeSelect id="team" name="team" required>
          <option value="">Select a team</option>
          <option value="operations">Operations</option>
          <option value="finance">Finance</option>
          <option value="support">Support</option>
          <option value="engineering">Engineering</option>
        </NativeSelect>
        {state?.errors?.team && (
          <p className="text-sm text-destructive">{state.errors.team[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="priority" className="text-sm font-medium">
          Priority
        </label>
        <NativeSelect id="priority" name="priority" required>
          <option value="">Select priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </NativeSelect>
        {state?.errors?.priority && (
          <p className="text-sm text-destructive">{state.errors.priority[0]}</p>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Submitting..." : "Submit request"}
      </Button>
    </form>
  );
}
