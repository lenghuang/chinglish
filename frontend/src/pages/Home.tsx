import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { summarizeText } from "../lib/api";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [input, setInput] = useState("");
  const mutation = useMutation({ mutationFn: summarizeText });

  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 space-y-4">
      <textarea
        className="border rounded-lg p-3 w-full max-w-md"
        placeholder="Enter text to summarize..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <Button
        onClick={() => mutation.mutate(input)}
        disabled={mutation.isPending || !input}
      >
        Summarize
      </Button>

      {mutation.isPending && <p>Loading...</p>}
      {mutation.isSuccess && (
        <p className="text-sm text-gray-700">{mutation.data}</p>
      )}
    </div>
  );
}