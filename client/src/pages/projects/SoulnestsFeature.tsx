export function SoulnestsFeature({ brief = false }: { brief?: boolean }) {
  return (
    <>
      <a className="source-link" href="https://deepmind.google/models/gemini-audio/live-dialogue/#:~:text=At%20Soulnests" target="_blank" rel="noopener noreferrer">Google DeepMind featured Soulnests</a> on its Gemini Audio page.
      {!brief && " In our tests with Gemini 4 Live, people could switch languages mid-conversation and be understood even when they whispered."}
    </>
  );
}
