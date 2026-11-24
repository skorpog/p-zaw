import { useState } from "react";

interface FormData {
  name: string;
  race: string;
  characterClass: string;
  level: number;
  description: string;
  isPublic: boolean;
}

function CharacterForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    race: "",
    characterClass: "",
    level: 1,
    description: "",
    isPublic: true,
  });

  return (
    <main>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div>
          <label htmlFor="name">Imię postaci</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={(event) =>
              setFormData({ ...formData, name: event.target.value })
            }
          />
        </div>

        <div>
          <label htmlFor="race">Rasa</label>
          <select
            id="race"
            name="race"
            value={formData.race}
            onChange={(event) =>
              setFormData({ ...formData, race: event.target.value })
            }
          >
            <option value="">Wybierz rasę</option>
            <option value="Człowiek">Człowiek</option>
            <option value="Elf">Elf</option>
            <option value="Krasnolud">Krasnolud</option>
            <option value="Ork">Ork</option>
          </select>
        </div>

        <div>
          <label htmlFor="characterClass">Klasa</label>
          <select
            id="characterClass"
            name="characterClass"
            value={formData.characterClass}
            onChange={(event) =>
              setFormData({
                ...formData,
                characterClass: event.target.value,
              })
            }
          >
            <option value="">Wybierz klasę</option>
            <option value="Wojownik">Wojownik</option>
            <option value="Mag">Mag</option>
            <option value="Łucznik">Łucznik</option>
          </select>
        </div>

        <div>
          <label htmlFor="level">Poziom</label>
          <input
            id="level"
            type="number"
            name="level"
            min="1"
            max="100"
            value={formData.level}
            onChange={(event) =>
              setFormData({
                ...formData,
                level: Number(event.target.value),
              })
            }
          />
        </div>

        <div>
          <label htmlFor="description">Opis</label>
          <textarea
            id="description"
            name="description"
            maxLength={200}
            value={formData.description}
            onChange={(event) =>
              setFormData({
                ...formData,
                description: event.target.value,
              })
            }
          />
        </div>

        <label>
          <input
            type="checkbox"
            name="isPublic"
            checked={formData.isPublic}
            onChange={(event) =>
              setFormData({
                ...formData,
                isPublic: event.target.checked,
              })
            }
          />
          Postać publiczna
        </label>

        <button type="submit">Utwórz postać</button>
      </form>
    </main>
  );
}

function App() {
  return <CharacterForm />;
}

export default App;