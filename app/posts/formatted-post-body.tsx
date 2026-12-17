function inlineText(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, index) => {
    if (part.startsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function FormattedPostBody({ text }: { text: string }) {
  return text.split("\n\n").map((block, index) => {
    if (block.startsWith("## ")) {
      return <h2 key={index}>{block.slice(3)}</h2>;
    }
    if (block.startsWith("- ")) {
      return (
        <ul key={index}>
          {block.split("\n").map((line) => (
            <li key={line}>{inlineText(line.slice(2))}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{inlineText(block)}</p>;
  });
}
