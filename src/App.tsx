import { useState } from "react";
import { type Entry } from "./types/Entry";

function App() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<Entry["type"]>("Livre");
  const [note, setNote] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: Entry = {
      id: Date.now(),
      title,
      type,
      note,
      date: new Date().toISOString(),
      comment: comment || undefined,
      photo: photo || undefined,
    };
    setEntries([newEntry, ...entries]);
    setTitle("");
    setType("Livre");
    setNote(0);
    setComment("");
    setPhoto(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPhoto(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f7f7",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "2rem",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", color: "#333", marginBottom: "2rem" }}>
          📚 Mon Carnet Culturel
        </h1>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginBottom: "2rem",
            backgroundColor: "#fff",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as Entry["type"])}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          >
            <option>Livre</option>
            <option>Film</option>
            <option>Musique</option>
            <option>Expo</option>
            <option>Jeu de société</option>
            <option>Série</option>
            <option>Jeu vidéo</option>
            <option>Autres</option>
          </select>
          <input
            type="number"
            value={note}
            onChange={(e) => setNote(Number(e.target.value))}
            placeholder="Note /10"
            min={0}
            max={10}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <textarea
            placeholder="Commentaire"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
              resize: "vertical",
              minHeight: "60px",
            }}
          />
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
          <button
            type="submit"
            style={{
              padding: "0.6rem 1.2rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#4CAF50",
              color: "#fff",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Ajouter
          </button>
        </form>

        {/* Liste */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {entries.map((entry) => (
            <div
              key={entry.id}
              style={{
                backgroundColor: "#fff",
                padding: "1rem 1.5rem",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <h2 style={{ margin: "0 0 0.3rem 0", color: "#333" }}>{entry.title}</h2>
              <p style={{ margin: "0.2rem 0", fontWeight: "bold" }}>{entry.type}</p>
              <p style={{ margin: "0.2rem 0" }}>Note : {entry.note}/10</p>
              {entry.comment && (
                <p style={{ margin: "0.5rem 0", fontStyle: "italic" }}>{entry.comment}</p>
              )}
              {entry.photo && (
                <img
                  src={entry.photo}
                  alt="Illustration"
                  style={{ maxWidth: "100%", borderRadius: "8px", marginTop: "0.5rem" }}
                />
              )}
              <small style={{ color: "#666" }}>
                Ajouté le {new Date(entry.date).toLocaleDateString("fr-FR")}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
