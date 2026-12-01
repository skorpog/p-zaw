import { useState } from "react";

// Typ opisuje wszystkie dane przechowywane przez formularz.
// Dzięki temu TypeScript pomaga wykryć literówki i błędy typów.
interface FormData {
  name: string;
  race: string;
  characterClass: string;
  level: number;
  description: string;
  isPublic: boolean;
}

// Częściowy typ błędów: obiekt może zawierać komunikat dla kilku pól,
// ale nie musi zawierać wszystkich pól z FormData.
type FormErrors = Partial<Record<keyof FormData, string>>;

// Komponent jest funkcją, która zwraca kod JSX — wygląd elementów Reacta.
function CharacterForm() {
  // useState tworzy stan komponentu.
  // formData to aktualne dane, a setFormData służy do ich zmiany.
  // Początkowa wartość zostanie ustawiona tylko przy pierwszym renderowaniu.
  const [formData, setFormData] = useState<FormData>({
    name: "",
    race: "",
    characterClass: "",
    level: 1,
    description: "",
    isPublic: true,
  });

  // errors przechowuje komunikaty o błędach wyświetlane pod polami.
  const [errors, setErrors] = useState<FormErrors>({});

  // savedCharacter przechowuje dane karty utworzonej po poprawnej walidacji.
  // Wartość null oznacza, że karta nie została jeszcze utworzona.
  const [savedCharacter, setSavedCharacter] = useState<FormData | null>(null);

  // Funkcja wywołuje się przy każdej zmianie wartości w formularzu.
  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    // name oznacza np. "name", "race" lub "level".
    // value/checked to aktualna wartość pola, które użytkownik zmienił.
    const { name } = event.target;
    const target = event.target;

    // Zwykłe pola, pola liczbowe i checkboxy są elementami input.
    if (target instanceof HTMLInputElement) {
      setFormData((previous) => ({
        // ...previous tworzy kopię wszystkich dotychczasowych danych.
        ...previous,
        [name]:
          // checkbox zapisujemy jako true/false.
          target.type === "checkbox"
            ? target.checked
            // pola number konwertujemy z tekstu na liczbę.
            : target.type === "number"
              ? Number(target.value)
              // pozostałe pola zapisujemy jako tekst.
              : target.value,
      }));
    }

    // Listy rozwijane są elementami select.
    if (target instanceof HTMLSelectElement) {
      setFormData((previous) => ({
        ...previous,
        [name]: target.value,
      }));
    }

    // Obszar tekstowy jest elementem textarea.
    if (target instanceof HTMLTextAreaElement) {
      setFormData((previous) => ({
        ...previous,
        [name]: target.value,
      }));
    }
  }

  // Funkcja uruchamia się po naciśnięciu przycisku type="submit".
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Zapobiega przeładowaniu strony przez domyślne działanie formularza HTML.
    event.preventDefault();

    // Na początku zakładamy, że błędów nie ma.
    const newErrors: FormErrors = {};

    // trim() usuwa białe znaki z początku i końca tekstu.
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

    // Zapis błędów powoduje ponowne narysowanie komponentu
    // i wyświetlenie komunikatów warunkowo w JSX.
    setErrors(newErrors);

    // Jeśli nie ma błędów, zapisujemy postać i czyścimy formularz.
    if (Object.keys(newErrors).length === 0) {
      setSavedCharacter(formData);
      setFormData({
        name: "",
        race: "",
        characterClass: "",
        level: 1,
        description: "",
        isPublic: true,
      });
    }
  }

  // JSX to mieszanka HTML i JavaScriptu. Są to instrukcje wyglądu strony.
  return (
    <main>
      {/* onSubmit wskazuje funkcję uruchamianą po wysłaniu formularza. */}
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Imię postaci</label>
          <input
            id="name"
            type="text"
            name="name"
            // value sprawia, że React kontroluje wartość pola.
            value={formData.name}
            // onChange informuje React, co zrobić po wpisaniu znaków.
            onChange={handleChange}
            style={{ borderColor: errors.name ? "red" : undefined }}
          />
          {/* && wyświetla element tylko wtedy, gdy errors.name istnieje. */}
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
            // checked kontroluje zaznaczenie checkboxa.
            checked={formData.isPublic}
            onChange={handleChange}
          />
          Postać publiczna
        </label>

        <button type="submit">Utwórz postać</button>
      </form>

      {/* Sekcja wyświetlająca zapisane dane postaci */}
      {savedCharacter && (
        <div>
          <h2>Twoja postać</h2>
          <p>
            <strong>Imię:</strong> {savedCharacter.name}
          </p>
          <p>
            <strong>Rasa:</strong> {savedCharacter.race}
          </p>
          <p>
            <strong>Klasa:</strong> {savedCharacter.characterClass}
          </p>
          <p>
            <strong>Poziom:</strong> {savedCharacter.level}
          </p>
          <p>
            <strong>Opis:</strong> {savedCharacter.description}
          </p>
          <p>
            <strong>Publiczna:</strong> {savedCharacter.isPublic ? "Tak" : "Nie"}
          </p>
        </div>
      )}
    </main>
  );
}

// Główny komponent strony. Wywołuje komponent formularza jako element JSX.
function App() {
  return <CharacterForm />;
}

export default App;