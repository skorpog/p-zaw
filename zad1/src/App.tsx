import { useState } from "react";

interface FormData {
  name: string;
  race: string;
  characterClass: string;
  level: number;
  description: string;
  isPublic: boolean;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

function CharacterForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    race: "",
    characterClass: "",
    level: 1,
    description: "",
    isPublic: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});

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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: FormErrors = {};
    const nameLength = formData.name.trim().length;

    if (nameLength < 3 || nameLength > 20) {
      newErrors.name = "Imię musi mieć od 3 do 20 znaków.";
    }

    if (formData.race === "") {
      newErrors.race = "Wybierz rasę.";
    }

    if (formData.characterClass === "") {
      newErrors.characterClass = "Wybierz klasę.";
    }

    if (
      !Number.isInteger(formData.level) ||
      formData.level < 1 ||
      formData.level > 100
    ) {
      newErrors.level = "Poziom musi być liczbą całkowitą od 1 do 100.";
    }

    if (formData.description.length > 200) {
      newErrors.description = "Opis może mieć maksymalnie 200 znaków.";
    }

    setErrors(newErrors);
  }

  return (
    <main>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Imię postaci</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ borderColor: errors.name ? "red" : undefined }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="race">Rasa</label>
          <select
            id="race"
            name="race"
            value={formData.race}
            onChange={handleChange}
            style={{ borderColor: errors.race ? "red" : undefined }}
          >
            <option value="">Wybierz rasę</option>
            <option value="Człowiek">Człowiek</option>
            <option value="Elf">Elf</option>
            <option value="Krasnolud">Krasnolud</option>
            <option value="Ork">Ork</option>
          </select>
          {errors.race && <p style={{ color: "red" }}>{errors.race}</p>}
        </div>

        <div>
          <label htmlFor="characterClass">Klasa</label>
          <select
            id="characterClass"
            name="characterClass"
            value={formData.characterClass}
            onChange={handleChange}
            style={{
              borderColor: errors.characterClass ? "red" : undefined,
            }}
          >
            <option value="">Wybierz klasę</option>
            <option value="Wojownik">Wojownik</option>
            <option value="Mag">Mag</option>
            <option value="Łucznik">Łucznik</option>
          </select>
          {errors.characterClass && (
            <p style={{ color: "red" }}>{errors.characterClass}</p>
          )}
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
            style={{ borderColor: errors.level ? "red" : undefined }}
          />
          {errors.level && <p style={{ color: "red" }}>{errors.level}</p>}
        </div>

        <div>
          <label htmlFor="description">Opis</label>
          <textarea
            id="description"
            name="description"
            maxLength={200}
            value={formData.description}
            onChange={handleChange}
            style={{ borderColor: errors.description ? "red" : undefined }}
          />
          {errors.description && (
            <p style={{ color: "red" }}>{errors.description}</p>
          )}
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