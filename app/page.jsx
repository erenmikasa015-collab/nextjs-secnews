import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Tools we mention</h1>
      <p>Readers asked for hands-on tools mentioned in our coverage.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Use responsibly and read the terms.</small></p>
    </main>
  );
}
