// Lightweight **bold** markdown parser for trusted, internally-authored copy in data.ts.
// No markdown library, no dangerouslySetInnerHTML — just splits on `**...**` and wraps matches in <strong>.
const RichText = ({ text }: { text: string }) => {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, index) =>
        // Odd indices are always the captured bold groups from the regex split.
        index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
      )}
    </>
  );
};

export default RichText;
