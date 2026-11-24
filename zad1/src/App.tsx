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

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name } = event.target;
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      setFormData((previous) => ({
        ...previous,
        [name]:
          target.type === "checkbox"
            ? target.checked
            : target.type === "number"
              ? Number(target.value)
              : target.value,
      }));
    }

    if (target instanceof HTMLSelectElement) {
      setFormData((previous) => ({
        ...previous,
        [name]: target.value,
      }));
    }

    if (target instanceof HTMLTextAreaElement) {
      setFormData((previous) => ({
        ...previous,
        [name]: target.value,
      }));
    }
  }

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
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="race">Rasa</label>
          <select
            id="race"
            name="race"
            value={formData.race}
            onChange={handleChange}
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
            onChange={handleChange}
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
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="description">Opis</label>
          <textarea
            id="description"
            name="description"
            maxLength={200}
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <label>
          <input
            type="checkbox"
            name="isPublic"
            checked={formData.isPublic}
            onChange={handleChange}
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